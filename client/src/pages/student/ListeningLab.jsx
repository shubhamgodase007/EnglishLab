import { mockListeningExercises } from '../../data/mockData';
import { Headphones, Play, Pause, Volume2, Clock, FileText } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

const ListeningLab = () => {
  const [currentPlaying, setCurrentPlaying] = useState(null);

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

  const getTypeColor = (type) => {
    switch (type) {
      case 'Conversation':
        return 'bg-blue-100 text-blue-700';
      case 'News':
        return 'bg-purple-100 text-purple-700';
      case 'Lecture':
        return 'bg-orange-100 text-orange-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const togglePlay = (id) => {
    setCurrentPlaying(currentPlaying === id ? null : id);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-orange-600 to-orange-700 rounded-2xl p-8 text-white"
      >
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
            <Headphones className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Listening Lab</h1>
            <p className="text-orange-100">Improve your listening skills with audio exercises</p>
          </div>
        </div>
        <div className="flex items-center gap-6 mt-6">
          <div className="flex items-center gap-2">
            <Volume2 className="w-5 h-5" />
            <span className="text-sm">Total: {mockListeningExercises.length} exercises</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5" />
            <span className="text-sm">Various audio types</span>
          </div>
        </div>
      </motion.div>

      {/* Audio Player Section */}
      {currentPlaying && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card bg-gradient-to-r from-orange-50 to-orange-100 border-orange-200"
        >
          <div className="flex items-center gap-4">
            <button className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center text-white hover:bg-orange-700 transition-colors">
              <Pause className="w-6 h-6" />
            </button>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Now Playing</span>
                <span className="text-sm text-gray-600">0:00 / 3:45</span>
              </div>
              <div className="w-full bg-orange-200 rounded-full h-2">
                <div className="bg-orange-600 h-2 rounded-full w-1/3"></div>
              </div>
            </div>
            <button className="p-2 text-gray-600 hover:text-orange-600 transition-colors">
              <Volume2 className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      )}

      {/* Exercises Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {mockListeningExercises.map((exercise, index) => (
          <motion.div
            key={exercise.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + index * 0.05 }}
            className="card hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex gap-2">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${getLevelColor(
                    exercise.level
                  )}`}
                >
                  {exercise.level}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${getTypeColor(
                    exercise.type
                  )}`}
                >
                  {exercise.type}
                </span>
              </div>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-2">{exercise.title}</h3>

            <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{exercise.duration}</span>
              </div>
              <div className="flex items-center gap-1">
                <FileText className="w-4 h-4" />
                <span>{exercise.transcript}</span>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => togglePlay(exercise.id)}
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                    currentPlaying === exercise.id
                      ? 'bg-orange-600 text-white'
                      : 'bg-orange-100 text-orange-600 hover:bg-orange-200'
                  }`}
                >
                  {currentPlaying === exercise.id ? (
                    <Pause className="w-6 h-6" />
                  ) : (
                    <Play className="w-6 h-6" />
                  )}
                </button>
                <div className="flex-1">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-orange-600 h-2 rounded-full w-0"></div>
                  </div>
                </div>
              </div>
            </div>

            <button className="w-full flex items-center justify-center gap-2 bg-primary-600 text-white py-3 rounded-lg hover:bg-primary-700 transition-colors">
              <FileText className="w-4 h-4" />
              <span>Start Exercise</span>
            </button>
          </motion.div>
        ))}
      </motion.div>

      {/* Listening Tools */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card"
      >
        <h2 className="text-xl font-bold text-gray-900 mb-6">Listening Tools</h2>
        <div className="grid md:grid-cols-4 gap-4">
          <button className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <Headphones className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Dictation</h3>
            <p className="text-sm text-gray-600">Listen and write</p>
          </button>
          <button className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <Volume2 className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Comprehension</h3>
            <p className="text-sm text-gray-600">Answer questions</p>
          </button>
          <button className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <Clock className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Note Taking</h3>
            <p className="text-sm text-gray-600">Practice taking notes</p>
          </button>
          <button className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
              <FileText className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Transcription</h3>
            <p className="text-sm text-gray-600">Full transcript practice</p>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default ListeningLab;
