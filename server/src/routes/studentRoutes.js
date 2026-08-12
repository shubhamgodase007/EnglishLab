const express = require('express');
const router = express.Router();
const { auth, authorize } = require('../middleware/auth');
const { getDashboard, getCourses, enrollCourse } = require('../controllers/studentController');

// All routes require authentication and student role
router.use(auth, authorize('STUDENT'));

router.get('/dashboard', getDashboard);
router.get('/courses', getCourses);
router.post('/courses/:courseId/enroll', enrollCourse);

module.exports = router;
