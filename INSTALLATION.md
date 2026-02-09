# GCET Notes Platform - Complete Installation Guide

## 📋 Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** (v5.0 or higher) - [Download here](https://www.mongodb.com/try/download/community)
- **Git** - [Download here](https://git-scm.com/downloads)
- **npm** (comes with Node.js) or **yarn**

## 🚀 Quick Start

### Step 1: Install MongoDB

#### On Windows:
1. Download MongoDB Community Server from the official website
2. Run the installer and follow the installation wizard
3. MongoDB will start automatically as a Windows service

#### On macOS:
```bash
# Using Homebrew
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

#### On Linux (Ubuntu/Debian):
```bash
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org
sudo systemctl start mongod
```

Verify MongoDB is running:
```bash
mongosh
# You should see the MongoDB shell
```

### Step 2: Clone or Extract the Project

If you have the ZIP file:
```bash
# Extract the gcetnotes-platform folder
cd gcetnotes-platform
```

### Step 3: Install Backend Dependencies

```bash
cd server
npm install
```

This will install all backend dependencies including:
- express
- mongoose
- jsonwebtoken
- bcryptjs
- multer
- cors
- and more...

### Step 4: Configure Backend Environment

Create a `.env` file in the `server` directory:

```bash
# In the server directory
cp .env.example .env
```

Edit the `.env` file and update the values:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/gcetnotes
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345
CLIENT_URL=http://localhost:5173
MAX_FILE_SIZE=52428800
```

**Important:** Change the `JWT_SECRET` to a random, secure string!

### Step 5: Create Upload Directories

```bash
# In the server directory
mkdir -p uploads/notes
```

### Step 6: Install Frontend Dependencies

```bash
# Navigate to client directory
cd ../client
npm install
```

This will install all frontend dependencies including:
- React
- Tailwind CSS
- Framer Motion
- GSAP
- React Router
- Axios
- React PDF
- and more...

### Step 7: Configure Frontend Environment

Create a `.env` file in the `client` directory:

```bash
# In the client directory
echo "VITE_API_URL=http://localhost:5000/api" > .env
```

### Step 8: Start the Development Servers

Open **two terminal windows**:

#### Terminal 1 - Backend Server:
```bash
cd server
npm run dev
```

You should see:
```
✅ MongoDB Connected: localhost
🚀 Server running on port 5000
📝 Environment: development
```

#### Terminal 2 - Frontend Server:
```bash
cd client
npm run dev
```

You should see:
```
VITE v5.0.8  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Step 9: Access the Application

Open your browser and navigate to:
```
http://localhost:5173
```

## 🎯 Creating an Admin Account

To create an admin account, you need to manually insert a user into MongoDB with admin role.

### Method 1: Using MongoDB Compass (GUI)

1. Download and install [MongoDB Compass](https://www.mongodb.com/products/compass)
2. Connect to `mongodb://localhost:27017`
3. Select the `gcetnotes` database
4. Go to the `users` collection
5. Click "Insert Document"
6. Add this JSON (change the values):

```json
{
  "name": "Admin User",
  "email": "admin@gcet.edu",
  "password": "$2a$10$YourHashedPasswordHere",
  "role": "admin",
  "year": 1,
  "branch": "CSE",
  "isActive": true,
  "createdAt": {"$date": "2024-01-01T00:00:00.000Z"},
  "updatedAt": {"$date": "2024-01-01T00:00:00.000Z"}
}
```

### Method 2: Using MongoDB Shell

```bash
mongosh

use gcetnotes

# First, register a normal user through the website
# Then, update that user to admin role
db.users.updateOne(
  { email: "youremail@example.com" },
  { $set: { role: "admin" } }
)
```

### Method 3: Create a Seed Script

Create `server/scripts/createAdmin.js`:

```javascript
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from '../models/User.model.js';

dotenv.config();

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    
    const adminExists = await User.findOne({ email: 'admin@gcet.edu' });
    
    if (adminExists) {
      console.log('Admin already exists!');
      process.exit(0);
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('Admin@123', salt);

    await User.create({
      name: 'Admin User',
      email: 'admin@gcet.edu',
      password: hashedPassword,
      role: 'admin',
      year: 1,
      branch: 'CSE',
      isActive: true
    });

    console.log('✅ Admin user created successfully!');
    console.log('Email: admin@gcet.edu');
    console.log('Password: Admin@123');
    console.log('⚠️  Please change the password after first login!');
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

createAdmin();
```

Run it:
```bash
cd server
node scripts/createAdmin.js
```

## 📦 Building for Production

### Backend Production Setup

```bash
cd server
npm start
```

### Frontend Production Build

```bash
cd client
npm run build
```

The build files will be in `client/dist/`. Deploy these to your web server.

## 🔧 Troubleshooting

### MongoDB Connection Issues

**Error:** `MongooseServerSelectionError: connect ECONNREFUSED`

**Solution:**
1. Make sure MongoDB is running:
   ```bash
   # macOS/Linux
   brew services list  # or systemctl status mongod
   
   # Windows
   # Check Services app for "MongoDB Server"
   ```

2. Start MongoDB if not running:
   ```bash
   # macOS
   brew services start mongodb-community
   
   # Linux
   sudo systemctl start mongod
   
   # Windows
   net start MongoDB
   ```

### Port Already in Use

**Error:** `EADDRINUSE: address already in use :::5000`

**Solution:**
1. Find and kill the process using the port:
   ```bash
   # macOS/Linux
   lsof -ti:5000 | xargs kill -9
   
   # Windows
   netstat -ano | findstr :5000
   taskkill /PID <PID> /F
   ```

2. Or change the port in `server/.env`:
   ```env
   PORT=5001
   ```

### CORS Errors

**Error:** `Access to XMLHttpRequest blocked by CORS policy`

**Solution:**
Make sure your `client/.env` and `server/.env` have matching URLs:

```env
# client/.env
VITE_API_URL=http://localhost:5000/api

# server/.env
CLIENT_URL=http://localhost:5173
```

### File Upload Issues

**Error:** `ENOENT: no such file or directory, open 'uploads/notes/...'`

**Solution:**
Create the upload directories:
```bash
cd server
mkdir -p uploads/notes
```

## 🌐 Deployment

### Deploying to Heroku (Backend)

1. Install Heroku CLI
2. Login and create app:
   ```bash
   heroku login
   heroku create gcetnotes-api
   ```

3. Set environment variables:
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set MONGODB_URI=your_mongodb_atlas_uri
   heroku config:set JWT_SECRET=your_secret
   heroku config:set CLIENT_URL=https://your-frontend-url.com
   ```

4. Deploy:
   ```bash
   git subtree push --prefix server heroku main
   ```

### Deploying to Vercel/Netlify (Frontend)

1. Build the project:
   ```bash
   cd client
   npm run build
   ```

2. Deploy `dist` folder to Vercel/Netlify

3. Set environment variable:
   ```
   VITE_API_URL=https://your-backend-url.com/api
   ```

## 📞 Support

For issues and questions:
- Email: gcetnotes@gmail.com
- Create an issue on GitHub

## 🎉 You're All Set!

Your GCET Notes platform should now be running successfully. Start by:
1. Creating an admin account
2. Registering a few test users
3. Uploading some sample notes
4. Testing the approval workflow

Happy coding! 🚀
