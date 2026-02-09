import Note from '../models/Note.model.js';
import User from '../models/User.model.js';

// @desc    Get all pending notes
// @route   GET /api/admin/pending
// @access  Private/Admin
export const getPendingNotes = async (req, res) => {
  try {
    const notes = await Note.find({ status: 'pending' })
      .populate('uploadedBy', 'name email year branch avatar')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: { notes, count: notes.length }
    });
  } catch (error) {
    console.error('Get pending notes error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching pending notes'
    });
  }
};

// @desc    Approve a note
// @route   PUT /api/admin/approve/:id
// @access  Private/Admin
export const approveNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found'
      });
    }

    if (note.status === 'approved') {
      return res.status(400).json({
        success: false,
        message: 'Note is already approved'
      });
    }

    note.status = 'approved';
    note.approvedBy = req.user._id;
    note.approvedAt = new Date();
    await note.save();

    res.status(200).json({
      success: true,
      message: 'Note approved successfully',
      data: { note }
    });
  } catch (error) {
    console.error('Approve note error:', error);
    res.status(500).json({
      success: false,
      message: 'Error approving note'
    });
  }
};

// @desc    Reject a note
// @route   PUT /api/admin/reject/:id
// @access  Private/Admin
export const rejectNote = async (req, res) => {
  try {
    const { reason } = req.body;

    if (!reason) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a rejection reason'
      });
    }

    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found'
      });
    }

    note.status = 'rejected';
    note.rejectionReason = reason;
    await note.save();

    res.status(200).json({
      success: true,
      message: 'Note rejected',
      data: { note }
    });
  } catch (error) {
    console.error('Reject note error:', error);
    res.status(500).json({
      success: false,
      message: 'Error rejecting note'
    });
  }
};

// @desc    Get platform statistics
// @route   GET /api/admin/stats
// @access  Private/Admin
export const getStats = async (req, res) => {
  try {
    // Get counts
    const totalNotes = await Note.countDocuments({ status: 'approved' });
    const pendingNotes = await Note.countDocuments({ status: 'pending' });
    const totalUsers = await User.countDocuments({ role: 'student' });
    const totalDownloads = await Note.aggregate([
      { $match: { status: 'approved' } },
      { $group: { _id: null, total: { $sum: '$downloads' } } }
    ]);
    const totalViews = await Note.aggregate([
      { $match: { status: 'approved' } },
      { $group: { _id: null, total: { $sum: '$views' } } }
    ]);

    // Get notes by category
    const notesByCategory = await Note.aggregate([
      { $match: { status: 'approved' } },
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    // Get notes by year
    const notesByYear = await Note.aggregate([
      { $match: { status: 'approved' } },
      { $group: { _id: '$year', count: { $sum: 1 } } },
      { $sort: { _id: 1 } }
    ]);

    // Get top contributors
    const topContributors = await User.aggregate([
      {
        $lookup: {
          from: 'notes',
          localField: '_id',
          foreignField: 'uploadedBy',
          as: 'notes'
        }
      },
      {
        $project: {
          name: 1,
          email: 1,
          avatar: 1,
          notesCount: {
            $size: {
              $filter: {
                input: '$notes',
                as: 'note',
                cond: { $eq: ['$$note.status', 'approved'] }
              }
            }
          }
        }
      },
      { $match: { notesCount: { $gt: 0 } } },
      { $sort: { notesCount: -1 } },
      { $limit: 5 }
    ]);

    // Get recent activity
    const recentNotes = await Note.find({ status: 'approved' })
      .populate('uploadedBy', 'name avatar')
      .sort({ createdAt: -1 })
      .limit(5)
      .select('title subject year semester createdAt');

    res.status(200).json({
      success: true,
      data: {
        overview: {
          totalNotes,
          pendingNotes,
          totalUsers,
          totalDownloads: totalDownloads[0]?.total || 0,
          totalViews: totalViews[0]?.total || 0
        },
        notesByCategory,
        notesByYear,
        topContributors,
        recentNotes
      }
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching statistics'
    });
  }
};

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
export const getAllUsers = async (req, res) => {
  try {
    const { page = 1, limit = 20, search } = req.query;

    const query = {};
    if (search) {
      query.$or = [
        { name: new RegExp(search, 'i') },
        { email: new RegExp(search, 'i') }
      ];
    }

    const skip = (page - 1) * limit;
    const users = await User.find(query)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await User.countDocuments(query);

    res.status(200).json({
      success: true,
      data: {
        users,
        pagination: {
          total,
          page: parseInt(page),
          pages: Math.ceil(total / limit),
          limit: parseInt(limit)
        }
      }
    });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching users'
    });
  }
};

// @desc    Toggle user active status
// @route   PUT /api/admin/users/:id/toggle-status
// @access  Private/Admin
export const toggleUserStatus = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    if (user.role === 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Cannot modify admin user status'
      });
    }

    user.isActive = !user.isActive;
    await user.save();

    res.status(200).json({
      success: true,
      message: `User ${user.isActive ? 'activated' : 'deactivated'} successfully`,
      data: { user }
    });
  } catch (error) {
    console.error('Toggle user status error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating user status'
    });
  }
};

// @desc    Bulk approve notes
// @route   POST /api/admin/bulk-approve
// @access  Private/Admin
export const bulkApproveNotes = async (req, res) => {
  try {
    const { noteIds } = req.body;

    if (!noteIds || !Array.isArray(noteIds) || noteIds.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide an array of note IDs'
      });
    }

    const result = await Note.updateMany(
      { _id: { $in: noteIds }, status: 'pending' },
      {
        $set: {
          status: 'approved',
          approvedBy: req.user._id,
          approvedAt: new Date()
        }
      }
    );

    res.status(200).json({
      success: true,
      message: `${result.modifiedCount} notes approved successfully`,
      data: { modifiedCount: result.modifiedCount }
    });
  } catch (error) {
    console.error('Bulk approve error:', error);
    res.status(500).json({
      success: false,
      message: 'Error in bulk approval'
    });
  }
};
