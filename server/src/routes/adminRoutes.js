const express = require('express');
const router = express.Router();
const { auth, authorize } = require('../middleware/auth');
const { getDashboard, getAllUsers, updateUserStatus, getAllCourses, createAnnouncement } = require('../controllers/adminController');

// All routes require authentication and admin role
router.use(auth, authorize('ADMIN'));

router.get('/dashboard', getDashboard);
router.get('/users', getAllUsers);
router.patch('/users/:userId/status', updateUserStatus);
router.get('/courses', getAllCourses);
router.post('/announcements', createAnnouncement);

module.exports = router;
