const prisma = require('../config/database');

// Get Available Tests
const getAvailableTests = async (req, res) => {
  try {
    const { type, difficulty } = req.query;

    const where = {
      isActive: true,
    };
    if (type) where.type = type;
    if (difficulty) where.difficulty = difficulty;

    const tests = await prisma.test.findMany({
      where,
      include: {
        teacher: {
          include: {
            user: {
              select: {
                name: true,
              },
            },
          },
        },
        course: true,
        _count: {
          select: {
            testQuestions: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    res.json(tests);
  } catch (error) {
    console.error('Get available tests error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Get Test Details
const getTestDetails = async (req, res) => {
  try {
    const { testId } = req.params;

    const test = await prisma.test.findUnique({
      where: { id: testId },
      include: {
        testQuestions: {
          orderBy: {
            order: 'asc',
          },
        },
      },
    });

    if (!test) {
      return res.status(404).json({ error: 'Test not found' });
    }

    // Don't send correct answers
    const questionsWithoutAnswers = test.testQuestions.map(q => ({
      id: q.id,
      type: q.type,
      question: q.question,
      options: q.options,
      points: q.points,
      order: q.order,
    }));

    res.json({
      ...test,
      testQuestions: questionsWithoutAnswers,
    });
  } catch (error) {
    console.error('Get test details error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Submit Test
const submitTest = async (req, res) => {
  try {
    const { testId, answers, timeTaken } = req.body;
    const userId = req.user.userId;

    const test = await prisma.test.findUnique({
      where: { id: testId },
      include: {
        testQuestions: true,
      },
    });

    if (!test) {
      return res.status(404).json({ error: 'Test not found' });
    }

    // Calculate score
    let correctPoints = 0;
    const totalPoints = test.totalPoints;

    test.testQuestions.forEach((question, index) => {
      if (answers[index] === question.correctAnswer) {
        correctPoints += question.points;
      }
    });

    const score = correctPoints;
    const percentage = (score / totalPoints) * 100;
    const passed = percentage >= test.passingScore;

    // Save result
    const result = await prisma.testResult.create({
      data: {
        testId,
        studentId: userId,
        score,
        totalPoints,
        percentage,
        passed,
        answers: JSON.stringify(answers),
        timeTaken,
      },
    });

    res.json({
      result,
      score,
      totalPoints,
      percentage,
      passed,
    });
  } catch (error) {
    console.error('Submit test error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Get Test Results
const getTestResults = async (req, res) => {
  try {
    const userId = req.user.userId;

    const results = await prisma.testResult.findMany({
      where: { studentId: userId },
      include: {
        test: {
          include: {
            teacher: {
              include: {
                user: {
                  select: {
                    name: true,
                  },
                },
              },
            },
          },
        },
      },
      orderBy: {
        completedAt: 'desc',
      },
    });

    res.json(results);
  } catch (error) {
    console.error('Get test results error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Teacher: Create Test
const createTest = async (req, res) => {
  try {
    const { title, description, type, difficulty, duration, totalPoints, passingScore, courseId, questions } = req.body;
    const userId = req.user.userId;

    const teacher = await prisma.teacher.findUnique({ where: { userId } });
    if (!teacher) {
      return res.status(404).json({ error: 'Teacher profile not found' });
    }

    const test = await prisma.test.create({
      data: {
        title,
        description,
        type,
        difficulty,
        duration,
        totalPoints,
        passingScore,
        courseId,
        teacherId: teacher.id,
      },
    });

    // Add questions
    if (questions && questions.length > 0) {
      await prisma.testQuestion.createMany({
        data: questions.map((q, index) => ({
          testId: test.id,
          type: q.type,
          question: q.question,
          options: q.options,
          correctAnswer: q.correctAnswer,
          points: q.points || 1,
          order: index + 1,
        })),
      });
    }

    res.status(201).json(test);
  } catch (error) {
    console.error('Create test error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = {
  getAvailableTests,
  getTestDetails,
  submitTest,
  getTestResults,
  createTest,
};
