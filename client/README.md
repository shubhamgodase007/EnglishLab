# English Lab - Frontend Application

A comprehensive English learning platform built with React, Vite, Tailwind CSS, React Router, Lucide React, and Framer Motion.

## Features

### Authentication
- Login page with role selection (Student/Teacher/Admin)
- Registration page
- Password reset page
- Protected routes based on user roles

### Student Dashboard
- Welcome header with stats cards (Study Time, Progress, Achievements, Streak)
- Skill progress tracking (Grammar, Vocabulary, Reading, Listening, Speaking, Writing)
- Continue learning section with course progress
- Recent activity feed
- Upcoming assignments table

### Learning Modules (Student)
- **Grammar Lab**: Topics with lessons, difficulty levels, and progress tracking
- **Vocabulary Lab**: Word cards with definitions, examples, and practice modes
- **Reading Lab**: Passages with different levels and categories
- **Listening Lab**: Audio exercises with player interface
- **Speaking Lab**: Recording interface with AI-powered feedback
- **Writing Lab**: Text editor with AI writing analysis

### Teacher Dashboard
- Class management overview
- Student progress tracking
- Course creation interface
- Assignment management
- Quick actions panel

### Admin Dashboard
- Platform statistics (Total Users, Active Users, Courses, Enrollments)
- User management with role-based filtering
- Course management with category filtering
- System settings (General, Security, Notifications, Localization)
- System health monitoring

## Project Structure

```
client/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── MainLayout.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── Header.jsx
│   │   └── ProtectedRoute.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── data/
│   │   └── mockData.js
│   ├── pages/
│   │   ├── auth/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── ForgotPassword.jsx
│   │   ├── student/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── GrammarLab.jsx
│   │   │   ├── VocabularyLab.jsx
│   │   │   ├── ReadingLab.jsx
│   │   │   ├── ListeningLab.jsx
│   │   │   ├── SpeakingLab.jsx
│   │   │   └── WritingLab.jsx
│   │   ├── teacher/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── ClassManagement.jsx
│   │   │   ├── StudentOverview.jsx
│   │   │   ├── CourseCreation.jsx
│   │   │   └── AssignmentManagement.jsx
│   │   └── admin/
│   │       ├── Dashboard.jsx
│   │       ├── UserManagement.jsx
│   │       ├── CourseManagement.jsx
│   │       └── SystemSettings.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── .gitignore
```

## Installation

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to the provided localhost URL (typically http://localhost:5173)

## Usage

### Demo Credentials
For demo purposes, any email/password combination works. Simply select your role on the login page:
- **Student**: Access learning modules and track progress
- **Teacher**: Manage classes, students, and assignments
- **Admin**: Access platform statistics and system settings

### Navigation
- The sidebar provides navigation based on your role
- Protected routes ensure users can only access their designated pages
- Responsive design works on desktop and mobile devices

## Technologies Used

- **React 18**: UI library
- **Vite**: Build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **React Router DOM**: Client-side routing
- **Lucide React**: Icon library
- **Framer Motion**: Animation library

## Features Breakdown

### Authentication System
- Role-based access control (Student, Teacher, Admin)
- Protected routes using React Router
- Context API for authentication state management
- LocalStorage for session persistence

### Student Features
- Interactive dashboards with real-time stats
- Progress tracking across 6 skill areas
- 6 specialized learning labs
- Assignment management
- Activity feed

### Teacher Features
- Class management with student enrollment
- Student progress monitoring
- Course creation with rich form
- Assignment creation and tracking
- Quick action buttons

### Admin Features
- Platform-wide statistics
- User management with role filtering
- Course management with category filtering
- Comprehensive system settings
- System health monitoring

## Customization

### Colors
Primary and secondary colors are defined in `tailwind.config.js`:
```javascript
colors: {
  primary: { /* blue shades */ },
  secondary: { /* green shades */ }
}
```

### Mock Data
All mock data is centralized in `src/data/mockData.js` for easy modification.

### Routing
Routes are defined in `src/App.jsx` with protected route wrappers.

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## License

This project is for demonstration purposes.
