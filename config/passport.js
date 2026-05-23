const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const JwtStrategy = require('passport-jwt').Strategy;
const ExtractJwt = require('passport-jwt').ExtractJwt;
const User = require('../models/User');
const ActivityLog = require('../models/ActivityLog');

// Local Strategy for username/password authentication
passport.use(
  new LocalStrategy(
    {
      usernameField: 'email',
      passwordField: 'password',
      passReqToCallback: true
    },
    async (req, email, password, done) => {
      try {
        // Find user with password field
        const user = await User.findOne({ email: email.toLowerCase() })
          .select('+password +loginAttempts +lockUntil');

        if (!user) {
          return done(null, false, { message: 'Invalid email or password' });
        }

        // Check if account is locked
        if (user.lockUntil && user.lockUntil > Date.now()) {
          await ActivityLog.createLog({
            user: user._id,
            action: 'failed_login',
            description: 'Login attempt on locked account',
            ipAddress: req.ip,
            userAgent: req.get('user-agent'),
            status: 'failed'
          });
          return done(null, false, { message: 'Account is temporarily locked. Please try again later.' });
        }

        // Check if account is active
        if (!user.isActive) {
          return done(null, false, { message: 'Account has been deactivated' });
        }

        // Verify password
        const isMatch = await user.comparePassword(password);

        if (!isMatch) {
          // Increment login attempts
          await user.incLoginAttempts();
          
          await ActivityLog.createLog({
            user: user._id,
            action: 'failed_login',
            description: 'Failed login attempt - invalid password',
            ipAddress: req.ip,
            userAgent: req.get('user-agent'),
            status: 'failed'
          });

          return done(null, false, { message: 'Invalid email or password' });
        }

        // Reset login attempts on successful login
        if (user.loginAttempts > 0 || user.lockUntil) {
          await user.resetLoginAttempts();
        }

        // Update last login
        user.lastLogin = Date.now();
        await user.save();

        // Log successful login
        await ActivityLog.createLog({
          user: user._id,
          action: 'login',
          description: 'User logged in successfully',
          ipAddress: req.ip,
          userAgent: req.get('user-agent'),
          status: 'success'
        });

        return done(null, user);
      } catch (error) {
        return done(error);
      }
    }
  )
);

// JWT Strategy for token-based authentication
const jwtOptions = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: process.env.JWT_SECRET
};

passport.use(
  new JwtStrategy(jwtOptions, async (jwt_payload, done) => {
    try {
      const user = await User.findById(jwt_payload.id);

      if (!user) {
        return done(null, false);
      }

      if (!user.isActive) {
        return done(null, false);
      }

      return done(null, user);
    } catch (error) {
      return done(error, false);
    }
  })
);

// Serialize user for session
passport.serializeUser((user, done) => {
  done(null, user.id);
});

// Deserialize user from session
passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (error) {
    done(error, null);
  }
});

module.exports = passport;