import express from 'express';
import {
  getNotes,
  getNoteById,
  uploadNote,
  updateNote,
  deleteNote,
  incrementDownload,
  getMyUploads
} from '../controllers/note.controller.js';
import { protect, optionalAuth } from '../middleware/auth.middleware.js';
import { upload, handleMulterError } from '../middleware/upload.middleware.js';

const router = express.Router();

// Public routes
router.get('/', optionalAuth, getNotes);
router.get('/:id', getNoteById);
router.post('/:id/download', incrementDownload);

// Protected routes
router.post('/', protect, upload.single('file'), handleMulterError, uploadNote);
router.put('/:id', protect, updateNote);
router.delete('/:id', protect, deleteNote);
router.get('/user/my-uploads', protect, getMyUploads);

export default router;
