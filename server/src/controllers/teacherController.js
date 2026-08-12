const prisma = require('../config/database');

// Get Teacher Dashboard Data
const getDashboard = async (req, res) => {
  try {
    const userId = req.user.userId;

    if (!prisma) {
      // Mock dashboard data when database is not available
      return res.json({
        teacher: {
          name: 'Alex Smith',
          email: 'alex@example.com',
          avatar: null,
          qualification: 'M.A. English',
          experience: '5 years',
        },
        stats: {
          totalStudents: 120,
          totalCourses: 3,
          totalLessons: 25,
          pendingSubmissions: 8,
        },
        courses: mockCourses.map(course => ({
          ...course,
          _count: { enrollments: Math.floor(Math.random() * 50) + 20, lessons: Math.floor(Math.random() * 20) + 10 },
        })),
        recentLessons: [],
      });
    }

    // Get teacher profile
    const teacher = await prisma.teacher.findUnique({
      where: { userId },
      include: {
        user: {
          select: {
            name: true,
            email: true,
            avatar: true,
          },
        },
        courses: {
          include: {
            _count: {
              select: {
                enrollments: true,
                lessons: true,
              },
            },
          },
        },
        lessons: {
          take: 5,
          orderBy: {
            createdAt: 'desc',
          },
        },
      },
    });

    if (!teacher) {
      return res.status(404).json({ error: 'Teacher profile not found' });
    }

    // Get statistics
    const totalStudents = teacher.courses.reduce((acc, course) => acc + course._count.enrollments, 0);
    const totalCourses = teacher.courses.length;
    const totalLessons = teacher.lessons.length;

    // Get pending submissions
    const pendingWriting = await prisma.writingSubmission.count({
      where: {
        teacherId: teacher.id,
        status: 'Submitted',
      },
    });

    const pendingSpeaking = await prisma.speakingSubmission.count({
      where: {
        teacherId: teacher.id,
        status: 'Pending',
      },
    });

    res.json({
      teacher: {
        name: teacher.user.name,
        email: teacher.user.email,
        avatar: teacher.user.avatar,
        qualification: teacher.qualification,
        experience: teacher.experience,
      },
      stats: {
        totalStudents,
        totalCourses,
        totalLessons,
        pendingSubmissions: pendingWriting + pendingSpeaking,
      },
      courses: teacher.courses,
      recentLessons: teacher.lessons,
    });
  } catch (error) {
    console.error('Teacher dashboard error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Create Course
const createCourse = async (req, res) => {
  try {
    const { title, description, level, category, price, duration } = req.body;
    const userId = req.user.userId;

    const teacher = await prisma.teacher.findUnique({ where: { userId } });
    if (!teacher) {
      return res.status(404).json({ error: 'Teacher profile not found' });
    }

    const course = await prisma.course.create({
      data: {
        title,
        description,
        level,
        category,
        price: price || 0,
        duration: duration || 4,
        teacherId: teacher.id,
      },
    });

    res.status(201).json(course);
  } catch (error) {
    console.error('Create course error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Get All Students
const getStudents = async (req, res) => {
  try {
    const students = await prisma.student.findMany({
      include: {
        user: {
          select: {
            name: true,
            email: true,
            avatar: true,
          },
        },
        enrollments: {
          include: {
            course: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    res.json(students);
  } catch (error) {
    console.error('Get students error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Create Lesson
const createLesson = async (req, res) => {
  try {
    const { title, description, content, courseId, type, difficulty, videoUrl, audioUrl } = req.body;
    const userId = req.user.userId;

    const teacher = await prisma.teacher.findUnique({ where: { userId } });
    if (!teacher) {
      return res.status(404).json({ error: 'Teacher profile not found' });
    }

    // Get order
    const lastLesson = await prisma.lesson.findFirst({
      where: { courseId },
      orderBy: { order: 'desc' },
    });

    const lesson = await prisma.lesson.create({
      data: {
        title,
        description,
        content,
        courseId,
        teacherId: teacher.id,
        type,
        difficulty,
        videoUrl,
        audioUrl,
        order: lastLesson ? lastLesson.order + 1 : 1,
      },
    });

    res.status(201).json(lesson);
  } catch (error) {
    console.error('Create lesson error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = { getDashboard, createCourse, getStudents, createLesson };
