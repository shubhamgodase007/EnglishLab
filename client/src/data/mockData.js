// Mock Data for English Lab Application

export const mockUsers = [
  {
    id: 1,
    name: 'John Smith',
    email: 'john@student.com',
    role: 'student',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
    level: 'Intermediate',
    joinDate: '2023-01-15',
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    email: 'sarah@teacher.com',
    role: 'teacher',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    department: 'English',
    joinDate: '2022-06-01',
  },
  {
    id: 3,
    name: 'Admin User',
    email: 'admin@englishlab.com',
    role: 'admin',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin',
    joinDate: '2022-01-01',
  },
];

export const mockSkills = [
  { name: 'Grammar', progress: 75, color: 'bg-blue-500', icon: 'BookOpen' },
  { name: 'Vocabulary', progress: 60, color: 'bg-green-500', icon: 'Hash' },
  { name: 'Reading', progress: 85, color: 'bg-purple-500', icon: 'FileText' },
  { name: 'Listening', progress: 50, color: 'bg-orange-500', icon: 'Headphones' },
  { name: 'Speaking', progress: 45, color: 'bg-pink-500', icon: 'Mic' },
  { name: 'Writing', progress: 70, color: 'bg-indigo-500', icon: 'PenTool' },
];

export const mockCourses = [
  {
    id: 1,
    title: 'English Grammar Fundamentals',
    instructor: 'Sarah Johnson',
    progress: 75,
    totalLessons: 20,
    completedLessons: 15,
    category: 'Grammar',
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400',
  },
  {
    id: 2,
    title: 'Business English',
    instructor: 'Michael Brown',
    progress: 40,
    totalLessons: 25,
    completedLessons: 10,
    category: 'Writing',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
  },
  {
    id: 3,
    title: 'IELTS Preparation',
    instructor: 'Emily Davis',
    progress: 60,
    totalLessons: 30,
    completedLessons: 18,
    category: 'Reading',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400',
  },
];

export const mockAssignments = [
  {
    id: 1,
    title: 'Essay Writing: Climate Change',
    dueDate: '2024-01-20',
    status: 'pending',
    course: 'Business English',
    priority: 'high',
  },
  {
    id: 2,
    title: 'Grammar Quiz: Tenses',
    dueDate: '2024-01-18',
    status: 'in-progress',
    course: 'English Grammar Fundamentals',
    priority: 'medium',
  },
  {
    id: 3,
    title: 'Reading Comprehension Test',
    dueDate: '2024-01-25',
    status: 'pending',
    course: 'IELTS Preparation',
    priority: 'low',
  },
];

export const mockActivities = [
  {
    id: 1,
    type: 'lesson',
    title: 'Completed Lesson: Present Perfect Tense',
    time: '2 hours ago',
    course: 'English Grammar Fundamentals',
  },
  {
    id: 2,
    type: 'quiz',
    title: 'Scored 85% on Vocabulary Quiz',
    time: '5 hours ago',
    course: 'Vocabulary Lab',
  },
  {
    id: 3,
    type: 'assignment',
    title: 'Submitted Essay: My Dream Job',
    time: '1 day ago',
    course: 'Business English',
  },
  {
    id: 4,
    type: 'achievement',
    title: 'Earned Badge: Grammar Master',
    time: '2 days ago',
    course: 'Achievements',
  },
];

export const mockClasses = [
  {
    id: 1,
    name: 'Intermediate English - Group A',
    students: 25,
    schedule: 'Mon, Wed, Fri - 10:00 AM',
    instructor: 'Sarah Johnson',
    progress: 65,
  },
  {
    id: 2,
    name: 'Advanced Business English',
    students: 18,
    schedule: 'Tue, Thu - 2:00 PM',
    instructor: 'Michael Brown',
    progress: 45,
  },
  {
    id: 3,
    name: 'IELTS Preparation Course',
    students: 30,
    schedule: 'Sat, Sun - 9:00 AM',
    instructor: 'Emily Davis',
    progress: 80,
  },
];

export const mockGrammarTopics = [
  {
    id: 1,
    title: 'Present Tenses',
    description: 'Learn about Present Simple, Present Continuous, and Present Perfect',
    lessons: 8,
    completed: 5,
    difficulty: 'Beginner',
  },
  {
    id: 2,
    title: 'Past Tenses',
    description: 'Master Past Simple, Past Continuous, and Past Perfect',
    lessons: 10,
    completed: 3,
    difficulty: 'Beginner',
  },
  {
    id: 3,
    title: 'Future Tenses',
    description: 'Explore different ways to talk about the future',
    lessons: 6,
    completed: 0,
    difficulty: 'Intermediate',
  },
  {
    id: 4,
    title: 'Conditionals',
    description: 'Learn zero, first, second, and third conditionals',
    lessons: 8,
    completed: 2,
    difficulty: 'Intermediate',
  },
  {
    id: 5,
    title: 'Passive Voice',
    description: 'Understand when and how to use passive voice',
    lessons: 5,
    completed: 0,
    difficulty: 'Advanced',
  },
];

export const mockVocabularyWords = [
  {
    id: 1,
    word: 'Eloquent',
    definition: 'Fluent or persuasive in speaking or writing',
    example: 'She gave an eloquent speech at the conference.',
    category: 'Adjectives',
    difficulty: 'Advanced',
  },
  {
    id: 2,
    word: 'Meticulous',
    definition: 'Showing great attention to detail; very careful and precise',
    example: 'He is meticulous in his research methods.',
    category: 'Adjectives',
    difficulty: 'Advanced',
  },
  {
    id: 3,
    word: 'Ubiquitous',
    definition: 'Present, appearing, or found everywhere',
    example: 'Smartphones have become ubiquitous in modern society.',
    category: 'Adjectives',
    difficulty: 'Advanced',
  },
  {
    id: 4,
    word: 'Pragmatic',
    definition: 'Dealing with things sensibly and realistically',
    example: 'We need a pragmatic approach to solve this problem.',
    category: 'Adjectives',
    difficulty: 'Intermediate',
  },
  {
    id: 5,
    word: 'Resilient',
    definition: 'Able to recover quickly from difficulties',
    example: 'Children are often more resilient than adults expect.',
    category: 'Adjectives',
    difficulty: 'Intermediate',
  },
];

export const mockReadingPassages = [
  {
    id: 1,
    title: 'The Impact of Artificial Intelligence',
    level: 'Advanced',
    words: 850,
    time: '12 min',
    category: 'Technology',
    preview: 'Artificial Intelligence (AI) has revolutionized numerous industries...',
  },
  {
    id: 2,
    title: 'Climate Change: A Global Challenge',
    level: 'Intermediate',
    words: 600,
    time: '8 min',
    category: 'Environment',
    preview: 'Climate change represents one of the most significant challenges...',
  },
  {
    id: 3,
    title: 'The Benefits of Regular Exercise',
    level: 'Beginner',
    words: 400,
    time: '5 min',
    category: 'Health',
    preview: 'Regular physical activity offers numerous health benefits...',
  },
];

export const mockListeningExercises = [
  {
    id: 1,
    title: 'Daily Conversation - At the Restaurant',
    level: 'Beginner',
    duration: '3:45',
    type: 'Conversation',
    transcript: 'Available',
  },
  {
    id: 2,
    title: 'News Report - Technology Trends',
    level: 'Intermediate',
    duration: '5:20',
    type: 'News',
    transcript: 'Available',
  },
  {
    id: 3,
    title: 'Academic Lecture - Environmental Science',
    level: 'Advanced',
    duration: '12:30',
    type: 'Lecture',
    transcript: 'Available',
  },
];

export const mockSpeakingTopics = [
  {
    id: 1,
    title: 'Describe Your Hometown',
    type: 'Descriptive',
    level: 'Beginner',
    timeLimit: '2 minutes',
    prompt: 'Talk about where you grew up. Describe the location, size, and what makes it special.',
  },
  {
    id: 2,
    title: 'Discuss a Memorable Trip',
    type: 'Narrative',
    level: 'Intermediate',
    timeLimit: '3 minutes',
    prompt: 'Share a story about a trip that had a significant impact on you.',
  },
  {
    id: 3,
    title: 'Express Your Opinion on Social Media',
    type: 'Opinion',
    level: 'Advanced',
    timeLimit: '4 minutes',
    prompt: 'Discuss the advantages and disadvantages of social media in modern society.',
  },
];

export const mockWritingPrompts = [
  {
    id: 1,
    title: 'The Importance of Education',
    type: 'Essay',
    level: 'Intermediate',
    wordCount: '250-300 words',
    prompt: 'Write an essay discussing why education is important for personal and societal development.',
  },
  {
    id: 2,
    title: 'Email to a Friend About Your New Job',
    type: 'Email',
    level: 'Beginner',
    wordCount: '150-200 words',
    prompt: 'Write an informal email to a friend telling them about your new job.',
  },
  {
    id: 3,
    title: 'Report on Workplace Productivity',
    type: 'Report',
    level: 'Advanced',
    wordCount: '400-500 words',
    prompt: 'Write a formal report analyzing factors that affect workplace productivity.',
  },
];

export const mockPlatformStats = {
  totalUsers: 15420,
  activeUsers: 8932,
  totalCourses: 125,
  totalEnrollments: 45680,
  completionRate: 72,
  averageSessionTime: '45 min',
};

export const mockTeacherStudents = [
  {
    id: 1,
    name: 'Alice Williams',
    email: 'alice@student.com',
    progress: 85,
    lastActive: '2 hours ago',
    enrolledCourses: 3,
  },
  {
    id: 2,
    name: 'Bob Martinez',
    email: 'bob@student.com',
    progress: 62,
    lastActive: '1 day ago',
    enrolledCourses: 2,
  },
  {
    id: 3,
    name: 'Carol Chen',
    email: 'carol@student.com',
    progress: 90,
    lastActive: '3 hours ago',
    enrolledCourses: 4,
  },
  {
    id: 4,
    name: 'David Thompson',
    email: 'david@student.com',
    progress: 45,
    lastActive: '5 days ago',
    enrolledCourses: 2,
  },
];
