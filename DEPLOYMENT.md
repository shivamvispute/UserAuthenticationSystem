# 🚀 Deployment Guide

Complete guide for deploying the User Authentication and Dashboard Management System to various platforms.

## 📋 Pre-Deployment Checklist

- [ ] All environment variables configured
- [ ] MongoDB connection string updated for production
- [ ] SMTP credentials verified
- [ ] Strong JWT secrets generated
- [ ] Security settings reviewed
- [ ] CORS origins configured
- [ ] Admin user seeded
- [ ] Application tested locally
- [ ] Git repository initialized

## 🌐 Deployment Options

### Option 1: Heroku (Easiest)

#### Prerequisites
- Heroku account
- Heroku CLI installed

#### Steps

1. **Install Heroku CLI**
```bash
# Windows
choco install heroku-cli

# Mac
brew install heroku/brew/heroku

# Linux
curl https://cli-assets.heroku.com/install.sh | sh
```

2. **Login to Heroku**
```bash
heroku login
```

3. **Create Heroku App**
```bash
cd auth-dashboard-system
heroku create your-app-name
```

4. **Add MongoDB Atlas**
```bash
heroku addons:create mongolab:sandbox
# Or use MongoDB Atlas free tier and set MONGODB_URI
```

5. **Set Environment Variables**
```bash
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your-production-jwt-secret
heroku config:set SESSION_SECRET=your-production-session-secret
heroku config:set EMAIL_HOST=smtp.gmail.com
heroku config:set EMAIL_PORT=587
heroku config:set EMAIL_USER=your-email@gmail.com
heroku config:set EMAIL_PASSWORD=your-app-password
heroku config:set EMAIL_FROM=noreply@yourdomain.com
heroku config:set CLIENT_URL=https://your-app-name.herokuapp.com
```

6. **Deploy**
```bash
git push heroku main
```

7. **Seed Admin User**
```bash
heroku run npm run seed
```

8. **Open Application**
```bash
heroku open
```

### Option 2: Render (Free Tier Available)

#### Steps

1. **Create Render Account** at https://render.com

2. **Create MongoDB Database**
   - Use MongoDB Atlas free tier
   - Get connection string

3. **Create New Web Service**
   - Connect your GitHub repository
   - Select "Node" environment
   - Set build command: `npm install`
   - Set start command: `npm start`

4. **Configure Environment Variables**
   - Add all variables from `.env.example`
   - Update MongoDB URI
   - Set CLIENT_URL to your Render URL

5. **Deploy**
   - Render will auto-deploy on push to main branch

### Option 3: Railway (Modern Platform)

#### Steps

1. **Create Railway Account** at https://railway.app

2. **Create New Project**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository

3. **Add MongoDB**
   - Click "New" → "Database" → "MongoDB"
   - Railway provides connection string automatically

4. **Configure Environment Variables**
   - Go to Variables tab
   - Add all required environment variables

5. **Deploy**
   - Railway auto-deploys on git push

### Option 4: DigitalOcean Droplet

#### Prerequisites
- DigitalOcean account
- SSH key configured

#### Steps

1. **Create Droplet**
```bash
# Choose:
# - Ubuntu 22.04 LTS
# - Basic plan ($6/month)
# - Add SSH key
```

2. **Connect to Server**
```bash
ssh root@your-server-ip
```

3. **Install Node.js**
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

4. **Install MongoDB**
```bash
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org
sudo systemctl start mongod
sudo systemctl enable mongod
```

5. **Install Nginx**
```bash
sudo apt-get install -y nginx
```

6. **Clone Repository**
```bash
cd /var/www
git clone <your-repo-url> auth-dashboard
cd auth-dashboard
npm install
```

7. **Create .env File**
```bash
nano .env
# Add all environment variables
```

8. **Install PM2**
```bash
sudo npm install -g pm2
pm2 start server.js --name auth-dashboard
pm2 save
pm2 startup
```

9. **Configure Nginx**
```bash
sudo nano /etc/nginx/sites-available/auth-dashboard
```

Add configuration:
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Enable site:
```bash
sudo ln -s /etc/nginx/sites-available/auth-dashboard /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

10. **Setup SSL with Let's Encrypt**
```bash
sudo apt-get install -y certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

11. **Seed Admin User**
```bash
cd /var/www/auth-dashboard
npm run seed
```

### Option 5: AWS EC2

Similar to DigitalOcean, but:
1. Launch EC2 instance (t2.micro for free tier)
2. Configure security groups (ports 22, 80, 443)
3. Follow DigitalOcean steps above

### Option 6: Vercel (Frontend Only)

Note: Vercel is primarily for static/serverless, not ideal for this full-stack app. Consider splitting frontend/backend.

## 🗄️ Database Options

### MongoDB Atlas (Recommended)

1. **Create Account** at https://www.mongodb.com/cloud/atlas

2. **Create Cluster**
   - Choose free M0 cluster
   - Select region closest to your users
   - Create cluster

3. **Create Database User**
   - Database Access → Add New User
   - Choose password authentication
   - Save credentials

4. **Whitelist IP Addresses**
   - Network Access → Add IP Address
   - Add 0.0.0.0/0 for all IPs (or specific IPs)

5. **Get Connection String**
   - Clusters → Connect → Connect your application
   - Copy connection string
   - Replace `<password>` and database name

6. **Update Environment Variable**
```bash
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/auth-dashboard?retryWrites=true&w=majority
```

## 📧 Email Service Setup

### Gmail (Development)

1. **Enable 2-Step Verification**
   - Google Account → Security → 2-Step Verification

2. **Generate App Password**
   - Google Account → Security → App passwords
   - Select app: Mail
   - Select device: Other (Custom name)
   - Copy password

3. **Configure**
```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=generated-app-password
```

### SendGrid (Production)

1. **Create Account** at https://sendgrid.com

2. **Verify Sender Identity**
   - Settings → Sender Authentication
   - Verify single sender or domain

3. **Create API Key**
   - Settings → API Keys → Create API Key

4. **Configure**
```env
EMAIL_HOST=smtp.sendgrid.net
EMAIL_PORT=587
EMAIL_USER=apikey
EMAIL_PASSWORD=your-sendgrid-api-key
```

### Amazon SES (Production)

1. **AWS Account** required

2. **Verify Email/Domain**
   - SES → Verified identities

3. **Get SMTP Credentials**
   - SMTP Settings → Create SMTP Credentials

4. **Configure**
```env
EMAIL_HOST=email-smtp.region.amazonaws.com
EMAIL_PORT=587
EMAIL_USER=your-smtp-username
EMAIL_PASSWORD=your-smtp-password
```

## 🔒 Security Best Practices

### 1. Environment Variables
- Never commit `.env` to git
- Use strong, unique secrets
- Rotate secrets regularly

### 2. HTTPS
- Always use HTTPS in production
- Configure SSL certificates
- Force HTTPS redirects

### 3. CORS
```javascript
// Update server.js for production
const corsOptions = {
  origin: process.env.CLIENT_URL || 'http://localhost:5000',
  credentials: true
};
```

### 4. Rate Limiting
- Adjust based on expected traffic
- Monitor for abuse

### 5. Database
- Enable authentication
- Use connection pooling
- Regular backups
- Monitor performance

## 📊 Monitoring & Logging

### PM2 Monitoring
```bash
pm2 monit
pm2 logs
pm2 status
```

### Application Logs
```bash
# Add to server.js
const morgan = require('morgan');
app.use(morgan('combined'));
```

### Error Tracking
- Sentry.io
- Rollbar
- LogRocket

## 🔄 CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'
    
    - name: Install dependencies
      run: npm install
    
    - name: Run tests
      run: npm test
    
    - name: Deploy to Heroku
      uses: akhileshns/heroku-deploy@v3.12.12
      with:
        heroku_api_key: ${{secrets.HEROKU_API_KEY}}
        heroku_app_name: "your-app-name"
        heroku_email: "your-email@example.com"
```

## 🧪 Testing Before Deployment

1. **Test Locally**
```bash
NODE_ENV=production npm start
```

2. **Test All Features**
   - Registration
   - Login
   - 2FA
   - Password reset
   - Profile updates
   - Admin functions

3. **Performance Testing**
```bash
# Install Apache Bench
sudo apt-get install apache2-utils

# Test
ab -n 1000 -c 10 http://localhost:5000/api/auth/login
```

## 📝 Post-Deployment

1. **Seed Admin User**
```bash
npm run seed
```

2. **Test Application**
   - Register new user
   - Login with admin
   - Test all features

3. **Monitor Logs**
   - Check for errors
   - Monitor performance

4. **Update DNS**
   - Point domain to server
   - Wait for propagation

5. **Setup Backups**
   - Database backups
   - File backups
   - Disaster recovery plan

## 🆘 Troubleshooting

### Application Won't Start
- Check environment variables
- Verify MongoDB connection
- Check port availability
- Review logs

### Database Connection Issues
- Verify MongoDB URI
- Check network access
- Confirm credentials

### Email Not Sending
- Verify SMTP credentials
- Check firewall rules
- Test with telnet

### 502 Bad Gateway
- Check if app is running
- Verify Nginx configuration
- Check proxy settings

## 📞 Support

For deployment issues:
1. Check application logs
2. Review this guide
3. Check platform documentation
4. Create issue on GitHub

---

**Good luck with your deployment! 🚀**