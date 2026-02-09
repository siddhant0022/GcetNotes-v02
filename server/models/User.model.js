import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a name'],
    trim: true,
    maxlength: [50, 'Name cannot be more than 50 characters']
  },
  email: {
    type: String,
    required: [true, 'Please provide an email'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      'Please provide a valid email'
    ]
  },
  password: {
    type: String,
    required: [true, 'Please provide a password'],
    minlength: [6, 'Password must be at least 6 characters'],
    select: false
  },
  role: {
    type: String,
    enum: ['student', 'admin'],
    default: 'student'
  },
  year: {
    type: Number,
    enum: [1, 2, 3, 4],
    required: function() {
      return this.role === 'student';
    }
  },
  branch: {
    type: String,
    enum: ['CSE', 'ECE', 'ME', 'CE', 'EE', 'IT', 'Other'],
    required: function() {
      return this.role === 'student';
    }
  },
  enrollmentNumber: {
    type: String,
    sparse: true,
    unique: true
  },
  avatar: {
    type: String,
    default: 'https://ui-avatars.com/api/?background=3B82F6&color=fff&name='
  },
  uploadedNotes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Note'
  }],
  savedNotes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Note'
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  lastLogin: {
    type: Date
  }
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    return next();
  }
  
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Method to compare password
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Update avatar with name
userSchema.pre('save', function(next) {
  if (this.isModified('name') && this.avatar.includes('ui-avatars.com')) {
    this.avatar = `https://ui-avatars.com/api/?background=3B82F6&color=fff&name=${encodeURIComponent(this.name)}`;
  }
  next();
});

const User = mongoose.model('User', userSchema);

export default User;
