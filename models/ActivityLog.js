const mongoose = require('mongoose');

const activityLogSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  action: {
    type: String,
    required: true,
    enum: [
      'login',
      'logout',
      'register',
      'password_change',
      'password_reset_request',
      'password_reset_complete',
      'email_verification',
      'profile_update',
      'profile_image_update',
      '2fa_enabled',
      '2fa_disabled',
      '2fa_verified',
      'role_change',
      'account_locked',
      'account_unlocked',
      'user_created',
      'user_updated',
      'user_deleted',
      'failed_login'
    ]
  },
  description: {
    type: String,
    required: true
  },
  ipAddress: {
    type: String,
    default: null
  },
  userAgent: {
    type: String,
    default: null
  },
  metadata: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  },
  status: {
    type: String,
    enum: ['success', 'failed', 'warning'],
    default: 'success'
  }
}, {
  timestamps: true
});

// Indexes for efficient queries
activityLogSchema.index({ user: 1, createdAt: -1 });
activityLogSchema.index({ action: 1 });
activityLogSchema.index({ createdAt: -1 });

// Static method to create log
activityLogSchema.statics.createLog = async function(logData) {
  try {
    return await this.create(logData);
  } catch (error) {
    console.error('Error creating activity log:', error);
    // Don't throw error to prevent breaking main operations
    return null;
  }
};

// Static method to get user activity
activityLogSchema.statics.getUserActivity = async function(userId, limit = 50) {
  return await this.find({ user: userId })
    .sort({ createdAt: -1 })
    .limit(limit)
    .select('-__v');
};

// Static method to get recent activity for dashboard
activityLogSchema.statics.getRecentActivity = async function(limit = 100) {
  return await this.find()
    .populate('user', 'username email firstName lastName')
    .sort({ createdAt: -1 })
    .limit(limit)
    .select('-__v');
};

module.exports = mongoose.model('ActivityLog', activityLogSchema);