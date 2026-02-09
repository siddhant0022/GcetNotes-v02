import mongoose from 'mongoose';

const noteSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a title'],
    trim: true,
    maxlength: [200, 'Title cannot be more than 200 characters']
  },
  description: {
    type: String,
    required: [true, 'Please provide a description'],
    maxlength: [1000, 'Description cannot be more than 1000 characters']
  },
  subject: {
    type: String,
    required: [true, 'Please provide a subject name'],
    trim: true
  },
  subjectCode: {
    type: String,
    trim: true,
    uppercase: true
  },
  year: {
    type: Number,
    required: [true, 'Please provide academic year'],
    enum: [1, 2, 3, 4],
    min: 1,
    max: 4
  },
  semester: {
    type: Number,
    required: [true, 'Please provide semester'],
    enum: [1, 2, 3, 4, 5, 6, 7, 8],
    min: 1,
    max: 8
  },
  branch: {
    type: String,
    required: [true, 'Please provide branch'],
    enum: ['CSE', 'ECE', 'ME', 'CE', 'EE', 'IT', 'Common', 'All']
  },
  category: {
    type: String,
    required: [true, 'Please provide category'],
    enum: ['Notes', 'Assignment', 'Question Paper', 'Syllabus', 'Quantum', 'Lab Manual', 'Other']
  },
  fileUrl: {
    type: String,
    required: [true, 'Please provide file URL']
  },
  fileName: {
    type: String,
    required: true
  },
  fileSize: {
    type: Number, // in bytes
    required: true
  },
  fileType: {
    type: String,
    default: 'application/pdf'
  },
  thumbnailUrl: {
    type: String
  },
  uploadedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  approvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  approvedAt: {
    type: Date
  },
  rejectionReason: {
    type: String
  },
  views: {
    type: Number,
    default: 0
  },
  downloads: {
    type: Number,
    default: 0
  },
  rating: {
    average: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    count: {
      type: Number,
      default: 0
    }
  },
  tags: [{
    type: String,
    trim: true,
    lowercase: true
  }],
  isPublic: {
    type: Boolean,
    default: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Indexes for better query performance
noteSchema.index({ year: 1, semester: 1, branch: 1 });
noteSchema.index({ subject: 'text', title: 'text', description: 'text' });
noteSchema.index({ status: 1, createdAt: -1 });
noteSchema.index({ uploadedBy: 1 });

// Virtual for formatted file size
noteSchema.virtual('formattedSize').get(function() {
  const size = this.fileSize;
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(2)} KB`;
  return `${(size / (1024 * 1024)).toFixed(2)} MB`;
});

// Ensure virtuals are included in JSON
noteSchema.set('toJSON', { virtuals: true });
noteSchema.set('toObject', { virtuals: true });

const Note = mongoose.model('Note', noteSchema);

export default Note;
