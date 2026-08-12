import { mockSpeakingTopics } from '../../data/mockData';
import { Mic, Play, Stop, Clock, MessageSquare, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

const SpeakingLab = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState(null);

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
      case 'Descriptive':
        return 'bg-blue-100 text-blue-700';
      case 'Narrative':
        return 'bg-purple-100 text-purple-700';
      case 'Opinion':
        return 'bg-orange-100 text-orange-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-pink-600 to-pink-700 rounded-2xl p-8 text-white"
      >
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
            <Mic className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Speaking Lab</h1>
            <p className="text-pink-100">Practice your speaking with AI-powered feedback</p>
          </div>
        </div>
        <div className="flex items-center gap-6 mt-6">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5" />
            <span className="text-sm">Total: {mockSpeakingTopics.length} topics</span>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5" />
            <span className="text-sm">AI-powered feedback</span>
          </div>
        </div>
      </motion.div>

      {/* Recording Interface */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card"
      >
        <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Practice</h2>
        <div className="flex flex-col items-center justify-center py-8">
          <div className="relative mb-6">
            <button
              onClick={toggleRecording}
              className={`w-24 h-24 rounded-full flex items-center justify-center transition-all ${
                isRecording
                  ? 'bg-red-500 text-white animate-pulse'
                  : 'bg-pink-100 text-pink-600 hover:bg-pink-200'
              }`}
            >
              {isRecording ? (
                <Stop className="w-10 h-10" />
              ) : (
                <Mic className="w-10 h-10" />
              )}
            </button>
            {isRecording && (
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full animate-ping"></div>
            )}
          </div>
          <p className="text-lg font-medium text-gray-900 mb-2">
            {isRecording ? 'Recording...' : 'Tap to start recording'}
          </p>
          <p className="text-sm text-gray-600">
            {isRecording ? 'Speak clearly into your microphone' : 'Practice any topic freely'}
          </p>
        </div>
      </motion.div>

      {/* Topics Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {mockSpeakingTopics.map((topic, index) => (
          <motion.div
            key={topic.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.05 }}
            className="card hover:shadow-lg transition-shadow cursor-pointer group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex gap-2">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${getLevelColor(
                    topic.level
                  )}`}
                >
                  {topic.level}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${getTypeColor(
                    topic.type
                  )}`}
                >
                  {topic.type}
                </span>
              </div>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-pink-600 transition-colors">
              {topic.title}
            </h3>

            <div className="flex items-center gap-2 mb-4 text-sm text-gray-600">
              <Clock className="w-4 h-4" />
              <span>{topic.timeLimit}</span>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <p className="text-sm text-gray-700">{topic.prompt}</p>
            </div>

            <button className="w-full flex items-center justify-center gap-2 bg-pink-600 text-white py-3 rounded-lg hover:bg-pink-700 transition-colors group-hover:bg-pink-700">
              <Mic className="w-4 h-4" />
              <span>Start Speaking</span>
            </button>
          </motion.div>
        ))}
      </motion.div>

      {/* Speaking Tools */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="card"
      >
        <h2 className="text-xl font-bold text-gray-900 mb-6">Speaking Tools</h2>
        <div className="grid md:grid-cols-4 gap-4">
          <button className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <Mic className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Pronunciation</h3>
            <p className="text-sm text-gray-600">Practice sounds</p>
          </button>
          <button className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <MessageSquare className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Conversation</h3>
            <p className="text-sm text-gray-600">AI dialogue practice</p>
          </button>
          <button className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">IELTS Speaking</h3>
            <p className="text-sm text-gray-600">Exam preparation</p>
          </button>
          <button className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
              <Play className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Recordings</h3>
            <p className="text-sm text-gray-600">View your history</p>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default SpeakingLab;
