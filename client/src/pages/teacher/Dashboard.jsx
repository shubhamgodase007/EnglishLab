import { useAuth } from '../../context/AuthContext';
import { mockClasses, mockTeacherStudents } from '../../data/mockData';
import { 
  Users, 
  GraduationCap, 
  BookOpen, 
  TrendingUp,
  Calendar,
  Award,
  Plus,
  ArrowRight
} from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-green-600 to-green-700 rounded-2xl p-8 text-white"
      >
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              Welcome back, {user?.name?.split(' ')[0]}! 👋
            </h1>
            <p className="text-green-100 text-lg">
              Manage your classes and track student progress
            </p>
          </div>
          <div className="hidden md:block">
            <img
              src={user?.avatar}
              alt={user?.name}
              className="w-20 h-20 rounded-full border-4 border-white/30"
            />
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          <div className="bg-white/10 backdrop-blur rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <GraduationCap className="w-5 h-5" />
              <span className="text-sm text-green-100">Total Classes</span>
            </div>
            <p className="text-2xl font-bold">{mockClasses.length}</p>
            <p className="text-xs text-green-200">Active classes</p>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-5 h-5" />
              <span className="text-sm text-green-100">Total Students</span>
            </div>
            <p className="text-2xl font-bold">
              {mockClasses.reduce((acc, cls) => acc + cls.students, 0)}
            </p>
            <p className="text-xs text-green-200">Enrolled students</p>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <BookOpen className="w-5 h-5" />
              <span className="text-sm text-green-100">Courses</span>
            </div>
            <p className="text-2xl font-bold">8</p>
            <p className="text-xs text-green-200">Active courses</p>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5" />
              <span className="text-sm text-green-100">Avg Progress</span>
            </div>
            <p className="text-2xl font-bold">72%</p>
            <p className="text-xs text-green-200">Class average</p>
          </div>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Classes Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">My Classes</h2>
            <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
              View All
            </button>
          </div>
          <div className="space-y-4">
            {mockClasses.map((cls) => (
              <div
                key={cls.id}
                className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-green-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 truncate">{cls.name}</h3>
                  <p className="text-sm text-gray-600">{cls.schedule}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{cls.students} students</p>
                  <p className="text-xs text-gray-600">{cls.progress}% progress</p>
                </div>
                <button className="p-2 text-gray-400 hover:text-primary-600">
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent Students */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Recent Students</h2>
            <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
              View All
            </button>
          </div>
          <div className="space-y-4">
            {mockTeacherStudents.map((student) => (
              <div
                key={student.id}
                className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                  <span className="text-primary-600 font-semibold">
                    {student.name.charAt(0)}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 truncate">{student.name}</h3>
                  <p className="text-sm text-gray-600">{student.lastActive}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{student.progress}%</p>
                  <p className="text-xs text-gray-600">{student.enrolledCourses} courses</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card"
      >
        <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid md:grid-cols-4 gap-4">
          <button className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left group">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary-200 transition-colors">
              <Plus className="w-6 h-6 text-primary-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Create Course</h3>
            <p className="text-sm text-gray-600">Start a new course</p>
          </button>
          <button className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left group">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-200 transition-colors">
              <Calendar className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Add Assignment</h3>
            <p className="text-sm text-gray-600">Create new assignment</p>
          </button>
          <button className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left group">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-purple-200 transition-colors">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Manage Students</h3>
            <p className="text-sm text-gray-600">View student list</p>
          </button>
          <button className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left group">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-orange-200 transition-colors">
              <Award className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">View Reports</h3>
            <p className="text-sm text-gray-600">Progress reports</p>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
