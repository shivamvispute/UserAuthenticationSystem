# 🚀 Quick Start Guide - Running Locally

## Current Status ✅
- ✅ Dependencies installed
- ✅ .env file created
- ⚠️ MongoDB connection needed

## Option 1: Use MongoDB Atlas (Recommended - Free & Easy)

### Step 1: Create MongoDB Atlas Account (5 minutes)

1. Go to https://www.mongodb.com/cloud/atlas/register
2. Sign up with your email (or use Google/GitHub login)
3. Choose the **FREE** tier (M0 Sandbox - 512MB storage)
4. Select your preferred cloud provider and region (choose closest to you)
5. Click "Create Cluster" (takes 3-5 minutes to provision)

### Step 2: Configure Database Access

1. In Atlas dashboard, click "Database Access" in left sidebar
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Username: `admin`
5. Password: Create a strong password (SAVE THIS!)
6. User Privileges: Select "Atlas admin"
7. Click "Add User"

### Step 3: Configure Network Access

1. Click "Network Access" in left sidebar
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (0.0.0.0/0)
4. Confirm

### Step 4: Get Connection String

1. Go back to "Database" (left sidebar)
2. Click "Connect" button on your cluster
3. Choose "Connect your application"
4. Copy the connection string (looks like: `mongodb+srv://admin:<password>@...`)
5. Replace `<password>` with your actual password from Step 2

### Step 5: Update .env File

Open `auth-dashboard-system/.env` and replace this line:
```
MONGODB_URI=mongodb://localhost:27017/auth-dashboard
```

With your Atlas connection string:
```
MONGODB_URI=mongodb+srv://admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/auth-dashboard?retryWrites=true&w=majority
```

## Option 2: Install MongoDB Locally (If you prefer)

### For Windows:
1. Download: https://www.mongodb.com/try/download/community
2. Run installer (choose "Complete" installation)
3. Install as Windows Service
4. MongoDB will start automatically
5. Keep the .env file as is (already configured for local)

## 🎯 Once MongoDB is Ready

### Run these commands in order:

```bash
# Navigate to project directory
cd c:\Users\I772149\ClaudeCodeFiles\auth-dashboard-system

# Seed the admin user
npm run seed

# Start the development server
npm run dev
```

### Expected Output:
```
Server running on http://localhost:5000
MongoDB Connected Successfully
```

### Access the Application:
Open your browser and go to: **http://localhost:5000**

### Default Admin Login:
- **Email**: admin@example.com
- **Password**: Admin@123

## ⚠️ Important Notes

1. **Email Features**: Email verification and password reset won't work locally unless you configure a real SMTP server. But all other features will work!

2. **2FA Testing**: You can enable 2FA and test it with Google Authenticator or any TOTP app

3. **File Uploads**: Profile images will be saved to `uploads/profiles/` directory

## 🐛 Troubleshooting

### "Cannot connect to MongoDB"
- Check your MONGODB_URI in .env
- For Atlas: Verify IP is whitelisted and password is correct
- For Local: Ensure MongoDB service is running

### "Port 5000 is already in use"
- Change PORT in .env file to another port (e.g., 3000, 8000)

### Module not found errors
- Run: `npm install --prefix c:\Users\I772149\ClaudeCodeFiles\auth-dashboard-system`

## 📞 Need Help?

Check the full documentation:
- README.md - Complete feature documentation
- DEPLOYMENT.md - Production deployment guides
- PROJECT_SUMMARY.md - Portfolio and resume tips