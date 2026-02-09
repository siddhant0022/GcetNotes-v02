import express from 'express';
import User from '../models/User.model.js';
import Note from '../models/Note.model.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

// @desc    Save/unsave a note
// @route   POST /api/users/save/:noteId
// @access  Private
router.post('/save/:noteId', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const noteId = req.params.noteId;

    // Check if note exists
    const note = await Note.findById(noteId);
    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found'
      });
    }

    // Toggle save
    const index = user.savedNotes.indexOf(noteId);
    if (index > -1) {
      user.savedNotes.splice(index, 1);
      await user.save();
      return res.status(200).json({
        success: true,
        message: 'Note removed from saved',
        data: { saved: false }
      });
    } else {
      user.savedNotes.push(noteId);
      await user.save();
      return res.status(200).json({
        success: true,
        message: 'Note saved successfully',
        data: { saved: true }
      });
    }
  } catch (error) {
    console.error('Save note error:', error);
    res.status(500).json({
      success: false,
      message: 'Error saving note'
    });
  }
});

// @desc    Get saved notes
// @route   GET /api/users/saved
// @access  Private
router.get('/saved', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate({
        path: 'savedNotes',
        match: { status: 'approved' },
        populate: { path: 'uploadedBy', select: 'name avatar' }
      });

    res.status(200).json({
      success: true,
      data: { notes: user.savedNotes }
    });
  } catch (error) {
    console.error('Get saved notes error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching saved notes'
    });
  }
});

export default router;
