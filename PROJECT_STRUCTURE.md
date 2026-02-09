# GCET Notes Platform - Project Structure

## 📁 Complete File Tree

```
gcetnotes-platform/
│
├── README.md                      # Main documentation
├── INSTALLATION.md                # Detailed installation guide
│
├── server/                        # Backend (Node.js + Express + MongoDB)
│   ├── config/
│   │   └── db.js                 # Database configuration
│   │
│   ├── controllers/              # Business logic
│   │   ├── auth.controller.js   # Authentication logic
│   │   ├── note.controller.js   # Notes CRUD operations
│   │   └── admin.controller.js  # Admin operations
│   │
│   ├── models/                   # Mongoose schemas
│   │   ├── User.model.js        # User schema
│   │   └── Note.model.js        # Note schema
│   │
│   ├── routes/                   # API endpoints
│   │   ├── auth.routes.js       # Auth routes (/api/auth/*)
│   │   ├── note.routes.js       # Note routes (/api/notes/*)
│   │   ├── admin.routes.js      # Admin routes (/api/admin/*)
│   │   └── user.routes.js       # User routes (/api/users/*)
│   │
│   ├── middleware/               # Custom middleware
│   │   ├── auth.middleware.js   # JWT verification
│   │   └── upload.middleware.js # File upload with Multer
│   │
│   ├── uploads/                  # Uploaded files (git-ignored)
│   │   └── notes/               # PDF files
│   │
│   ├── scripts/                  # Utility scripts
│   │   └── createAdmin.js       # Create admin user
│   │
│   ├── .env.example             # Environment variables template
│   ├── .env                     # Your environment variables (create this)
│   ├── .gitignore
│   ├── package.json
│   └── server.js                # Main entry point
│
├── client/                       # Frontend (React + Vite + Tailwind)
│   ├── public/
│   │   └── vite.svg
│   │
│   ├── src/
│   │   ├── components/          # Reusable React components
│   │   │   ├── Navbar.jsx      # Navigation bar
│   │   │   ├── Footer.jsx      # Footer component
│   │   │   ├── ProtectedRoute.jsx
│   │   │   ├── AdminRoute.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   ├── NoteCard.jsx    # (to be created)
│   │   │   ├── PDFViewer.jsx   # (to be created)
│   │   │   └── FileUpload.jsx  # (to be created)
│   │   │
│   │   ├── pages/               # Page components
│   │   │   ├── Home.jsx        # Landing page
│   │   │   ├── index.js        # Page exports
│   │   │   └── admin/          # Admin pages
│   │   │       └── index.js
│   │   │
│   │   ├── context/             # React Context providers
│   │   │   ├── AuthContext.jsx # Authentication state
│   │   │   └── ThemeContext.jsx # Dark/Light mode
│   │   │
│   │   ├── utils/               # Utility functions
│   │   │   ├── api.js          # (to be created) Axios config
│   │   │   └── helpers.js      # (to be created) Helper functions
│   │   │
│   │   ├── styles/
│   │   │   └── index.css       # Global styles + Tailwind
│   │   │
│   │   ├── App.jsx             # Main app component
│   │   └── main.jsx            # Entry point
│   │
│   ├── .env.example
│   ├── .env                     # Your environment variables (create this)
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
│
└── .gitignore
```

## 🎯 Key Features Implementation Status

### ✅ Completed
- [x] Project structure setup
- [x] Backend API foundation
- [x] User authentication system
- [x] Database models (User, Note)
- [x] File upload middleware
- [x] Frontend routing setup
- [x] Theme system (Dark/Light mode)
- [x] Authentication context
- [x] Animated home page
- [x] Navigation component
- [x] Protected routes

### 🚧 To Be Implemented (Placeholders Created)
- [ ] Notes browsing page with filters
- [ ] PDF viewer with react-pdf
- [ ] Note upload form
- [ ] Login/Register forms
- [ ] User profile page
- [ ] Admin dashboard
- [ ] Admin approval interface
- [ ] User management
- [ ] Search functionality
- [ ] Saved notes feature
- [ ] Note rating system

## 📋 API Endpoints Reference

### Authentication (`/api/auth`)
```
POST   /register          # Register new user
POST   /login            # Login user
GET    /me               # Get current user
PUT    /profile          # Update profile
```

### Notes (`/api/notes`)
```
GET    /                 # Get all approved notes (with filters)
GET    /:id              # Get single note
POST   /                 # Upload new note (auth required)
PUT    /:id              # Update note (owner/admin)
DELETE /:id              # Delete note (owner/admin)
POST   /:id/download     # Increment download count
GET    /user/my-uploads  # Get user's uploaded notes
```

### Admin (`/api/admin`)
```
GET    /pending          # Get pending notes
PUT    /approve/:id      # Approve note
PUT    /reject/:id       # Reject note
POST   /bulk-approve     # Approve multiple notes
GET    /stats            # Platform statistics
GET    /users            # Get all users
PUT    /users/:id/toggle-status  # Activate/deactivate user
```

### Users (`/api/users`)
```
POST   /save/:noteId     # Save/unsave note
GET    /saved            # Get saved notes
```

## 🎨 Design System

### Colors
```javascript
// Primary (Blue)
primary-50 to primary-950

// Dark mode
dark-50 to dark-950

// Usage
- Primary actions: primary-500
- Hover: primary-600
- Text gradient: primary-500 to primary-700
- Dark background: black
- Dark surface: gray-900
- Light background: white
- Light surface: gray-50
```

### Typography
```javascript
// Font Families
- Body: 'Inter', sans-serif
- Headers: 'Space Grotesk', sans-serif

// Sizes
- Heading: text-4xl to text-7xl
- Body: text-base to text-xl
- Small: text-sm, text-xs
```

### Components
```javascript
// Buttons
- btn-primary: Primary action button
- btn-secondary: Secondary button
- btn-outline: Outlined button

// Cards
- card: Basic card with glass effect
- card-hover: Card with hover animation
- glass-card: Glassmorphism effect

// Inputs
- input: Standard input field
```

## 🔐 Authentication Flow

1. User registers → JWT token created → Stored in localStorage
2. Token sent with every API request in Authorization header
3. Backend middleware verifies token
4. User data accessible via AuthContext
5. Protected routes check authentication status

## 📤 File Upload Flow

1. User selects PDF file
2. Frontend sends multipart/form-data to `/api/notes`
3. Multer middleware processes file
4. File saved to `uploads/notes/`
5. Note metadata saved to MongoDB
6. Admin approval required (unless uploaded by admin)
7. Approved notes visible to all users

## 🎭 Animation System

### Libraries Used
- **Framer Motion**: React components animation
- **GSAP**: Complex scroll and timeline animations

### Animation Patterns
```javascript
// Page entrance
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}

// Hover effects
whileHover={{ scale: 1.05 }}

// Scroll-triggered (GSAP)
scrollTrigger: {
  trigger: element,
  start: 'top 80%'
}
```

## 🔄 State Management

### Contexts
- **AuthContext**: User authentication state
  - user, loading, isAuthenticated, isAdmin
  - login(), register(), logout()

- **ThemeContext**: Dark/Light mode
  - isDark, toggleTheme()

## 🚀 Development Workflow

1. **Start MongoDB** → Ensure database is running
2. **Start Backend** → `cd server && npm run dev`
3. **Start Frontend** → `cd client && npm run dev`
4. **Make Changes** → Hot reload enabled on both
5. **Test** → Access http://localhost:5173
6. **Commit** → Git version control

## 📦 Production Build

```bash
# Backend
cd server
npm start

# Frontend
cd client
npm run build
# Deploy 'dist' folder
```

## 🎯 Next Steps for Full Implementation

1. **Complete Note Browsing Page**
   - Add filters (year, semester, branch, category)
   - Implement grid layout with NoteCard components
   - Add search functionality
   - Pagination

2. **Implement PDF Viewer**
   - Use react-pdf library
   - Add zoom, page navigation
   - Download button

3. **Create Upload Form**
   - File picker with drag-and-drop
   - Metadata input fields
   - Validation
   - Progress indicator

4. **Build Admin Dashboard**
   - Statistics cards
   - Charts for analytics
   - Quick actions

5. **User Profile**
   - Edit profile information
   - View upload history
   - Saved notes list
   - Statistics

---

This structure provides a solid foundation for a modern, scalable notes-sharing platform!
