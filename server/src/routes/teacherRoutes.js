const express = require('express');
const router = express.Router();
const { auth, authorize } = require('../middleware/auth');
const { getDashboard, createCourse, getStudents, createLesson } = require('../controllers/teacherController');

// All routes require authentication and teacher role
router.use(auth, authorize('TEACHER'));

router.get('/dashboard', getDashboard);
router.post('/courses', createCourse);
router.get('/students', getStudents);
router.post('/lessons', createLesson);

module.exports = router;
