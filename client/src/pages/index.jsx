// Placeholder pages - to be fully implemented


import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export const Notes = () => (
  <div className="min-h-screen pt-20 px-4">
    <div className="max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">Browse Notes</h1>
      <p className="text-gray-600 dark:text-gray-400">Notes browsing page - implement filters, grid, and search</p>
    </div>
  </div>
);

export const NoteView = () => (
  <div className="min-h-screen pt-20 px-4">
    <div className="max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">Note Viewer</h1>
      <p className="text-gray-600 dark:text-gray-400">PDF viewer page with note details</p>
    </div>
  </div>
);

export const Upload = () => (
  <div className="min-h-screen pt-20 px-4">
    <div className="max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">Upload Notes</h1>
      <p className="text-gray-600 dark:text-gray-400">Upload form with file picker and metadata</p>
    </div>
  </div>
);

export const Login = () => {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen pt-20 px-4 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full card"
      >
        <h1 className="text-3xl font-bold mb-6 text-center">Login</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8 text-center">
          Login form - implement with AuthContext
        </p>
        <button
          onClick={() => navigate('/')}
          className="btn-primary w-full"
        >
          Back to Home
        </button>
      </motion.div>
    </div>
  );
};

export const Register = () => (
  <div className="min-h-screen pt-20 px-4 flex items-center justify-center">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-md w-full card"
    >
      <h1 className="text-3xl font-bold mb-6 text-center">Sign Up</h1>
      <p className="text-gray-600 dark:text-gray-400 text-center">
        Registration form with validation
      </p>
    </motion.div>
  </div>
);

export const Profile = () => (
  <div className="min-h-screen pt-20 px-4">
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">Profile</h1>
      <p className="text-gray-600 dark:text-gray-400">User profile page with stats</p>
    </div>
  </div>
);

export const MyUploads = () => (
  <div className="min-h-screen pt-20 px-4">
    <div className="max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">My Uploads</h1>
      <p className="text-gray-600 dark:text-gray-400">List of user uploaded notes with status</p>
    </div>
  </div>
);

export const About = () => (
  <div className="min-h-screen pt-20 px-4">
    <div className="max-w-4xl mx-auto prose dark:prose-invert">
      <h1>About GCET Notes</h1>
      <p>Platform information and team details</p>
    </div>
  </div>
);

export const NotFound = () => {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <h1 className="text-9xl font-bold gradient-text mb-4">404</h1>
        <h2 className="text-3xl font-bold mb-4">Page Not Found</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          The page you're looking for doesn't exist.
        </p>
        <button
          onClick={() => navigate('/')}
          className="btn-primary"
        >
          Go Home
        </button>
      </motion.div>
    </div>
  );
};
