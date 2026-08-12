const express = require('express');
const router = express.Router();
const { auth, authorize } = require('../middleware/auth');
const {
  getAvailableTests,
  getTestDetails,
  submitTest,
  getTestResults,
  createTest,
} = require('../controllers/testController');

// Student routes
router.get('/available', auth, authorize('STUDENT'), getAvailableTests);
router.get('/:testId', auth, authorize('STUDENT'), getTestDetails);
router.post('/:testId/submit', auth, authorize('STUDENT'), submitTest);
router.get('/results/my', auth, authorize('STUDENT'), getTestResults);

// Teacher routes
router.post('/', auth, authorize('TEACHER'), createTest);

module.exports = router;
