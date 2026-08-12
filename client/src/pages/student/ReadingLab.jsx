import { mockReadingPassages } from '../../data/mockData';
import { FileText, Clock, BookOpen, Play, Bookmark } from 'lucide-react';
import { motion } from 'framer-motion';

const ReadingLab = () => {
  const getLevelColor = (level) => {
    switch (level) {
      case 'Beginner':
        return 'bg-green-100 text-green-700';
      case 'Intermediate':
        return 'bg-yellow-100 text-yellow-700';
      case 'Advanced':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-2xl p-8 text-white"
      >
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
            <FileText className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Reading Lab</h1>
            <p className="text-purple-100">Improve your reading comprehension with diverse passages</p>
          </div>
        </div>
        <div className="flex items-center gap-6 mt-6">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5" />
            <span className="text-sm">Total: {mockReadingPassages.length} passages</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5" />
            <span className="text-sm">Various difficulty levels</span>
          </div>
        </div>
      </motion.div>

      {/* Passages Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {mockReadingPassages.map((passage, index) => (
          <motion.div
            key={passage.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + index * 0.05 }}
            className="card hover:shadow-lg transition-shadow cursor-pointer group"
          >
            <div className="flex items-start justify-between mb-4">
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${getLevelColor(
                  passage.level
                )}`}
              >
                {passage.level}
              </span>
              <button className="p-2 text-gray-400 hover:text-primary-600 transition-colors">
                <Bookmark className="w-5 h-5" />
              </button>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
              {passage.title}
            </h3>
            <p className="text-gray-600 text-sm mb-4 line-clamp-2">{passage.preview}</p>

            <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
              <div className="flex items-center gap-1">
                <FileText className="w-4 h-4" />
                <span>{passage.words} words</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{passage.time}</span>
              </div>
            </div>

            <div className="mb-4">
              <span className="inline-block px-3 py-1 bg-gray-100 rounded-full text-xs text-gray-600">
                {passage.category}
              </span>
            </div>

            <button className="w-full flex items-center justify-center gap-2 bg-primary-600 text-white py-3 rounded-lg hover:bg-primary-700 transition-colors group-hover:bg-primary-700">
              <Play className="w-4 h-4" />
              <span>Start Reading</span>
            </button>
          </motion.div>
        ))}
      </motion.div>

      {/* Reading Tools */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card"
      >
        <h2 className="text-xl font-bold text-gray-900 mb-6">Reading Tools</h2>
        <div className="grid md:grid-cols-4 gap-4">
          <button className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Speed Reading</h3>
            <p className="text-sm text-gray-600">Practice reading faster</p>
          </button>
          <button className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <BookOpen className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Comprehension</h3>
            <p className="text-sm text-gray-600">Test understanding</p>
          </button>
          <button className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <Clock className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Timed Reading</h3>
            <p className="text-sm text-gray-600">Read against the clock</p>
          </button>
          <button className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
              <Bookmark className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Saved Passages</h3>
            <p className="text-sm text-gray-600">Your bookmarked texts</p>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default ReadingLab;
