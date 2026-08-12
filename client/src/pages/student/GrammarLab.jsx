import { mockGrammarTopics } from '../../data/mockData';
import { BookOpen, Clock, Play, ChevronRight, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const GrammarLab = () => {
  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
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
        className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white"
      >
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
            <BookOpen className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Grammar Lab</h1>
            <p className="text-blue-100">Master English grammar with interactive lessons</p>
          </div>
        </div>
        <div className="flex items-center gap-6 mt-6">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5" />
            <span className="text-sm">Total: 37 lessons</span>
          </div>
          <div className="flex items-center gap-2">
            <Star className="w-5 h-5" />
            <span className="text-sm">Beginner to Advanced</span>
          </div>
        </div>
      </motion.div>

      {/* Topics Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {mockGrammarTopics.map((topic, index) => (
          <motion.div
            key={topic.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + index * 0.05 }}
            className="card hover:shadow-lg transition-shadow cursor-pointer group"
          >
            <div className="flex items-start justify-between mb-4">
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(
                  topic.difficulty
                )}`}
              >
                {topic.difficulty}
              </span>
              <div className="flex items-center gap-1 text-sm text-gray-600">
                <Clock className="w-4 h-4" />
                <span>{topic.lessons} lessons</span>
              </div>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
              {topic.title}
            </h3>
            <p className="text-gray-600 text-sm mb-4">{topic.description}</p>

            <div className="mb-4">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-gray-600">Progress</span>
                <span className="font-medium text-gray-900">
                  {topic.completed}/{topic.lessons}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-primary-600 h-2 rounded-full transition-all"
                  style={{ width: `${(topic.completed / topic.lessons) * 100}%` }}
                ></div>
              </div>
            </div>

            <button className="w-full flex items-center justify-center gap-2 bg-primary-600 text-white py-3 rounded-lg hover:bg-primary-700 transition-colors group-hover:bg-primary-700">
              <Play className="w-4 h-4" />
              <span>
                {topic.completed > 0 ? 'Continue Learning' : 'Start Learning'}
              </span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </motion.div>

      {/* Practice Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card"
      >
        <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Practice</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <button className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <BookOpen className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Grammar Quiz</h3>
            <p className="text-sm text-gray-600">Test your knowledge with random questions</p>
          </button>
          <button className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <Star className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Error Correction</h3>
            <p className="text-sm text-gray-600">Find and fix grammar mistakes</p>
          </button>
          <button className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <Play className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Fill in the Blanks</h3>
            <p className="text-sm text-gray-600">Complete sentences with correct grammar</p>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default GrammarLab;
