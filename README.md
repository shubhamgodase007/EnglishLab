# English Lab - Commercial Language Learning Platform

A comprehensive full-stack English language learning platform built with modern technologies.

## 🏗️ Architecture

### Tech Stack

**Backend:**
- Node.js + Express.js
- PostgreSQL + Prisma ORM
- JWT Authentication
- Role-based access control

**Frontend:**
- React + Vite
- Tailwind CSS
- React Router
- Lucide React (Icons)
- Framer Motion (Animations)

## 📁 Project Structure

```
english-lab/
├── server/                 # Backend API
│   ├── src/
│   │   ├── config/        # Database configuration
│   │   ├── controllers/   # Route controllers
│   │   ├── middleware/    # Auth & validation middleware
│   │   ├── routes/        # API routes
│   │   └── index.js       # Server entry point
│   ├── prisma/
│   │   └── schema.prisma # Database schema
│   └── package.json
├── client/                 # Frontend React App
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── routes/        # React Router setup
│   │   └── main.jsx       # React entry point
│   └── package.json
└── README.md
```

## 🗄️ Database Schema

The platform uses a comprehensive PostgreSQL schema with the following main models:

### User Management
- **User**: Base user model with authentication
- **Student**: Student profile with learning progress
- **Teacher**: Teacher profile with course management
- **Admin**: Admin profile with system permissions

### Learning Content
- **Course**: English language courses
- **Lesson**: Individual lessons within courses
- **Exercise**: Practice exercises for lessons

### Learning Modules
- **GrammarTopic**: Grammar explanations and exercises
- **Vocabulary**: Word definitions and progress tracking
- **ReadingPassage**: Reading comprehension materials
- **ListeningMaterial**: Audio-based learning content
- **SpeakingTopic**: Speaking practice topics
- **WritingTopic**: Writing assignment topics

### Assessment System
- **Test**: Online tests and assessments
- **TestQuestion**: Test questions
- **TestResult**: Student test results

### Progress Tracking
- **Enrollment**: Course enrollments
- **Progress**: Lesson completion tracking
- **Attendance**: Attendance records
- **Certificate**: Completion certificates

### Communication
- **Announcement**: Platform announcements
- **Message**: Internal messaging system

## 🔐 Authentication & Authorization

### Roles
- **STUDENT**: Access to learning modules, tests, progress tracking
- **TEACHER**: Course creation, lesson management, student evaluation
- **ADMIN**: Platform management, user administration, system settings

### API Endpoints

#### Authentication (`/api/auth`)
- `POST /register` - User registration
- `POST /login` - User login
- `GET /me` - Get current user profile

#### Student (`/api/student`)
- `GET /dashboard` - Student dashboard data
- `GET /courses` - Get available courses
- `POST /courses/:courseId/enroll` - Enroll in course

#### Teacher (`/api/teacher`)
- `GET /dashboard` - Teacher dashboard data
- `POST /courses` - Create new course
- `GET /students` - Get all students
- `POST /lessons` - Create new lesson

#### Admin (`/api/admin`)
- `GET /dashboard` - Admin dashboard data
- `GET /users` - Get all users
- `PATCH /users/:userId/status` - Update user status
- `GET /courses` - Get all courses
- `POST /announcements` - Create announcement

#### Learning Modules (`/api/learning`)
- `GET /grammar/topics` - Get grammar topics
- `POST /grammar/exercises/:exerciseId/submit` - Submit grammar exercise
- `GET /vocabulary` - Get vocabulary words
- `POST /vocabulary/:vocabularyId/master` - Mark vocabulary as mastered
- `GET /reading/passages` - Get reading passages
- `POST /reading/passages/:passageId/submit` - Submit reading answers
- `GET /listening/materials` - Get listening materials
- `POST /listening/materials/:materialId/submit` - Submit listening answers
- `GET /speaking/topics` - Get speaking topics
- `POST /speaking/topics/:topicId/submit` - Submit speaking recording
- `GET /writing/topics` - Get writing topics
- `POST /writing/topics/:topicId/submit` - Submit writing assignment

#### Tests (`/api/tests`)
- `GET /available` - Get available tests
- `GET /:testId` - Get test details
- `POST /:testId/submit` - Submit test answers
- `GET /results/my` - Get my test results
- `POST /` - Create test (Teacher only)

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- PostgreSQL
- npm or yarn

### Backend Setup

1. Navigate to server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp .env.example .env
```

Edit `.env` with your database credentials:
```
DATABASE_URL="postgresql://user:password@localhost:5432/english_lab"
JWT_SECRET=your-secret-key
PORT=5000
```

4. Run database migrations:
```bash
npm run prisma:migrate
```

5. Generate Prisma client:
```bash
npm run prisma:generate
```

6. Start development server:
```bash
npm run dev
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

## 🎯 Features

### For Students
- **Interactive Dashboard**: Personalized learning overview
- **Grammar Lab**: Learn grammar with interactive exercises
- **Vocabulary Lab**: Build vocabulary with spaced repetition
- **Reading Lab**: Improve comprehension with passages
- **Listening Lab**: Practice listening with audio materials
- **Speaking Lab**: Record and submit speaking assignments
- **Writing Lab**: Submit writing assignments for feedback
- **Test System**: Take tests and track progress
- **Progress Tracking**: Monitor learning progress

### For Teachers
- **Course Management**: Create and manage courses
- **Lesson Creation**: Add lessons with various content types
- **Student Management**: View and manage students
- **Assignment Evaluation**: Review and grade submissions
- **Test Creation**: Create and manage tests
- **Progress Monitoring**: Track student progress

### For Admins
- **Platform Statistics**: View platform-wide analytics
- **User Management**: Manage all users
- **Course Management**: Oversee all courses
- **System Settings**: Configure platform settings
- **Announcements**: Send platform announcements

## 🔒 Security Features

- JWT-based authentication
- Role-based access control
- Password hashing with bcrypt
- Protected API routes
- Input validation
- SQL injection prevention (via Prisma)

## 📝 Development Notes

### Database Schema
The schema includes 20+ models covering all aspects of the English Lab platform. Key relationships:
- Users have role-specific profiles (Student, Teacher, Admin)
- Courses contain lessons and enrollments
- Learning progress is tracked per user and lesson
- Tests have questions and results
- Submissions (writing/speaking) require teacher review

### API Design
- RESTful API design
- Consistent error handling
- Input validation on all endpoints
- Proper HTTP status codes
- JWT middleware for protected routes

## 🧪 Testing

To test the API endpoints, you can use:
- Postman
- cURL
- Any HTTP client

Example login request:
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"student@example.com","password":"password123"}'
```

## 📦 Deployment

### Backend Deployment
1. Set up PostgreSQL database
2. Configure environment variables
3. Run migrations
4. Deploy to hosting service (Heroku, AWS, etc.)

### Frontend Deployment
1. Build the application: `npm run build`
2. Deploy to hosting service (Vercel, Netlify, etc.)
3. Configure API endpoint

## 🤝 Contributing

This is a commercial-grade English learning platform. For contributions, please follow the established coding standards and architecture patterns.

## 📄 License

Proprietary - Commercial Use Only

## 👥 Team

Built as a comprehensive English language learning platform for commercial use.

---

**Note**: This is a production-ready architecture. The frontend is currently being developed to provide a complete user interface for all backend APIs.
