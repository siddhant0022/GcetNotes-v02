# 🚀 GCET Notes Platform - Quick Start Guide

## ⚡ 5-Minute Setup

### Step 1: Install MongoDB
- **Windows**: Download from [mongodb.com](https://www.mongodb.com/try/download/community)
- **macOS**: `brew install mongodb-community && brew services start mongodb-community`
- **Linux**: See INSTALLATION.md

### Step 2: Setup Backend

```bash
cd server
npm install
cp .env.example .env
```

Edit `server/.env`:
```env
MONGODB_URI=mongodb://localhost:27017/gcetnotes
JWT_SECRET=change_this_to_a_random_secret_12345
```

```bash
mkdir -p uploads/notes
npm run dev
```

### Step 3: Setup Frontend

```bash
cd client
npm install
echo "VITE_API_URL=http://localhost:5000/api" > .env
npm run dev
```

### Step 4: Access Application

Open browser to: **http://localhost:5173**

## 🎯 Create Admin Account

After servers are running:

### Method 1: Via API (Recommended)

```bash
# Register a normal user first via the website
# Then run this command in MongoDB shell

mongosh
use gcetnotes
db.users.updateOne(
  { email: "your.email@example.com" },
  { $set: { role: "admin" } }
)
```

### Method 2: Direct Script

Create `server/createAdmin.js`:
```javascript
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './models/User.model.js';

await mongoose.connect('mongodb://localhost:27017/gcetnotes');

const admin = await User.create({
  name: 'Admin',
  email: 'admin@gcet.edu',
  password: await bcrypt.hash('Admin@123', 10),
  role: 'admin',
  year: 1,
  branch: 'CSE'
});

console.log('Admin created:', admin.email);
process.exit();
```

Run: `cd server && node createAdmin.js`

## 📋 Default Credentials

- **Email**: admin@gcet.edu
- **Password**: Admin@123

⚠️ **Change password immediately after first login!**

## 🎨 Features Implemented

✅ User Authentication (Register/Login)
✅ Dark/Light Theme Toggle
✅ Animated Landing Page
✅ Protected Routes
✅ File Upload System
✅ Admin Routes
✅ Responsive Design
✅ Modern UI with Animations

## 📁 Project Structure

```
gcetnotes-platform/
├── server/          # Backend API (Node.js + Express + MongoDB)
│   ├── models/      # Database schemas
│   ├── routes/      # API endpoints
│   ├── controllers/ # Business logic
│   └── uploads/     # Uploaded files
│
├── client/          # Frontend (React + Vite + Tailwind)
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── pages/       # Page components
│   │   └── context/     # State management
│   └── public/
│
└── docs/            # Documentation
```

## 🔧 Common Commands

```bash
# Start backend dev server
cd server && npm run dev

# Start frontend dev server
cd client && npm run dev

# Build for production
cd client && npm run build

# Check MongoDB connection
mongosh
```

## 🐛 Troubleshooting

### "MongoDB connection failed"
```bash
# Check if MongoDB is running
brew services list  # macOS
systemctl status mongod  # Linux
# Check Services app on Windows
```

### "Port 5000 already in use"
```bash
# Kill the process
lsof -ti:5000 | xargs kill -9  # macOS/Linux
netstat -ano | findstr :5000   # Windows
```

### "Cannot find module"
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

## 📞 Need Help?

- Read: `INSTALLATION.md` for detailed setup
- Read: `DEVELOPMENT_GUIDE.md` for coding guidelines
- Read: `PROJECT_STRUCTURE.md` for architecture
- Email: gcetnotes@gmail.com

## 🎉 You're Ready!

Your GCET Notes platform is now running! Start by:
1. Creating an admin account
2. Registering test users
3. Uploading sample notes
4. Exploring the features

Happy coding! 🚀
