const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const twoFactorController = require('../controllers/twoFactorController');
const upload = require('../config/multer');
const { validateProfileUpdate, validatePasswordChange, validateUserManagement, validate2FA, handleValidationErrors } = require('../middleware/validation');
const { isAuthenticatedJWT, isAdmin, isModerator, isOwnerOrAdmin } = require('../middleware/auth');

// Profile routes
// @route   GET /api/users/profile
// @desc    Get current user profile
// @access  Private
router.get('/profile', isAuthenticatedJWT, userController.getProfile);

// @route   PUT /api/users/profile
// @desc    Update current user profile
// @access  Private
router.put('/profile', isAuthenticatedJWT, validateProfileUpdate, handleValidationErrors, userController.updateProfile);

// @route   POST /api/users/profile/image
// @desc    Upload profile image
// @access  Private
router.post('/profile/image', isAuthenticatedJWT, upload.single('profileImage'), userController.uploadProfileImage);

// @route   DELETE /api/users/profile/image
// @desc    Delete profile image
// @access  Private
router.delete('/profile/image', isAuthenticatedJWT, userController.deleteProfileImage);

// @route   PUT /api/users/change-password
// @desc    Change password
// @access  Private
router.put('/change-password', isAuthenticatedJWT, validatePasswordChange, handleValidationErrors, userController.changePassword);

// Activity logs
// @route   GET /api/users/activity
// @desc    Get user activity logs
// @access  Private
router.get('/activity', isAuthenticatedJWT, userController.getActivityLogs);

// 2FA routes
// @route   GET /api/users/2fa/status
// @desc    Get 2FA status
// @access  Private
router.get('/2fa/status', isAuthenticatedJWT, twoFactorController.get2FAStatus);

// @route   POST /api/users/2fa/generate
// @desc    Generate 2FA secret and QR code
// @access  Private
router.post('/2fa/generate', isAuthenticatedJWT, twoFactorController.generate2FASecret);

// @route   POST /api/users/2fa/enable
// @desc    Enable 2FA
// @access  Private
router.post('/2fa/enable', isAuthenticatedJWT, validate2FA, handleValidationErrors, twoFactorController.enable2FA);

// @route   POST /api/users/2fa/disable
// @desc    Disable 2FA
// @access  Private
router.post('/2fa/disable', isAuthenticatedJWT, twoFactorController.disable2FA);

// Admin routes
// @route   GET /api/users
// @desc    Get all users (with filtering and pagination)
// @access  Private (Admin/Moderator)
router.get('/', isAuthenticatedJWT, isModerator, userController.getAllUsers);

// @route   GET /api/users/stats
// @desc    Get dashboard statistics
// @access  Private (Admin)
router.get('/stats', isAuthenticatedJWT, isAdmin, userController.getDashboardStats);

// @route   GET /api/users/:id
// @desc    Get user by ID
// @access  Private (Admin/Moderator)
router.get('/:id', isAuthenticatedJWT, isModerator, userController.getUserById);

// @route   PUT /api/users/:id
// @desc    Update user (admin only)
// @access  Private (Admin)
router.put('/:id', isAuthenticatedJWT, isAdmin, validateUserManagement, handleValidationErrors, userController.updateUser);

// @route   DELETE /api/users/:id
// @desc    Delete user
// @access  Private (Admin)
router.delete('/:id', isAuthenticatedJWT, isAdmin, userController.deleteUser);

module.exports = router;