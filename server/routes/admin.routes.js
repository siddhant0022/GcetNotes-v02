import express from 'express';
import {
  getPendingNotes,
  approveNote,
  rejectNote,
  getStats,
  getAllUsers,
  toggleUserStatus,
  bulkApproveNotes
} from '../controllers/admin.controller.js';
import { protect, admin } from '../middleware/auth.middleware.js';

const router = express.Router();

// All routes require authentication and admin role
router.use(protect);
router.use(admin);

// Note management
router.get('/pending', getPendingNotes);
router.put('/approve/:id', approveNote);
router.put('/reject/:id', rejectNote);
router.post('/bulk-approve', bulkApproveNotes);

// Statistics
router.get('/stats', getStats);

// User management
router.get('/users', getAllUsers);
router.put('/users/:id/toggle-status', toggleUserStatus);

export default router;
