# Development Guidelines & Best Practices

## 🎨 Design Principles

### 1. Consistency
- Use the established design system (colors, typography, spacing)
- Follow component naming conventions
- Maintain consistent animation patterns

### 2. Responsiveness
- Mobile-first approach
- Test on multiple screen sizes
- Use Tailwind's responsive utilities (`sm:`, `md:`, `lg:`, `xl:`)

### 3. Performance
- Lazy load components and images
- Minimize re-renders with React.memo and useMemo
- Optimize images and assets
- Use pagination for large datasets

### 4. Accessibility
- Semantic HTML elements
- ARIA labels where needed
- Keyboard navigation support
- Color contrast ratios

## 💻 Code Style Guide

### React Components

```javascript
// Use functional components with hooks
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const ComponentName = ({ prop1, prop2 }) => {
  const [state, setState] = useState(initialState);
  
  useEffect(() => {
    // Side effects
  }, [dependencies]);

  const handleEvent = () => {
    // Event handler
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="container"
    >
      {/* JSX */}
    </motion.div>
  );
};

export default ComponentName;
```

### Styling with Tailwind

```javascript
// ✅ Good - Organized classes
<div className="flex items-center justify-between px-4 py-2 bg-white dark:bg-black rounded-lg shadow-md hover:shadow-lg transition-all">

// ❌ Bad - Too many classes inline
<div className="flex items-center justify-between p-4 bg-white dark:bg-black border border-gray-200 dark:border-gray-700 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">

// ✅ Better - Extract to component classes in index.css
<div className="card-hover">
```

### API Calls

```javascript
// Create reusable API functions
// utils/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export const getNotes = async (params) => {
  const { data } = await api.get('/notes', { params });
  return data;
};

export const uploadNote = async (formData) => {
  const { data } = await api.post('/notes', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  return data;
};

// Use in components
import { getNotes } from '@/utils/api';

const notes = await getNotes({ year: 1, semester: 1 });
```

### Error Handling

```javascript
// ✅ Good - Comprehensive error handling
const handleSubmit = async (formData) => {
  try {
    setLoading(true);
    const response = await uploadNote(formData);
    toast.success('Note uploaded successfully!');
    navigate('/notes');
  } catch (error) {
    console.error('Upload error:', error);
    const message = error.response?.data?.message || 'Upload failed';
    toast.error(message);
  } finally {
    setLoading(false);
  }
};

// ❌ Bad - No error handling
const handleSubmit = async (formData) => {
  const response = await uploadNote(formData);
  navigate('/notes');
};
```

## 🎭 Animation Guidelines

### When to Use Animations

- **Page transitions**: Fade in/slide up on mount
- **Hover effects**: Scale/color changes on interactive elements
- **Loading states**: Spinners, skeletons
- **Success/Error**: Toast notifications with entrance/exit animations
- **Scroll triggers**: Reveal elements as user scrolls

### Animation Duration

```javascript
// Quick interactions
duration: 0.2  // Button press, checkbox toggle

// Standard transitions
duration: 0.3  // Hover effects, dropdown menus

// Page transitions
duration: 0.5  // Route changes, modal open/close

// Decorative animations
duration: 1-2  // Hero section, floating elements
```

### Example Patterns

```javascript
// Stagger children
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1 }
};

<motion.div variants={container} initial="hidden" animate="show">
  {items.map(item => (
    <motion.div key={item.id} variants={item}>
      {item.name}
    </motion.div>
  ))}
</motion.div>
```

## 🔐 Security Best Practices

### 1. Input Validation

```javascript
// Backend - Always validate
import { body, validationResult } from 'express-validator';

router.post('/notes',
  [
    body('title').trim().isLength({ min: 3, max: 200 }),
    body('email').isEmail().normalizeEmail(),
  ],
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    // Process request
  }
);

// Frontend - Validate before submission
const validateForm = () => {
  if (title.length < 3) {
    setError('Title must be at least 3 characters');
    return false;
  }
  return true;
};
```

### 2. Authentication

```javascript
// Always check authentication on protected routes
// Backend
router.get('/profile', protect, getProfile);

// Frontend
<ProtectedRoute>
  <Profile />
</ProtectedRoute>
```

### 3. File Upload Security

```javascript
// Limit file types and sizes
const fileFilter = (req, file, cb) => {
  if (file.mimetype === 'application/pdf') {
    cb(null, true);
  } else {
    cb(new Error('Only PDF files allowed'), false);
  }
};

const upload = multer({
  storage: storage,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB
  fileFilter: fileFilter
});
```

### 4. Sanitization

```javascript
// Sanitize user input
import DOMPurify from 'dompurify';

const sanitizedDescription = DOMPurify.sanitize(userInput);
```

## 📊 Performance Optimization

### 1. Component Optimization

```javascript
// Memoize expensive components
import { memo } from 'react';

const NoteCard = memo(({ note }) => {
  // Component logic
});

// Memoize expensive calculations
const filteredNotes = useMemo(() => {
  return notes.filter(note => note.year === selectedYear);
}, [notes, selectedYear]);

// Memoize callbacks
const handleClick = useCallback(() => {
  // Handler logic
}, [dependencies]);
```

### 2. Image Optimization

```javascript
// Use lazy loading
<img 
  src={note.thumbnailUrl} 
  alt={note.title}
  loading="lazy"
/>

// Responsive images
<picture>
  <source srcSet={`${note.image}-sm.jpg`} media="(max-width: 640px)" />
  <source srcSet={`${note.image}-md.jpg`} media="(max-width: 1024px)" />
  <img src={`${note.image}-lg.jpg`} alt={note.title} />
</picture>
```

### 3. Code Splitting

```javascript
// Lazy load routes
import { lazy, Suspense } from 'react';

const AdminDashboard = lazy(() => import('./pages/admin/Dashboard'));

<Suspense fallback={<LoadingSpinner />}>
  <AdminDashboard />
</Suspense>
```

### 4. Database Queries

```javascript
// Use indexes
noteSchema.index({ year: 1, semester: 1, branch: 1 });
noteSchema.index({ status: 1, createdAt: -1 });

// Pagination
const notes = await Note.find(query)
  .limit(limit)
  .skip((page - 1) * limit)
  .select('title subject year semester') // Only select needed fields
  .lean(); // Return plain objects instead of Mongoose documents
```

## 🧪 Testing Guidelines

### Unit Tests (to be implemented)

```javascript
// Example using Jest and React Testing Library
import { render, screen, fireEvent } from '@testing-library/react';
import NoteCard from './NoteCard';

describe('NoteCard', () => {
  const mockNote = {
    title: 'Test Note',
    subject: 'Mathematics',
    year: 1
  };

  test('renders note title', () => {
    render(<NoteCard note={mockNote} />);
    expect(screen.getByText('Test Note')).toBeInTheDocument();
  });

  test('calls onClick when card is clicked', () => {
    const handleClick = jest.fn();
    render(<NoteCard note={mockNote} onClick={handleClick} />);
    
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

## 🐛 Debugging Tips

### 1. React DevTools
- Install React DevTools browser extension
- Inspect component hierarchy
- Check props and state

### 2. Network Tab
- Monitor API requests
- Check request/response data
- Verify status codes

### 3. Console Logging

```javascript
// ✅ Good - Descriptive logs
console.log('Notes fetched:', notes.length, 'items');
console.error('Failed to upload note:', error.message);

// ❌ Bad - Generic logs
console.log(data);
```

### 4. Error Boundaries

```javascript
// Create ErrorBoundary component
class ErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback />;
    }
    return this.props.children;
  }
}

// Wrap app or specific components
<ErrorBoundary>
  <App />
</ErrorBoundary>
```

## 📝 Git Workflow

### Commit Messages

```bash
# ✅ Good
git commit -m "feat: Add PDF viewer component"
git commit -m "fix: Resolve upload file size limit issue"
git commit -m "style: Update button hover animations"
git commit -m "refactor: Extract API calls to utils"

# ❌ Bad
git commit -m "update"
git commit -m "fix bug"
git commit -m "changes"
```

### Branch Naming

```bash
feature/note-filtering
bugfix/login-validation
refactor/api-structure
hotfix/file-upload-crash
```

## 🚀 Deployment Checklist

- [ ] Environment variables set correctly
- [ ] MongoDB connection string updated
- [ ] JWT secret changed to production value
- [ ] CORS origins configured
- [ ] File size limits appropriate
- [ ] Error logging implemented
- [ ] SSL/HTTPS enabled
- [ ] Rate limiting configured
- [ ] Database backed up
- [ ] Frontend built and optimized
- [ ] API endpoints documented
- [ ] Admin account created

## 📚 Additional Resources

- [React Documentation](https://react.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [GSAP Documentation](https://greensock.com/docs/)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [Mongoose Documentation](https://mongoosejs.com/docs/)

---

Following these guidelines will help maintain code quality and consistency across the project!
