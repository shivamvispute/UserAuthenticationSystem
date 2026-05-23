# 🔐 User Authentication and Dashboard Management System

A professional, full-stack authentication and user management system built with Node.js, Express.js, MongoDB, and Passport.js. Features secure authentication, role-based access control, two-factor authentication, and a modern dashboard interface.

## ✨ Features

### Security & Authentication
- **Secure User Registration & Login** with email verification
- **Password Encryption** using bcrypt
- **JWT Token-based Authentication** with refresh tokens
- **Session Management** with MongoDB store
- **Two-Factor Authentication (2FA)** using TOTP
- **Password Reset** functionality via email
- **Role-Based Access Control** (Admin, Moderator, User)
- **Rate Limiting** to prevent brute force attacks
- **Input Validation & Sanitization**

### Dashboard Features
- **User Profile Management** with image upload
- **Activity Logging** and tracking
- **Admin Dashboard** with statistics
- **User Management** (for admins/moderators)
- **Modern, Responsive UI** with Bootstrap 5
- **Real-time Notifications**

### Technical Highlights
- **RESTful API** architecture
- **MongoDB** for data persistence
- **Express.js** backend framework
- **Passport.js** authentication middleware
- **Nodemailer** for email notifications
- **Multer** for file uploads
- **Security headers** with Helmet
- **CORS** configured
- **Compression** middleware

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn package manager
- SMTP server credentials (for email functionality)

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd auth-dashboard-system
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
# Server Configuration
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:5000

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/auth-dashboard

# JWT Secrets (Generate strong random strings)
JWT_SECRET=your-super-secret-jwt-key-change-this
SESSION_SECRET=your-super-secret-session-key-change-this

# JWT Expiration
ACCESS_TOKEN_EXPIRY=15m
REFRESH_TOKEN_EXPIRY=7d

# Email Configuration (Gmail example)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-specific-password
EMAIL_FROM=noreply@yourdomain.com

# File Upload Configuration
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads/profiles

# Rate Limiting
RATE_LIMIT_WINDOW=15
RATE_LIMIT_MAX_REQUESTS=100
```

### 4. Start MongoDB

Ensure MongoDB is running on your system:

```bash
# On Windows (if installed as service)
net start MongoDB

# On Mac/Linux
mongod
```

### 5. Seed Admin User

Create the initial admin account:

```bash
npm run seed
```

This creates:
- **Username**: admin
- **Email**: admin@example.com
- **Password**: Admin@123
- **Role**: admin

**⚠️ Change the admin password immediately after first login!**

### 6. Start the Server

```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

The server will start at `http://localhost:5000`

## 📖 Usage

### Accessing the Application

1. Open your browser and navigate to `http://localhost:5000`
2. Login with admin credentials or register a new account
3. Explore the dashboard features

### Default Admin Credentials

```
Email: admin@example.com
Password: Admin@123
```

## 🔑 API Endpoints

### Authentication

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |
| POST | `/api/auth/logout` | Logout user | Yes |
| GET | `/api/auth/verify-email/:token` | Verify email | No |
| POST | `/api/auth/resend-verification` | Resend verification email | No |
| POST | `/api/auth/forgot-password` | Request password reset | No |
| POST | `/api/auth/reset-password/:token` | Reset password | No |
| POST | `/api/auth/refresh-token` | Refresh access token | No |
| POST | `/api/auth/2fa/verify` | Verify 2FA token | No |

### User Management

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/users/profile` | Get current user profile | Yes |
| PUT | `/api/users/profile` | Update profile | Yes |
| POST | `/api/users/profile/image` | Upload profile image | Yes |
| DELETE | `/api/users/profile/image` | Delete profile image | Yes |
| PUT | `/api/users/change-password` | Change password | Yes |
| GET | `/api/users/activity` | Get activity logs | Yes |

### Two-Factor Authentication

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/users/2fa/status` | Get 2FA status | Yes |
| POST | `/api/users/2fa/generate` | Generate 2FA secret | Yes |
| POST | `/api/users/2fa/enable` | Enable 2FA | Yes |
| POST | `/api/users/2fa/disable` | Disable 2FA | Yes |

### Admin Endpoints

| Method | Endpoint | Description | Auth Required | Role |
|--------|----------|-------------|---------------|------|
| GET | `/api/users` | Get all users | Yes | Moderator+ |
| GET | `/api/users/stats` | Get dashboard stats | Yes | Admin |
| GET | `/api/users/:id` | Get user by ID | Yes | Moderator+ |
| PUT | `/api/users/:id` | Update user | Yes | Admin |
| DELETE | `/api/users/:id` | Delete user | Yes | Admin |

## 🛡️ Security Features

### Password Requirements
- Minimum 8 characters
- At least 1 uppercase letter
- At least 1 lowercase letter
- At least 1 number
- At least 1 special character

### Security Headers
- Helmet.js for security headers
- CORS configuration
- Rate limiting on sensitive routes
- SQL injection prevention
- XSS protection

### Data Protection
- Passwords hashed with bcrypt (10 rounds)
- JWT tokens with expiration
- Secure session management
- File upload validation
- Input sanitization

## 📁 Project Structure

```
auth-dashboard-system/
├── config/                 # Configuration files
│   ├── database.js        # MongoDB connection
│   ├── passport.js        # Passport strategies
│   └── multer.js          # File upload config
├── controllers/           # Request handlers
│   ├── authController.js
│   ├── userController.js
│   └── twoFactorController.js
├── middleware/            # Custom middleware
│   ├── auth.js           # Authentication middleware
│   └── validation.js     # Input validation
├── models/               # Mongoose models
│   ├── User.js
│   └── ActivityLog.js
├── routes/               # API routes
│   ├── auth.js
│   └── users.js
├── utils/                # Utility functions
│   ├── email.js          # Email service
│   └── jwt.js            # JWT utilities
├── public/               # Frontend files
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   ├── api.js
│   │   ├── auth.js
│   │   ├── components.js
│   │   ├── dashboard.js
│   │   └── app.js
│   └── index.html
├── scripts/              # Utility scripts
│   └── seedAdmin.js      # Admin seeding
├── uploads/              # File uploads directory
├── .env.example          # Environment template
├── .gitignore
├── package.json
├── server.js             # Entry point
└── README.md
```

## 🧪 Testing

Test the API endpoints using tools like:
- Postman
- Insomnia
- cURL
- Thunder Client (VS Code extension)

### Example API Call

```bash
# Register a new user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "johndoe",
    "email": "john@example.com",
    "password": "SecurePass123!",
    "firstName": "John",
    "lastName": "Doe"
  }'
```

## 🚀 Deployment

### Production Checklist

1. **Environment Variables**
   - Set `NODE_ENV=production`
   - Use strong, unique secrets
   - Configure production MongoDB URI
   - Set up production SMTP server

2. **Security**
   - Enable HTTPS
   - Set secure cookie flags
   - Configure CORS for production domain
   - Update rate limiting if needed

3. **Database**
   - Use MongoDB Atlas or managed MongoDB
   - Enable database backups
   - Set up monitoring

4. **Server**
   - Use process manager (PM2)
   - Set up reverse proxy (Nginx)
   - Configure logging
   - Enable compression

### Deployment Platforms

#### Heroku
```bash
# Install Heroku CLI and login
heroku create your-app-name
heroku addons:create mongolab
git push heroku main
```

#### DigitalOcean / AWS / Azure
1. Set up a Node.js server
2. Install MongoDB or use managed service
3. Clone repository
4. Install dependencies
5. Configure environment variables
6. Use PM2 for process management
7. Set up Nginx as reverse proxy

## 📝 Scripts

| Script | Description |
|--------|-------------|
| `npm start` | Start production server |
| `npm run dev` | Start development server with nodemon |
| `npm run seed` | Seed admin user |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👤 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your Name](https://linkedin.com/in/yourprofile)

## 🙏 Acknowledgments

- Node.js and Express.js communities
- MongoDB team
- Passport.js contributors
- Bootstrap team
- All open-source contributors

## 📞 Support

For support, email your-email@example.com or create an issue in the repository.

---

**⭐ If you find this project useful, please consider giving it a star!**