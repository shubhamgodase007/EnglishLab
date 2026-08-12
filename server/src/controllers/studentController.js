const prisma = require('../config/database');

// Mock data for when database is not available
const mockCourses = [
  {
    id: 'course_1',
    title: 'IELTS Preparation',
    description: 'Comprehensive IELTS preparation course',
    level: 'Intermediate',
    category: 'IELTS',
    teacher: { user: { name: 'Dr. Emily Watson' } },
    _count: { lessons: 20, enrollments: 150 },
  },
  {
    id: 'course_2',
    title: 'Spoken English',
    description: 'Improve your spoken English skills',
    level: 'Beginner',
    category: 'Speaking',
    teacher: { user: { name: 'Prof. Sarah Jenkins' } },
    _count: { lessons: 15, enrollments: 200 },
  },
];

// Get Student Dashboard Data
const getDashboard = async (req, res) => {
  try {
    const userId = req.user.userId;

    if (!prisma) {
      // Mock dashboard data when database is not available
      return res.json({
        student: {
          name: 'John Doe',
          email: 'john@example.com',
          avatar: null,
          level: 'Intermediate',
          joinDate: new Date(),
        },
        stats: {
          totalCourses: 2,
          completedLessons: 15,
          averageProgress: 65,
        },
        enrollments: mockCourses.map(course => ({
          ...course,
          progress: Math.floor(Math.random() * 100),
          status: 'Active',
        })),
        recentProgress: [],
        upcomingTests: [],
      });
    }

    // Get student profile
    const student = await prisma.student.findUnique({
      where: { userId },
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
        progress: {
          include: {
            lesson: true,
          },
          take: 10,
        },
      },
    });

    if (!student) {
      return res.status(404).json({ error: 'Student profile not found' });
    }

    // Get statistics
    const totalCourses = student.enrollments.length;
    const completedLessons = student.progress.filter(p => p.completed).length;
    const averageProgress = student.enrollments.reduce((acc, en) => acc + en.progress, 0) / (totalCourses || 1);

    // Get upcoming assignments
    const upcomingTests = await prisma.test.findMany({
      where: {
        isActive: true,
        startDate: {
          gte: new Date(),
        },
      },
      take: 5,
      orderBy: {
        startDate: 'asc',
      },
    });

    res.json({
      student: {
        name: student.user.name,
        email: student.user.email,
        avatar: student.user.avatar,
        level: student.level,
        joinDate: student.joinDate,
      },
      stats: {
        totalCourses,
        completedLessons,
        averageProgress: Math.round(averageProgress),
      },
      enrollments: student.enrollments,
      recentProgress: student.progress,
      upcomingTests,
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Get All Courses
const getCourses = async (req, res) => {
  try {
    if (!prisma) {
      // Mock courses when database is not available
      return res.json(mockCourses);
    }

    const courses = await prisma.course.findMany({
      where: { isActive: true },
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
        _count: {
          select: {
            lessons: true,
            enrollments: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    res.json(courses);
  } catch (error) {
    console.error('Get courses error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Enroll in Course
const enrollCourse = async (req, res) => {
  try {
    const { courseId } = req.params;
    const userId = req.user.userId;

    if (!prisma) {
      // Mock enrollment when database is not available
      const course = mockCourses.find(c => c.id === courseId);
      if (!course) {
        return res.status(404).json({ error: 'Course not found' });
      }

      return res.status(201).json({
        id: `enroll_${Date.now()}`,
        courseId,
        studentId: userId,
        progress: 0,
        status: 'Active',
        enrolledAt: new Date(),
        course,
      });
    }

    const student = await prisma.student.findUnique({ where: { userId } });
    if (!student) {
      return res.status(404).json({ error: 'Student profile not found' });
    }

    // Check if already enrolled
    const existingEnrollment = await prisma.enrollment.findUnique({
      where: {
        courseId_studentId: {
          courseId,
          studentId: student.id,
        },
      },
    });

    if (existingEnrollment) {
      return res.status(400).json({ error: 'Already enrolled in this course' });
    }

    const enrollment = await prisma.enrollment.create({
      data: {
        courseId,
        studentId: student.id,
      },
      include: {
        course: true,
      },
    });

    res.status(201).json(enrollment);
  } catch (error) {
    console.error('Enroll error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = { getDashboard, getCourses, enrollCourse };
