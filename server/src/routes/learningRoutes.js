const express = require('express');
const router = express.Router();
const { auth, authorize } = require('../middleware/auth');
const {
  getGrammarTopics,
  submitGrammarExercise,
  getVocabulary,
  markVocabularyMastered,
  getReadingPassages,
  submitReadingAnswers,
  getListeningMaterials,
  submitListeningAnswers,
  getSpeakingTopics,
  submitSpeakingRecording,
  getWritingTopics,
  submitWriting,
  updateWritingSubmission,
} = require('../controllers/learningController');

// All routes require authentication and student role
router.use(auth, authorize('STUDENT'));

// Grammar Lab
router.get('/grammar/topics', getGrammarTopics);
router.post('/grammar/exercises/:exerciseId/submit', submitGrammarExercise);

// Vocabulary Lab
router.get('/vocabulary', getVocabulary);
router.post('/vocabulary/:vocabularyId/master', markVocabularyMastered);

// Reading Lab
router.get('/reading/passages', getReadingPassages);
router.post('/reading/passages/:passageId/submit', submitReadingAnswers);

// Listening Lab
router.get('/listening/materials', getListeningMaterials);
router.post('/listening/materials/:materialId/submit', submitListeningAnswers);

// Speaking Lab
router.get('/speaking/topics', getSpeakingTopics);
router.post('/speaking/topics/:topicId/submit', submitSpeakingRecording);

// Writing Lab
router.get('/writing/topics', getWritingTopics);
router.post('/writing/topics/:topicId/submit', submitWriting);
router.patch('/writing/submissions/:submissionId', updateWritingSubmission);

module.exports = router;
