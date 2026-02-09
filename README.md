cd# GCET Notes Platform 📚

A modern, animated MERN stack platform for sharing and accessing educational notes with an intuitive interface and powerful features.

## ✨ Features

- 🎨 **Modern Design** - Inspired by premium portfolio sites with smooth animations
- 🌓 **Dark/Light Mode** - Blue-black dark theme & blue-white light theme
- 📱 **Responsive** - Works perfectly on all devices
- 📄 **Built-in PDF Viewer** - View notes without leaving the platform
- 👤 **User Authentication** - Secure login/signup system
- 📤 **User Uploads** - Students can upload notes for approval
- ✅ **Admin Approval System** - Quality control for uploaded content
- 🔍 **Search & Filter** - Find notes quickly by subject, year, semester
- 🎭 **Smooth Animations** - GSAP & Framer Motion powered interactions
- 📊 **Organized Content** - Well-structured by year, semester, and subject

## 🛠️ Tech Stack

### Frontend
- React 18
- Vite
- Tailwind CSS
- Framer Motion
- GSAP
- React Router v6
- Axios
- React PDF Viewer
- Lucide React Icons

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- Multer (File uploads)
- Bcrypt
- CORS

## 📁 Project Structure

```
gcetnotes-platform/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/        # Page components
│   │   ├── context/      # Context providers
│   │   ├── utils/        # Utility functions
│   │   ├── styles/       # Global styles
│   │   └── App.jsx
│   └── package.json
│
├── server/                # Express backend
│   ├── config/           # Configuration files
│   ├── controllers/      # Route controllers
│   ├── models/          # Mongoose models
│   ├── routes/          # API routes
│   ├── middleware/      # Custom middleware
│   ├── uploads/         # Uploaded files
│   └── server.js
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd gcetnotes-platform
```

2. **Install Backend Dependencies**
```bash
cd server
npm install
```

3. **Install Frontend Dependencies**
```bash
cd ../client
npm install
```

4. **Environment Setup**

Create `.env` file in the `server` directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/gcetnotes
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

Create `.env` file in the `client` directory:
```env
VITE_API_URL=http://localhost:5000/api
```

5. **Run MongoDB**
```bash
# If using local MongoDB
mongod
```

6. **Start the Backend**
```bash
cd server
npm run dev
```

7. **Start the Frontend**
```bash
cd client
npm run dev
```

8. **Access the Application**
- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## 👤 Default Admin Account

After first setup, create an admin account:
- Email: admin@gcet.edu
- Password: Admin@123

## 📖 Usage

### For Students
1. Browse notes by year and semester
2. View PDF notes with built-in viewer
3. Download notes for offline use
4. Upload your own notes for sharing
5. Track upload approval status

### For Admins
1. Review pending note submissions
2. Approve or reject uploads
3. Manage existing notes
4. View platform statistics
5. Moderate user content

## 🎨 Theme Colors

### Dark Mode
- Primary: Blue (#3B82F6)
- Background: Black (#000000)
- Surface: Dark Gray (#1F2937)

### Light Mode
- Primary: Blue (#3B82F6)
- Background: White (#FFFFFF)
- Surface: Light Gray (#F3F4F6)

## 📝 API Endpoints

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user
- GET `/api/auth/me` - Get current user

### Notes
- GET `/api/notes` - Get all approved notes
- GET `/api/notes/:id` - Get single note
- POST `/api/notes` - Upload new note (auth required)
- PUT `/api/notes/:id` - Update note (admin only)
- DELETE `/api/notes/:id` - Delete note (admin only)

### Admin
- GET `/api/admin/pending` - Get pending notes
- PUT `/api/admin/approve/:id` - Approve note
- PUT `/api/admin/reject/:id` - Reject note
- GET `/api/admin/stats` - Get platform statistics

## 🤝 Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

MIT License - feel free to use this project for learning and development.

## 👨‍💻 Authors

- **Siddhant** - [Portfolio](https://siddhantnet.vercel.app/)
- **Nishant** - [Portfolio](https://whynishant.netlify.app/)

## 🙏 Acknowledgments

- Design inspiration from modern portfolio sites
- GCET community for feedback and support
- Open source community for amazing tools

---

Made with ❤️ for GCET Students
