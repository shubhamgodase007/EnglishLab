const prisma = require('../config/database');

// Grammar Lab
const getGrammarTopics = async (req, res) => {
  try {
    const { difficulty, category } = req.query;

    const where = {};
    if (difficulty) where.difficulty = difficulty;
    if (category) where.category = category;

    const topics = await prisma.grammarTopic.findMany({
      where,
      include: {
        grammarExercises: true,
      },
      orderBy: {
        order: 'asc',
      },
    });

    res.json(topics);
  } catch (error) {
    console.error('Get grammar topics error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

const submitGrammarExercise = async (req, res) => {
  try {
    const { exerciseId, answers } = req.body;
    const userId = req.user.userId;

    const exercise = await prisma.grammarExercise.findUnique({
      where: { id: exerciseId },
      include: { topic: true },
    });

    if (!exercise) {
      return res.status(404).json({ error: 'Exercise not found' });
    }

    // Calculate score
    let correct = 0;
    const total = answers.length;

    answers.forEach((answer, index) => {
      if (answer === exercise.correctAnswer) {
        correct++;
      }
    });

    const score = (correct / total) * 100;

    // Store progress (simplified for now)
    res.json({
      score,
      correct,
      total,
      topic: exercise.topic.title,
    });
  } catch (error) {
    console.error('Submit grammar exercise error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Vocabulary Lab
const getVocabulary = async (req, res) => {
  try {
    const { difficulty, category } = req.query;

    const where = {};
    if (difficulty) where.difficulty = difficulty;
    if (category) where.category = category;

    const vocabulary = await prisma.vocabulary.findMany({
      where,
      orderBy: {
        word: 'asc',
      },
    });

    res.json(vocabulary);
  } catch (error) {
    console.error('Get vocabulary error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

const markVocabularyMastered = async (req, res) => {
  try {
    const { vocabularyId } = req.params;
    const userId = req.user.userId;

    const progress = await prisma.vocabularyProgress.upsert({
      where: {
        userId_vocabularyId: {
          userId,
          vocabularyId,
        },
      },
      update: {
        mastered: true,
        lastReviewed: new Date(),
        reviewCount: { increment: 1 },
      },
      create: {
        userId,
        vocabularyId,
        mastered: true,
        lastReviewed: new Date(),
        reviewCount: 1,
      },
    });

    res.json(progress);
  } catch (error) {
    console.error('Mark vocabulary mastered error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Reading Lab
const getReadingPassages = async (req, res) => {
  try {
    const { difficulty, category } = req.query;

    const where = {};
    if (difficulty) where.difficulty = difficulty;
    if (category) where.category = category;

    const passages = await prisma.readingPassage.findMany({
      where,
      include: {
        readingQuestions: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    res.json(passages);
  } catch (error) {
    console.error('Get reading passages error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

const submitReadingAnswers = async (req, res) => {
  try {
    const { passageId, answers } = req.body;
    const userId = req.user.userId;

    const passage = await prisma.readingPassage.findUnique({
      where: { id: passageId },
      include: { readingQuestions: true },
    });

    if (!passage) {
      return res.status(404).json({ error: 'Passage not found' });
    }

    // Calculate score
    let correct = 0;
    const total = passage.readingQuestions.length;

    passage.readingQuestions.forEach((question, index) => {
      if (answers[index] === question.correctAnswer) {
        correct++;
      }
    });

    const score = (correct / total) * 100;

    res.json({
      score,
      correct,
      total,
      passage: passage.title,
    });
  } catch (error) {
    console.error('Submit reading answers error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Listening Lab
const getListeningMaterials = async (req, res) => {
  try {
    const { difficulty, category } = req.query;

    const where = {};
    if (difficulty) where.difficulty = difficulty;
    if (category) where.category = category;

    const materials = await prisma.listeningMaterial.findMany({
      where,
      include: {
        listeningQuestions: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    res.json(materials);
  } catch (error) {
    console.error('Get listening materials error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

const submitListeningAnswers = async (req, res) => {
  try {
    const { materialId, answers } = req.body;
    const userId = req.user.userId;

    const material = await prisma.listeningMaterial.findUnique({
      where: { id: materialId },
      include: { listeningQuestions: true },
    });

    if (!material) {
      return res.status(404).json({ error: 'Material not found' });
    }

    // Calculate score
    let correct = 0;
    const total = material.listeningQuestions.length;

    material.listeningQuestions.forEach((question, index) => {
      if (answers[index] === question.correctAnswer) {
        correct++;
      }
    });

    const score = (correct / total) * 100;

    res.json({
      score,
      correct,
      total,
      material: material.title,
    });
  } catch (error) {
    console.error('Submit listening answers error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Speaking Lab
const getSpeakingTopics = async (req, res) => {
  try {
    const { difficulty, category } = req.query;

    const where = {};
    if (difficulty) where.difficulty = difficulty;
    if (category) where.category = category;

    const topics = await prisma.speakingTopic.findMany({
      where,
      orderBy: {
        createdAt: 'desc',
      },
    });

    res.json(topics);
  } catch (error) {
    console.error('Get speaking topics error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

const submitSpeakingRecording = async (req, res) => {
  try {
    const { topicId, audioUrl, duration } = req.body;
    const userId = req.user.userId;

    const submission = await prisma.speakingSubmission.create({
      data: {
        studentId: userId,
        topicId,
        audioUrl,
        duration,
        status: 'Pending',
      },
    });

    res.status(201).json(submission);
  } catch (error) {
    console.error('Submit speaking recording error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Writing Lab
const getWritingTopics = async (req, res) => {
  try {
    const { difficulty, category } = req.query;

    const where = {};
    if (difficulty) where.difficulty = difficulty;
    if (category) where.category = category;

    const topics = await prisma.writingTopic.findMany({
      where,
      orderBy: {
        createdAt: 'desc',
      },
    });

    res.json(topics);
  } catch (error) {
    console.error('Get writing topics error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

const submitWriting = async (req, res) => {
  try {
    const { topicId, content } = req.body;
    const userId = req.user.userId;

    const wordCount = content.split(/\s+/).length;

    const submission = await prisma.writingSubmission.create({
      data: {
        studentId: userId,
        topicId,
        content,
        wordCount,
        status: 'Submitted',
        submittedAt: new Date(),
      },
    });

    res.status(201).json(submission);
  } catch (error) {
    console.error('Submit writing error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

const updateWritingSubmission = async (req, res) => {
  try {
    const { submissionId } = req.params;
    const { content } = req.body;

    const wordCount = content.split(/\s+/).length;

    const submission = await prisma.writingSubmission.update({
      where: { id: submissionId },
      data: {
        content,
        wordCount,
        updatedAt: new Date(),
      },
    });

    res.json(submission);
  } catch (error) {
    console.error('Update writing submission error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = {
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
};
