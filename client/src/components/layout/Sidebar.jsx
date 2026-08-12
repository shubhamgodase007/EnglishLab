import { Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  BookOpen, 
  Hash, 
  FileText, 
  Headphones, 
  Mic, 
  PenTool,
  Users,
  GraduationCap,
  FolderOpen,
  Calendar,
  BarChart3,
  Settings,
  LogOut,
  LayoutDashboard
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Sidebar = ({ role }) => {
  const location = useLocation();
  const { user, logout } = useAuth();

  const studentLinks = [
    { path: '/student/dashboard', icon: Home, label: 'Dashboard' },
    { path: '/student/grammar', icon: BookOpen, label: 'Grammar Lab' },
    { path: '/student/vocabulary', icon: Hash, label: 'Vocabulary Lab' },
    { path: '/student/reading', icon: FileText, label: 'Reading Lab' },
    { path: '/student/listening', icon: Headphones, label: 'Listening Lab' },
    { path: '/student/speaking', icon: Mic, label: 'Speaking Lab' },
    { path: '/student/writing', icon: PenTool, label: 'Writing Lab' },
  ];

  const teacherLinks = [
    { path: '/teacher/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/teacher/classes', icon: GraduationCap, label: 'Classes' },
    { path: '/teacher/students', icon: Users, label: 'Students' },
    { path: '/teacher/create-course', icon: FolderOpen, label: 'Create Course' },
    { path: '/teacher/assignments', icon: Calendar, label: 'Assignments' },
  ];

  const adminLinks = [
    { path: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/admin/users', icon: Users, label: 'User Management' },
    { path: '/admin/courses', icon: FolderOpen, label: 'Course Management' },
    { path: '/admin/settings', icon: Settings, label: 'System Settings' },
  ];

  const links = role === 'student' ? studentLinks : role === 'teacher' ? teacherLinks : adminLinks;

  const handleLogout = () => {
    logout();
  };

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col h-screen sticky top-0">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
            <BookOpen className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">English Lab</h1>
            <p className="text-xs text-gray-500 capitalize">{role} Portal</p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname === link.path;
          
          return (
            <Link
              key={link.path}
              to={link.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-primary-50 text-primary-600 font-medium'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{link.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* User Info */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-3 mb-4">
          <img
            src={user?.avatar}
            alt={user?.name}
            className="w-10 h-10 rounded-full"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">{user?.name}</p>
            <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
