import { useAuth } from '../../context/AuthContext';
import { mockPlatformStats } from '../../data/mockData';
import { 
  Users, 
  BookOpen, 
  TrendingUp,
  Activity,
  DollarSign,
  AlertCircle,
  ArrowUp,
  ArrowDown
} from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = () => {
  const { user } = useAuth();

  const statCards = [
    {
      title: 'Total Users',
      value: mockPlatformStats.totalUsers.toLocaleString(),
      change: '+12.5%',
      trend: 'up',
      icon: Users,
      color: 'bg-blue-500',
    },
    {
      title: 'Active Users',
      value: mockPlatformStats.activeUsers.toLocaleString(),
      change: '+8.2%',
      trend: 'up',
      icon: Activity,
      color: 'bg-green-500',
    },
    {
      title: 'Total Courses',
      value: mockPlatformStats.totalCourses,
      change: '+5.0%',
      trend: 'up',
      icon: BookOpen,
      color: 'bg-purple-500',
    },
    {
      title: 'Total Enrollments',
      value: mockPlatformStats.totalEnrollments.toLocaleString(),
      change: '+15.3%',
      trend: 'up',
      icon: TrendingUp,
      color: 'bg-orange-500',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-2xl p-8 text-white"
      >
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              Welcome back, {user?.name?.split(' ')[0]}! 👋
            </h1>
            <p className="text-purple-100 text-lg">
              Monitor platform performance and manage system settings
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
              <TrendingUp className="w-5 h-5" />
              <span className="text-sm text-purple-100">Completion Rate</span>
            </div>
            <p className="text-2xl font-bold">{mockPlatformStats.completionRate}%</p>
            <p className="text-xs text-purple-200">Overall average</p>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Activity className="w-5 h-5" />
              <span className="text-sm text-purple-100">Avg Session</span>
            </div>
            <p className="text-2xl font-bold">{mockPlatformStats.averageSessionTime}</p>
            <p className="text-xs text-purple-200">Per user</p>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="w-5 h-5" />
              <span className="text-sm text-purple-100">Issues</span>
            </div>
            <p className="text-2xl font-bold">3</p>
            <p className="text-xs text-purple-200">Need attention</p>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-5 h-5" />
              <span className="text-sm text-purple-100">New Today</span>
            </div>
            <p className="text-2xl font-bold">47</p>
            <p className="text-xs text-purple-200">User signups</p>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
              className="card hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className={`flex items-center gap-1 text-sm ${
                  stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stat.trend === 'up' ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />}
                  <span className="font-medium">{stat.change}</span>
                </div>
              </div>
              <h3 className="text-sm text-gray-600 mb-1">{stat.title}</h3>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </motion.div>
          );
        })}
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card"
        >
          <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Activity</h2>
          <div className="space-y-4">
            {[
              { action: 'New user registration', user: 'Alice Williams', time: '2 min ago', type: 'user' },
              { action: 'Course created', user: 'Sarah Johnson', time: '15 min ago', type: 'course' },
              { action: 'Assignment submitted', user: 'Bob Martinez', time: '1 hour ago', type: 'assignment' },
              { action: 'System update completed', user: 'System', time: '2 hours ago', type: 'system' },
              { action: 'New enrollment', user: 'Carol Chen', time: '3 hours ago', type: 'enrollment' },
            ].map((activity, index) => (
              <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  activity.type === 'user' ? 'bg-blue-100' :
                  activity.type === 'course' ? 'bg-green-100' :
                  activity.type === 'assignment' ? 'bg-purple-100' :
                  activity.type === 'system' ? 'bg-orange-100' : 'bg-gray-100'
                }`}>
                  <Users className={`w-5 h-5 ${
                    activity.type === 'user' ? 'text-blue-600' :
                    activity.type === 'course' ? 'text-green-600' :
                    activity.type === 'assignment' ? 'text-purple-600' :
                    activity.type === 'system' ? 'text-orange-600' : 'text-gray-600'
                  }`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900">{activity.action}</p>
                  <p className="text-sm text-gray-600">{activity.user}</p>
                </div>
                <span className="text-xs text-gray-500 whitespace-nowrap">{activity.time}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* System Health */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card"
        >
          <h2 className="text-xl font-bold text-gray-900 mb-6">System Health</h2>
          <div className="space-y-4">
            {[
              { name: 'Server Status', status: 'Operational', value: 99.9, color: 'green' },
              { name: 'Database', status: 'Operational', value: 99.5, color: 'green' },
              { name: 'API Response', status: 'Good', value: 95, color: 'green' },
              { name: 'Storage', status: 'Warning', value: 78, color: 'yellow' },
              { name: 'Bandwidth', status: 'Good', value: 45, color: 'green' },
            ].map((metric, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-900">{metric.name}</span>
                  <span className={`text-sm ${
                    metric.color === 'green' ? 'text-green-600' : 'text-yellow-600'
                  }`}>
                    {metric.status}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`${
                      metric.color === 'green' ? 'bg-green-500' : 'bg-yellow-500'
                    } h-2 rounded-full transition-all`}
                    style={{ width: `${metric.value}%` }}
                  ></div>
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
        transition={{ delay: 0.4 }}
        className="card"
      >
        <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid md:grid-cols-4 gap-4">
          <button className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left group">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-200 transition-colors">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Manage Users</h3>
            <p className="text-sm text-gray-600">View and edit users</p>
          </button>
          <button className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left group">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-200 transition-colors">
              <BookOpen className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Manage Courses</h3>
            <p className="text-sm text-gray-600">Course administration</p>
          </button>
          <button className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left group">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-purple-200 transition-colors">
              <Activity className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">View Reports</h3>
            <p className="text-sm text-gray-600">Analytics & insights</p>
          </button>
          <button className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left group">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-orange-200 transition-colors">
              <AlertCircle className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">System Settings</h3>
            <p className="text-sm text-gray-600">Configure platform</p>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
