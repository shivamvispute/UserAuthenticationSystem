# 🚀 Complete Step-by-Step Guide to Run the Project

This guide will help you run the Authentication Dashboard System on your local machine from scratch.

## 📋 Prerequisites Check

Before starting, ensure you have:
- ✅ Node.js installed (v14 or higher)
- ✅ npm installed
- ⚠️ MongoDB (we'll set this up)

---

## 🎯 STEP-BY-STEP INSTRUCTIONS

### STEP 1: Install Dependencies (2 minutes)

Open your terminal/command prompt and run:

```bash
cd c:\Users\I772149\ClaudeCodeFiles\auth-dashboard-system
npm install
```

**Expected Output:** You should see packages being installed (223 packages total)

---

### STEP 2: Set Up MongoDB (Choose ONE option)

#### **OPTION A: MongoDB Atlas (Recommended - FREE & Fast)**

**Why Atlas?** No installation needed, free forever, works immediately

1. **Create Account** (2 minutes)
   - Go to: https://www.mongodb.com/cloud/atlas/register
   - Sign up with email or Google
   - Click "Create a Free Cluster"

2. **Create FREE Cluster** (3-5 minutes to provision)
   - Choose **M0 Sandbox** (FREE tier)
   - Select **AWS** and region closest to you
   - Click "Create Cluster"
   - Wait for cluster to be created

3. **Create Database User** (1 minute)
   - Click "Database Access" in left sidebar
   - Click "Add New Database User"
   - Username: `dbadmin`
   - Password: Create strong password (SAVE THIS!)
   - Database User Privileges: "Read and write to any database"
   - Click "Add User"

4. **Allow Network Access** (1 minute)
   - Click "Network Access" in left sidebar
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (0.0.0.0/0)
   - Click "Confirm"

5. **Get Connection String** (1 minute)
   - Go to "Database" in sidebar
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Select "Node.js" and version "4.1 or later"
   - Copy the connection string (looks like: `mongodb+srv://dbadmin:<password>@...`)
   - **Replace `<password>` with your actual password**

6. **Update .env File**
   - Open `auth-dashboard-system/.env`
   - Find line 8: `MONGODB_URI=mongodb://localhost:27017/auth-dashboard`
   - Replace with your connection string:
   ```
   MONGODB_URI=mongodb+srv://dbadmin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/auth-dashboard?retryWrites=true&w=majority
   ```
   - Save the file

**✅ Done! Skip to STEP 3**

---

#### **OPTION B: Local MongoDB Installation**

1. **Download MongoDB**
   - Go to: https://www.mongodb.com/try/download/community
   - Choose "Windows" and "MSI" package
   - Click "Download"

2. **Install MongoDB** (5-10 minutes)
   - Run the downloaded installer
   - Choose "Complete" installation
   - Check "Install MongoDB as a Service"
   - Check "Install MongoDB Compass" (GUI tool)
   - Complete installation

3. **Verify MongoDB is Running**
   ```bash
   mongod --version
   ```
   - Should show MongoDB version

4. **Keep .env as is**
   - The default local connection is already configured

**✅ Done! Continue to STEP 3**

---

### STEP 3: Seed Admin User (30 seconds)

Create the initial admin account:

```bash
cd c:\Users\I772149\ClaudeCodeFiles\auth-dashboard-system
npm run seed
```

**Expected Output:**
```
Admin user created successfully!
Email: admin@example.com
Password: Admin@123
Role: admin
```

**⚠️ IMPORTANT:** Save these credentials!

---

### STEP 4: Start the Application (10 seconds)

```bash
npm run dev
```

**Expected Output:**
```
Server running on http://localhost:5000
MongoDB Connected Successfully
```

**✅ Your application is now running!**

---

### STEP 5: Access the Application

1. **Open your browser**
2. **Go to:** http://localhost:5000
3. **Login with:**
   - **Email:** `admin@example.com`
   - **Password:** `Admin@123`

---

## 🎉 What You Can Do Now

### 1. **Dashboard**
   - View user statistics
   - See recent activity
   - Quick navigation to all features

### 2. **Profile Management**
   - Update your name and email
   - Upload profile picture
   - View account information

### 3. **Security Settings**
   - Change password
   - Enable Two-Factor Authentication (2FA)
   - View security recommendations

### 4. **Activity Log**
   - See all login activities
   - Track profile changes
   - Monitor security events

### 5. **User Management** (Admin only)
   - View all users
   - Create new users
   - Update user roles
   - Delete users

### 6. **Test Registration**
   - Logout and click "Create Account"
   - Register a new user
   - Login with new credentials

---

## 🐛 Troubleshooting

### ❌ "Cannot connect to MongoDB"

**If using Atlas:**
- Check internet connection
- Verify password in connection string
- Ensure IP is whitelisted (0.0.0.0/0)
- Check connection string format

**If using Local:**
- Run: `net start MongoDB` (Windows)
- Check MongoDB service is running
- Verify port 27017 is not blocked

---

### ❌ "Port 5000 is already in use"

Solution: Change the port in `.env` file:
```
PORT=3000
CLIENT_URL=http://localhost:3000
```
Then restart the server

---

### ❌ "Module not found" errors

Solution: Reinstall dependencies:
```bash
cd c:\Users\I772149\ClaudeCodeFiles\auth-dashboard-system
npm install
```

---

### ❌ "Admin user already exists"

This is OK! It means the admin was already seeded. Just proceed to login.

---

### ❌ "Email not sending"

**This is NORMAL for local development!**
- Email features (verification, password reset) won't work without SMTP setup
- All other features work perfectly
- To enable emails, configure Gmail SMTP in `.env`

---

## 📱 Testing 2FA (Two-Factor Authentication)

1. Login as admin
2. Go to Security Settings
3. Click "Enable 2FA"
4. Scan QR code with **Google Authenticator** or **Authy** app
5. Enter the 6-digit code
6. 2FA is now enabled!
7. Logout and login again to test

---

## 🛑 Stopping the Application

Press `Ctrl + C` in the terminal where the server is running

---

## 🔄 Restarting the Application

```bash
cd c:\Users\I772149\ClaudeCodeFiles\auth-dashboard-system
npm run dev
```

---

## 📊 Quick Commands Reference

```bash
# Install dependencies
npm install

# Seed admin user
npm run seed

# Start development server (with auto-reload)
npm run dev

# Start production server
npm start

# Check all routes
npm run routes  # (if you add this script)
```

---

## 🎯 Next Steps After Testing Locally

1. **✅ Test all features thoroughly**
2. **📸 Take screenshots for your portfolio**
3. **🚀 Deploy to production** (see DEPLOYMENT.md)
4. **📝 Add to your resume** (see PROJECT_SUMMARY.md)
5. **💼 Share on LinkedIn**
6. **🐙 Push to GitHub**

---

## 📞 Need More Help?

Check these files in the project:
- `README.md` - Complete project documentation
- `DEPLOYMENT.md` - Production deployment guide
- `PROJECT_SUMMARY.md` - Portfolio and resume tips
- `QUICKSTART.md` - Alternative setup guide

---

## ✅ Checklist

- [ ] Node.js and npm installed
- [ ] Project dependencies installed (`npm install`)
- [ ] MongoDB set up (Atlas or Local)
- [ ] `.env` file configured with MongoDB URI
- [ ] Admin user seeded (`npm run seed`)
- [ ] Server started (`npm run dev`)
- [ ] Application accessed at http://localhost:5000
- [ ] Logged in successfully
- [ ] Tested all features

---

**🎉 Congratulations! You now have a fully functional authentication system running locally!**