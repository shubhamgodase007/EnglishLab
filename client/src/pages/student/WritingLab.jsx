import { mockWritingPrompts } from '../../data/mockData';
import { PenTool, Play, Clock, FileText, Sparkles, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

const WritingLab = () => {
  const [selectedPrompt, setSelectedPrompt] = useState(null);
  const [userText, setUserText] = useState('');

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
      case 'Essay':
        return 'bg-blue-100 text-blue-700';
      case 'Email':
        return 'bg-purple-100 text-purple-700';
      case 'Report':
        return 'bg-orange-100 text-orange-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const handlePromptSelect = (prompt) => {
    setSelectedPrompt(prompt);
    setUserText('');
  };

  const handleAnalyze = () => {
    // Mock analysis - in real app, this would call an AI service
    alert('Writing analysis would be performed here with AI feedback');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-indigo-600 to-indigo-700 rounded-2xl p-8 text-white"
      >
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
            <PenTool className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Writing Lab</h1>
            <p className="text-indigo-100">Improve your writing with AI-powered feedback</p>
          </div>
        </div>
        <div className="flex items-center gap-6 mt-6">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            <span className="text-sm">Total: {mockWritingPrompts.length} prompts</span>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5" />
            <span className="text-sm">AI-powered feedback</span>
          </div>
        </div>
      </motion.div>

      {/* Writing Editor */}
      {selectedPrompt && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">{selectedPrompt.title}</h2>
            <button
              onClick={() => setSelectedPrompt(null)}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 mb-4">
            <div className="flex items-center gap-2 mb-2">
              <span
                className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(
                  selectedPrompt.type
                )}`}
              >
                {selectedPrompt.type}
              </span>
              <span
                className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(
                  selectedPrompt.level
                )}`}
              >
                {selectedPrompt.level}
              </span>
              <span className="text-sm text-gray-600">{selectedPrompt.wordCount}</span>
            </div>
            <p className="text-gray-700">{selectedPrompt.prompt}</p>
          </div>

          <div className="mb-4">
            <textarea
              value={userText}
              onChange={(e) => setUserText(e.target.value)}
              placeholder="Start writing here..."
              className="w-full h-64 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none resize-none"
            />
            <div className="flex items-center justify-between mt-2 text-sm text-gray-600">
              <span>{userText.split(/\s+/).filter(Boolean).length} words</span>
              <span>{userText.length} characters</span>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleAnalyze}
              className="flex-1 flex items-center justify-center gap-2 bg-primary-600 text-white py-3 rounded-lg hover:bg-primary-700 transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              <span>Analyze Writing</span>
            </button>
            <button className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Save Draft
            </button>
          </div>
        </motion.div>
      )}

      {/* Prompts Grid */}
      {!selectedPrompt && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {mockWritingPrompts.map((prompt, index) => (
            <motion.div
              key={prompt.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
              className="card hover:shadow-lg transition-shadow cursor-pointer group"
              onClick={() => handlePromptSelect(prompt)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex gap-2">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${getTypeColor(
                      prompt.type
                    )}`}
                  >
                    {prompt.type}
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${getLevelColor(
                      prompt.level
                    )}`}
                  >
                    {prompt.level}
                  </span>
                </div>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
                {prompt.title}
              </h3>

              <div className="flex items-center gap-2 mb-4 text-sm text-gray-600">
                <FileText className="w-4 h-4" />
                <span>{prompt.wordCount}</span>
              </div>

              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <p className="text-sm text-gray-700 line-clamp-3">{prompt.prompt}</p>
              </div>

              <button className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition-colors group-hover:bg-indigo-700">
                <PenTool className="w-4 h-4" />
                <span>Start Writing</span>
              </button>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Writing Tools */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card"
      >
        <h2 className="text-xl font-bold text-gray-900 mb-6">Writing Tools</h2>
        <div className="grid md:grid-cols-4 gap-4">
          <button className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <PenTool className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Grammar Check</h3>
            <p className="text-sm text-gray-600">Auto-correct errors</p>
          </button>
          <button className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Style Suggestions</h3>
            <p className="text-sm text-gray-600">Improve your style</p>
          </button>
          <button className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <CheckCircle className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Plagiarism Check</h3>
            <p className="text-sm text-gray-600">Ensure originality</p>
          </button>
          <button className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
              <FileText className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">My Drafts</h3>
            <p className="text-sm text-gray-600">View saved drafts</p>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default WritingLab;
