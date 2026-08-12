const prisma = require('../config/database');

// Get Admin Dashboard Data
const getDashboard = async (req, res) => {
  try {
    // Get platform statistics
    const totalStudents = await prisma.student.count();
    const totalTeachers = await prisma.teacher.count();
    const totalCourses = await prisma.course.count({ where: { isActive: true } });
    const totalTests = await prisma.test.count({ where: { isActive: true } });

    // Get recent users
    const recentStudents = await prisma.student.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: {
            name: true,
            email: true,
            avatar: true,
          },
        },
      },
    });

    const recentTeachers = await prisma.teacher.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: {
            name: true,
            email: true,
            avatar: true,
          },
        },
      },
    });

    // Get course statistics
    const coursesByCategory = await prisma.course.groupBy({
      by: ['category'],
      _count: {
        category: true,
      },
    });

    res.json({
      stats: {
        totalStudents,
        totalTeachers,
        totalCourses,
        totalTests,
      },
      recentStudents,
      recentTeachers,
      coursesByCategory,
    });
  } catch (error) {
    console.error('Admin dashboard error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Get All Users
const getAllUsers = async (req, res) => {
  try {
    const { role } = req.query;

    const where = role ? { role: role.toUpperCase() } : {};

    const users = await prisma.user.findMany({
      where,
      include: {
        student: true,
        teacher: true,
        admin: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    res.json(users);
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Update User Status
const updateUserStatus = async (req, res) => {
  try {
    const { userId } = req.params;
    const { status } = req.body;

    const user = await prisma.user.update({
      where: { id: userId },
      data: { status: status.toUpperCase() },
    });

    res.json(user);
  } catch (error) {
    console.error('Update user status error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Get All Courses
const getAllCourses = async (req, res) => {
  try {
    const courses = await prisma.course.findMany({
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
            enrollments: true,
            lessons: true,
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

// Create Announcement
const createAnnouncement = async (req, res) => {
  try {
    const { title, content, type, targetAudience } = req.body;
    const userId = req.user.userId;

    const announcement = await prisma.announcement.create({
      data: {
        title,
        content,
        type,
        targetAudience,
        createdBy: userId,
      },
    });

    res.status(201).json(announcement);
  } catch (error) {
    console.error('Create announcement error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = { getDashboard, getAllUsers, updateUserStatus, getAllCourses, createAnnouncement };
