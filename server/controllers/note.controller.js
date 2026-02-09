import Note from '../models/Note.model.js';
import User from '../models/User.model.js';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// @desc    Get all approved notes with filters
// @route   GET /api/notes
// @access  Public
export const getNotes = async (req, res) => {
  try {
    const { year, semester, branch, category, subject, search, page = 1, limit = 20 } = req.query;

    // Build query
    const query = { status: 'approved' };

    if (year) query.year = year;
    if (semester) query.semester = semester;
    if (branch && branch !== 'All') query.branch = { $in: [branch, 'All', 'Common'] };
    if (category) query.category = category;
    if (subject) query.subject = new RegExp(subject, 'i');
    if (search) {
      query.$text = { $search: search };
    }

    // Execute query with pagination
    const skip = (page - 1) * limit;
    const notes = await Note.find(query)
      .populate('uploadedBy', 'name avatar')
      .sort({ isFeatured: -1, createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Note.countDocuments(query);

    res.status(200).json({
      success: true,
      data: {
        notes,
        pagination: {
          total,
          page: parseInt(page),
          pages: Math.ceil(total / limit),
          limit: parseInt(limit)
        }
      }
    });
  } catch (error) {
    console.error('Get notes error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching notes'
    });
  }
};

// @desc    Get single note by ID
// @route   GET /api/notes/:id
// @access  Public
export const getNoteById = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id)
      .populate('uploadedBy', 'name avatar year branch')
      .populate('approvedBy', 'name');

    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found'
      });
    }

    // Increment views
    note.views += 1;
    await note.save();

    res.status(200).json({
      success: true,
      data: { note }
    });
  } catch (error) {
    console.error('Get note error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching note'
    });
  }
};

// @desc    Upload a new note
// @route   POST /api/notes
// @access  Private
export const uploadNote = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload a PDF file'
      });
    }

    const {
      title,
      description,
      subject,
      subjectCode,
      year,
      semester,
      branch,
      category,
      tags
    } = req.body;

    // Validation
    if (!title || !description || !subject || !year || !semester || !branch || !category) {
      // Delete uploaded file if validation fails
      fs.unlinkSync(req.file.path);
      
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields'
      });
    }

    // Create note
    const note = await Note.create({
      title,
      description,
      subject,
      subjectCode,
      year,
      semester,
      branch,
      category,
      fileUrl: `/uploads/notes/${req.file.filename}`,
      fileName: req.file.originalname,
      fileSize: req.file.size,
      fileType: req.file.mimetype,
      uploadedBy: req.user._id,
      tags: tags ? tags.split(',').map(tag => tag.trim()) : [],
      status: req.user.role === 'admin' ? 'approved' : 'pending'
    });

    // Add note to user's uploaded notes
    await User.findByIdAndUpdate(req.user._id, {
      $push: { uploadedNotes: note._id }
    });

    // If admin uploaded, auto-approve
    if (req.user.role === 'admin') {
      note.approvedBy = req.user._id;
      note.approvedAt = new Date();
      await note.save();
    }

    res.status(201).json({
      success: true,
      message: req.user.role === 'admin' 
        ? 'Note uploaded and approved successfully' 
        : 'Note uploaded successfully. Waiting for admin approval.',
      data: { note }
    });
  } catch (error) {
    console.error('Upload note error:', error);
    
    // Delete uploaded file on error
    if (req.file) {
      try {
        fs.unlinkSync(req.file.path);
      } catch (err) {
        console.error('Error deleting file:', err);
      }
    }
    
    res.status(500).json({
      success: false,
      message: 'Error uploading note'
    });
  }
};

// @desc    Update note
// @route   PUT /api/notes/:id
// @access  Private (Owner or Admin)
export const updateNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found'
      });
    }

    // Check permission
    if (note.uploadedBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this note'
      });
    }

    const { title, description, subject, subjectCode, tags, isFeatured } = req.body;

    if (title) note.title = title;
    if (description) note.description = description;
    if (subject) note.subject = subject;
    if (subjectCode) note.subjectCode = subjectCode;
    if (tags) note.tags = tags.split(',').map(tag => tag.trim());
    if (isFeatured !== undefined && req.user.role === 'admin') {
      note.isFeatured = isFeatured;
    }

    await note.save();

    res.status(200).json({
      success: true,
      message: 'Note updated successfully',
      data: { note }
    });
  } catch (error) {
    console.error('Update note error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating note'
    });
  }
};

// @desc    Delete note
// @route   DELETE /api/notes/:id
// @access  Private (Owner or Admin)
export const deleteNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found'
      });
    }

    // Check permission
    if (note.uploadedBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this note'
      });
    }

    // Delete file from filesystem
    const filePath = path.join(__dirname, '..', note.fileUrl);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    // Remove from user's uploaded notes
    await User.findByIdAndUpdate(note.uploadedBy, {
      $pull: { uploadedNotes: note._id }
    });

    await note.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Note deleted successfully'
    });
  } catch (error) {
    console.error('Delete note error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting note'
    });
  }
};

// @desc    Increment download count
// @route   POST /api/notes/:id/download
// @access  Public
export const incrementDownload = async (req, res) => {
  try {
    const note = await Note.findByIdAndUpdate(
      req.params.id,
      { $inc: { downloads: 1 } },
      { new: true }
    );

    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found'
      });
    }

    res.status(200).json({
      success: true,
      data: { downloads: note.downloads }
    });
  } catch (error) {
    console.error('Increment download error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating download count'
    });
  }
};

// @desc    Get user's uploaded notes
// @route   GET /api/notes/my-uploads
// @access  Private
export const getMyUploads = async (req, res) => {
  try {
    const notes = await Note.find({ uploadedBy: req.user._id })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: { notes, count: notes.length }
    });
  } catch (error) {
    console.error('Get my uploads error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching uploaded notes'
    });
  }
};
