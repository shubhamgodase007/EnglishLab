import React, { useState, useEffect } from 'react';

function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [formData, setFormData] = useState({});
  const [editingItem, setEditingItem] = useState(null);
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem('students');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: 'John Doe', email: 'john@example.com', level: 'Intermediate', status: 'Active' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com', level: 'Advanced', status: 'Active' },
      { id: 3, name: 'Mike Johnson', email: 'mike@example.com', level: 'Beginner', status: 'Pending' },
    ];
  });
  const [teachers, setTeachers] = useState(() => {
    const saved = localStorage.getItem('teachers');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: 'Sarah Johnson', email: 'sarah@example.com', students: 156, rating: 4.8, status: 'Active' },
      { id: 2, name: 'Mike Johnson', email: 'mike@example.com', students: 98, rating: 4.6, status: 'Active' },
      { id: 3, name: 'Emily Watson', email: 'emily@example.com', students: 67, rating: 4.9, status: 'Inactive' },
    ];
  });
  const [courses, setCourses] = useState(() => {
    const saved = localStorage.getItem('courses');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: 'Intermediate English', students: 156, lessons: 12, level: 'Intermediate' },
      { id: 2, name: 'Business English', students: 89, lessons: 15, level: 'Advanced' },
      { id: 3, name: 'IELTS Preparation', students: 134, lessons: 20, level: 'Advanced' },
      { id: 4, name: 'English Grammar Fundamentals', students: 203, lessons: 8, level: 'Beginner' },
    ];
  });

  // Save data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('teachers', JSON.stringify(teachers));
  }, [teachers]);

  useEffect(() => {
    localStorage.setItem('courses', JSON.stringify(courses));
  }, [courses]);

  const handleLogin = (e) => {
    e.preventDefault();
    const mockUser = {
      id: 1,
      name: role === 'teacher' ? 'Sarah Johnson' : role === 'admin' ? 'Admin User' : 'John Smith',
      email: email,
      role: role,
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
    };
    setUser(mockUser);
    setIsLoggedIn(true);
    setActiveTab('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
    setActiveTab('dashboard');
    setEmail('');
    setPassword('');
  };

  const handleOpenModal = (type) => {
    setModalType(type);
    setFormData({});
    setEditingItem(null);
    setShowModal(true);
  };

  const handleEditItem = (type, item) => {
    setModalType(type);
    setFormData(item);
    setEditingItem(item);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setModalType('');
    setFormData({});
  };

  const handleDeleteConfirm = (type, id) => {
    setItemToDelete({ type, id });
    setDeleteConfirm(true);
  };

  const handleDeleteCancel = () => {
    setDeleteConfirm(false);
    setItemToDelete(null);
  };

  const handleDeleteConfirmed = () => {
    if (itemToDelete) {
      if (itemToDelete.type === 'student') {
        setStudents(students.filter(s => s.id !== itemToDelete.id));
      } else if (itemToDelete.type === 'teacher') {
        setTeachers(teachers.filter(t => t.id !== itemToDelete.id));
      } else if (itemToDelete.type === 'course') {
        setCourses(courses.filter(c => c.id !== itemToDelete.id));
      }
    }
    setDeleteConfirm(false);
    setItemToDelete(null);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFormSubmit = () => {
    if (modalType === 'student') {
      if (editingItem) {
        // Edit existing student
        setStudents(students.map(s => s.id === editingItem.id ? { ...s, ...formData } : s));
      } else {
        // Add new student
        const newStudent = {
          id: students.length + 1,
          name: formData.name || 'New Student',
          email: formData.email || 'new@example.com',
          level: formData.level || 'Beginner',
          status: formData.status || 'Active'
        };
        setStudents([...students, newStudent]);
      }
    } else if (modalType === 'teacher') {
      if (editingItem) {
        // Edit existing teacher
        setTeachers(teachers.map(t => t.id === editingItem.id ? { ...t, ...formData } : t));
      } else {
        // Add new teacher
        const newTeacher = {
          id: teachers.length + 1,
          name: formData.name || 'New Teacher',
          email: formData.email || 'new@example.com',
          students: 0,
          rating: 5.0,
          status: formData.status || 'Active'
        };
        setTeachers([...teachers, newTeacher]);
      }
    } else if (modalType === 'course') {
      if (editingItem) {
        // Edit existing course
        setCourses(courses.map(c => c.id === editingItem.id ? { ...c, ...formData } : c));
      } else {
        // Add new course
        const newCourse = {
          id: courses.length + 1,
          name: formData.name || 'New Course',
          students: 0,
          lessons: parseInt(formData.lessons) || 10,
          level: formData.level || 'Beginner'
        };
        setCourses([...courses, newCourse]);
      }
    }
    setFormData({});
    setEditingItem(null);
    handleCloseModal();
  };

  const renderModal = () => {
    if (!showModal && !deleteConfirm) return null;

    // Delete confirmation modal
    if (deleteConfirm) {
      return (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '12px', width: '100%', maxWidth: '400px', textAlign: 'center' }}>
            <h2 style={{ margin: '0 0 15px 0', color: '#dc2626' }}>⚠️ Confirm Delete</h2>
            <p style={{ color: '#666', marginBottom: '25px' }}>Are you sure you want to delete this {itemToDelete?.type}? This action cannot be undone.</p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
              <button onClick={handleDeleteCancel} style={{ padding: '10px 20px', backgroundColor: '#6b7280', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Cancel</button>
              <button onClick={handleDeleteConfirmed} style={{ padding: '10px 20px', backgroundColor: '#dc2626', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Delete</button>
            </div>
          </div>
        </div>
      );
    }

    if (!showModal) return null;

    return (
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
        <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '12px', width: '100%', maxWidth: '500px', maxHeight: '90vh', overflowY: 'auto' }}>
          <h2 style={{ margin: '0 0 20px 0', color: '#333' }}>
            {editingItem ? 
              (modalType === 'student' ? 'Edit Student' : modalType === 'teacher' ? 'Edit Teacher' : 'Edit Course') :
              (modalType === 'student' ? 'Add New Student' : modalType === 'teacher' ? 'Add New Teacher' : 'Create New Course')
            }
          </h2>
          
          {modalType === 'student' && (
            <div>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500' }}>Full Name</label>
                <input type="text" name="name" placeholder="Enter full name" value={formData.name || ''} onChange={handleFormChange} style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }} />
              </div>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500' }}>Email</label>
                <input type="email" name="email" placeholder="Enter email" value={formData.email || ''} onChange={handleFormChange} style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }} />
              </div>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500' }}>Phone</label>
                <input type="tel" name="phone" placeholder="Enter phone number" value={formData.phone || ''} onChange={handleFormChange} style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }} />
              </div>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500' }}>Level</label>
                <select name="level" value={formData.level || 'Beginner'} onChange={handleFormChange} style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }}>
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </div>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500' }}>Status</label>
                <select name="status" value={formData.status || 'Active'} onChange={handleFormChange} style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }}>
                  <option>Active</option>
                  <option>Pending</option>
                  <option>Inactive</option>
                </select>
              </div>
            </div>
          )}

          {modalType === 'teacher' && (
            <div>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500' }}>Full Name</label>
                <input type="text" name="name" placeholder="Enter full name" value={formData.name || ''} onChange={handleFormChange} style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }} />
              </div>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500' }}>Email</label>
                <input type="email" name="email" placeholder="Enter email" value={formData.email || ''} onChange={handleFormChange} style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }} />
              </div>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500' }}>Phone</label>
                <input type="tel" name="phone" placeholder="Enter phone number" value={formData.phone || ''} onChange={handleFormChange} style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }} />
              </div>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500' }}>Specialization</label>
                <input type="text" name="specialization" placeholder="e.g., IELTS, Business English" value={formData.specialization || ''} onChange={handleFormChange} style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }} />
              </div>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500' }}>Status</label>
                <select name="status" value={formData.status || 'Active'} onChange={handleFormChange} style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }}>
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>
            </div>
          )}

          {modalType === 'course' && (
            <div>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500' }}>Course Name</label>
                <input type="text" name="name" placeholder="Enter course name" value={formData.name || ''} onChange={handleFormChange} style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }} />
              </div>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500' }}>Description</label>
                <textarea name="description" placeholder="Enter course description" value={formData.description || ''} onChange={handleFormChange} style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '6px', minHeight: '100px' }} />
              </div>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500' }}>Level</label>
                <select name="level" value={formData.level || 'Beginner'} onChange={handleFormChange} style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }}>
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </div>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500' }}>Number of Lessons</label>
                <input type="number" name="lessons" placeholder="Enter number of lessons" value={formData.lessons || ''} onChange={handleFormChange} style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }} />
              </div>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500' }}>Price</label>
                <input type="number" name="price" placeholder="Enter price" value={formData.price || ''} onChange={handleFormChange} style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }} />
              </div>
            </div>
          )}

          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '20px' }}>
            <button onClick={handleCloseModal} style={{ padding: '10px 20px', backgroundColor: '#6b7280', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Cancel</button>
            <button onClick={handleFormSubmit} style={{ padding: '10px 20px', backgroundColor: '#16a34a', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
              {editingItem ? 
                (modalType === 'student' ? 'Update Student' : modalType === 'teacher' ? 'Update Teacher' : 'Update Course') :
                (modalType === 'student' ? 'Add Student' : modalType === 'teacher' ? 'Add Teacher' : 'Create Course')
              }
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Student sidebar menu items
  const studentMenuItems = [
    { id: 'dashboard', icon: '🏠', label: 'Dashboard' },
    { id: 'grammar', icon: '📚', label: 'Grammar' },
    { id: 'vocabulary', icon: '📖', label: 'Vocabulary' },
    { id: 'reading', icon: '📕', label: 'Reading' },
    { id: 'listening', icon: '🎧', label: 'Listening' },
    { id: 'speaking', icon: '🎤', label: 'Speaking' },
    { id: 'writing', icon: '✍️', label: 'Writing' },
    { id: 'tests', icon: '📝', label: 'Tests' },
    { id: 'progress', icon: '📊', label: 'My Progress' },
    { id: 'profile', icon: '👤', label: 'Profile' },
  ];

  // Teacher sidebar menu items
  const teacherMenuItems = [
    { id: 'dashboard', icon: '🏠', label: 'Dashboard' },
    { id: 'students', icon: '👨‍🎓', label: 'Students' },
    { id: 'courses', icon: '📚', label: 'Courses' },
    { id: 'lessons', icon: '📖', label: 'Lessons' },
    { id: 'assignments', icon: '📝', label: 'Assignments' },
    { id: 'tests', icon: '📋', label: 'Tests' },
    { id: 'writing-review', icon: '✍️', label: 'Writing Review' },
    { id: 'speaking-review', icon: '🎤', label: 'Speaking Review' },
    { id: 'student-progress', icon: '📊', label: 'Student Progress' },
    { id: 'profile', icon: '👤', label: 'Profile' },
  ];

  // Admin sidebar menu items
  const adminMenuItems = [
    { id: 'dashboard', icon: '🏠', label: 'Dashboard' },
    { id: 'students', icon: '👨‍🎓', label: 'Students' },
    { id: 'teachers', icon: '👨‍🏫', label: 'Teachers' },
    { id: 'courses', icon: '📚', label: 'Courses' },
    { id: 'statistics', icon: '📊', label: 'Statistics' },
    { id: 'settings', icon: '⚙️', label: 'Settings' },
    { id: 'profile', icon: '👤', label: 'Profile' },
  ];

  // Render content based on active tab
  const renderContent = () => {
    if (!user) return <div>Please login</div>;
    
    if (user.role === 'student') {
      switch (activeTab) {
        case 'dashboard':
          return (
            <div>
              <h2 style={{ color: '#333', marginBottom: '20px' }}>Student Dashboard</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '30px' }}>
                <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                  <h3 style={{ color: '#666', fontSize: '14px' }}>Total Courses</h3>
                  <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#2563eb' }}>12</p>
                </div>
                <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                  <h3 style={{ color: '#666', fontSize: '14px' }}>Completed Lessons</h3>
                  <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#16a34a' }}>45</p>
                </div>
                <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                  <h3 style={{ color: '#666', fontSize: '14px' }}>Average Score</h3>
                  <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#9333ea' }}>85%</p>
                </div>
                <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                  <h3 style={{ color: '#666', fontSize: '14px' }}>Study Hours</h3>
                  <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#ea580c' }}>128</p>
                </div>
              </div>
              <h3 style={{ color: '#333', marginBottom: '15px' }}>Your Courses</h3>
              <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <div style={{ padding: '15px', borderBottom: '1px solid #eee', marginBottom: '10px' }}>
                  <h4 style={{ margin: '0 0 5px 0' }}>English Grammar Fundamentals</h4>
                  <p style={{ color: '#666', margin: '0' }}>Progress: 75% • 15/20 lessons completed</p>
                </div>
                <div style={{ padding: '15px', borderBottom: '1px solid #eee', marginBottom: '10px' }}>
                  <h4 style={{ margin: '0 0 5px 0' }}>Business English</h4>
                  <p style={{ color: '#666', margin: '0' }}>Progress: 40% • 10/25 lessons completed</p>
                </div>
                <div style={{ padding: '15px' }}>
                  <h4 style={{ margin: '0 0 5px 0' }}>IELTS Preparation</h4>
                  <p style={{ color: '#666', margin: '0' }}>Progress: 60% • 18/30 lessons completed</p>
                </div>
              </div>
            </div>
          );
        case 'grammar':
          return (
            <div>
              <h2 style={{ color: '#333', marginBottom: '20px' }}>📚 Grammar Lab</h2>
              <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', marginBottom: '20px' }}>
                <h3 style={{ color: '#333', marginBottom: '15px' }}>Grammar Topics</h3>
                <div style={{ marginBottom: '20px' }}>
                  <div style={{ padding: '15px', backgroundColor: '#f0f9ff', borderRadius: '6px', marginBottom: '10px', cursor: 'pointer' }}>
                    <h4 style={{ margin: '0 0 5px 0' }}>Present Tenses</h4>
                    <p style={{ color: '#666', margin: '0', fontSize: '14px' }}>8 lessons • 5 completed</p>
                  </div>
                  <div style={{ padding: '15px', backgroundColor: '#f0f9ff', borderRadius: '6px', marginBottom: '10px', cursor: 'pointer' }}>
                    <h4 style={{ margin: '0 0 5px 0' }}>Past Tenses</h4>
                    <p style={{ color: '#666', margin: '0', fontSize: '14px' }}>10 lessons • 3 completed</p>
                  </div>
                  <div style={{ padding: '15px', backgroundColor: '#f0f9ff', borderRadius: '6px', cursor: 'pointer' }}>
                    <h4 style={{ margin: '0 0 5px 0' }}>Future Tenses</h4>
                    <p style={{ color: '#666', margin: '0', fontSize: '14px' }}>6 lessons • 0 completed</p>
                  </div>
                </div>
              </div>
            </div>
          );
        case 'vocabulary':
          return (
            <div>
              <h2 style={{ color: '#333', marginBottom: '20px' }}>📖 Vocabulary Lab</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
                <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                  <h3 style={{ color: '#333', fontSize: '18px', marginBottom: '10px' }}>Eloquent</h3>
                  <p style={{ color: '#666', marginBottom: '10px' }}>Fluent or persuasive in speaking or writing</p>
                  <p style={{ color: '#666', marginBottom: '10px' }}><strong>Example:</strong> She gave an eloquent speech.</p>
                </div>
                <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                  <h3 style={{ color: '#333', fontSize: '18px', marginBottom: '10px' }}>Meticulous</h3>
                  <p style={{ color: '#666', marginBottom: '10px' }}>Showing great attention to detail</p>
                  <p style={{ color: '#666', marginBottom: '10px' }}><strong>Example:</strong> He is meticulous in research.</p>
                </div>
              </div>
            </div>
          );
        case 'reading':
          return (
            <div>
              <h2 style={{ color: '#333', marginBottom: '20px' }}>📕 Reading Lab</h2>
              <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <h3 style={{ color: '#333', marginBottom: '15px' }}>Available Passages</h3>
                <div style={{ padding: '15px', backgroundColor: '#f0f9ff', borderRadius: '6px', marginBottom: '10px', cursor: 'pointer' }}>
                  <h4 style={{ margin: '0 0 5px 0' }}>The Impact of AI</h4>
                  <p style={{ color: '#666', margin: '0', fontSize: '14px' }}>Advanced • 850 words • 12 min</p>
                </div>
                <div style={{ padding: '15px', backgroundColor: '#f0f9ff', borderRadius: '6px', cursor: 'pointer' }}>
                  <h4 style={{ margin: '0 0 5px 0' }}>Climate Change</h4>
                  <p style={{ color: '#666', margin: '0', fontSize: '14px' }}>Intermediate • 600 words • 8 min</p>
                </div>
              </div>
            </div>
          );
        case 'listening':
          return (
            <div>
              <h2 style={{ color: '#333', marginBottom: '20px' }}>🎧 Listening Lab</h2>
              <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <h3 style={{ color: '#333', marginBottom: '15px' }}>Audio Exercises</h3>
                <div style={{ padding: '15px', backgroundColor: '#f0f9ff', borderRadius: '6px', marginBottom: '10px', cursor: 'pointer' }}>
                  <h4 style={{ margin: '0 0 5px 0' }}>🎵 At the Restaurant</h4>
                  <p style={{ color: '#666', margin: '0', fontSize: '14px' }}>Beginner • 3:45 • Conversation</p>
                </div>
                <div style={{ padding: '15px', backgroundColor: '#f0f9ff', borderRadius: '6px', cursor: 'pointer' }}>
                  <h4 style={{ margin: '0 0 5px 0' }}>🎵 Technology Trends</h4>
                  <p style={{ color: '#666', margin: '0', fontSize: '14px' }}>Intermediate • 5:20 • News Report</p>
                </div>
              </div>
            </div>
          );
        case 'speaking':
          return (
            <div>
              <h2 style={{ color: '#333', marginBottom: '20px' }}>🎤 Speaking Lab</h2>
              <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <h3 style={{ color: '#333', marginBottom: '15px' }}>Speaking Topics</h3>
                <div style={{ padding: '15px', backgroundColor: '#f0f9ff', borderRadius: '6px', marginBottom: '10px', cursor: 'pointer' }}>
                  <h4 style={{ margin: '0 0 5px 0' }}>Describe Your Hometown</h4>
                  <p style={{ color: '#666', margin: '0', fontSize: '14px' }}>Beginner • 2 minutes • Descriptive</p>
                </div>
                <div style={{ padding: '15px', backgroundColor: '#f0f9ff', borderRadius: '6px', cursor: 'pointer' }}>
                  <h4 style={{ margin: '0 0 5px 0' }}>Discuss a Memorable Trip</h4>
                  <p style={{ color: '#666', margin: '0', fontSize: '14px' }}>Intermediate • 3 minutes • Narrative</p>
                </div>
              </div>
            </div>
          );
        case 'writing':
          return (
            <div>
              <h2 style={{ color: '#333', marginBottom: '20px' }}>✍️ Writing Lab</h2>
              <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <h3 style={{ color: '#333', marginBottom: '15px' }}>Writing Topics</h3>
                <div style={{ padding: '15px', backgroundColor: '#f0f9ff', borderRadius: '6px', marginBottom: '10px', cursor: 'pointer' }}>
                  <h4 style={{ margin: '0 0 5px 0' }}>Essay: Climate Change</h4>
                  <p style={{ color: '#666', margin: '0', fontSize: '14px' }}>Intermediate • 500 words • Academic</p>
                </div>
                <div style={{ padding: '15px', backgroundColor: '#f0f9ff', borderRadius: '6px', cursor: 'pointer' }}>
                  <h4 style={{ margin: '0 0 5px 0' }}>Email: Job Application</h4>
                  <p style={{ color: '#666', margin: '0', fontSize: '14px' }}>Beginner • 200 words • Business</p>
                </div>
              </div>
            </div>
          );
        case 'tests':
          return (
            <div>
              <h2 style={{ color: '#333', marginBottom: '20px' }}>📝 Tests</h2>
              <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <h3 style={{ color: '#333', marginBottom: '15px' }}>Available Tests</h3>
                <div style={{ padding: '15px', backgroundColor: '#f0f9ff', borderRadius: '6px', marginBottom: '10px', cursor: 'pointer' }}>
                  <h4 style={{ margin: '0 0 5px 0' }}>Grammar Assessment</h4>
                  <p style={{ color: '#666', margin: '0', fontSize: '14px' }}>30 questions • 45 minutes • Intermediate</p>
                </div>
                <div style={{ padding: '15px', backgroundColor: '#f0f9ff', borderRadius: '6px', cursor: 'pointer' }}>
                  <h4 style={{ margin: '0 0 5px 0' }}>Vocabulary Quiz</h4>
                  <p style={{ color: '#666', margin: '0', fontSize: '14px' }}>20 questions • 20 minutes • Beginner</p>
                </div>
              </div>
            </div>
          );
        case 'progress':
          return (
            <div>
              <h2 style={{ color: '#333', marginBottom: '20px' }}>📊 My Progress</h2>
              <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <h3 style={{ color: '#333', marginBottom: '15px' }}>Skill Progress</h3>
                <div style={{ marginBottom: '15px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                    <span>Grammar</span>
                    <span>75%</span>
                  </div>
                  <div style={{ height: '8px', backgroundColor: '#e5e7eb', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', backgroundColor: '#2563eb', width: '75%' }}></div>
                  </div>
                </div>
                <div style={{ marginBottom: '15px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                    <span>Vocabulary</span>
                    <span>60%</span>
                  </div>
                  <div style={{ height: '8px', backgroundColor: '#e5e7eb', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', backgroundColor: '#16a34a', width: '60%' }}></div>
                  </div>
                </div>
                <div style={{ marginBottom: '15px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                    <span>Reading</span>
                    <span>85%</span>
                  </div>
                  <div style={{ height: '8px', backgroundColor: '#e5e7eb', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', backgroundColor: '#9333ea', width: '85%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          );
        case 'profile':
          return (
            <div>
              <h2 style={{ color: '#333', marginBottom: '20px' }}>👤 Profile</h2>
              <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '30px' }}>
                  <div style={{ width: '100px', height: '100px', backgroundColor: '#2563eb', borderRadius: '50%', marginRight: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '36px', color: 'white' }}>
                    {user.name.charAt(0)}
                  </div>
                  <div>
                    <h3 style={{ margin: '0 0 5px 0', fontSize: '24px' }}>{user.name}</h3>
                    <p style={{ margin: '0 0 5px 0', color: '#666' }}>{user.email}</p>
                    <p style={{ margin: '0', color: '#666' }}>Student • Intermediate Level</p>
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500' }}>Full Name</label>
                    <input type="text" defaultValue={user.name} style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500' }}>Email</label>
                    <input type="email" defaultValue={user.email} style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }} />
                  </div>
                </div>
                <button style={{ marginTop: '20px', padding: '12px 24px', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Save Changes</button>
              </div>
            </div>
          );
        default:
          return <div>Select a menu item</div>;
      }
    }
    
    if (user.role === 'teacher') {
      switch (activeTab) {
        case 'dashboard':
          return (
            <div>
              <h2 style={{ color: '#333', marginBottom: '20px' }}>Teacher Dashboard</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '30px' }}>
                <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                  <h3 style={{ color: '#666', fontSize: '14px' }}>Total Students</h3>
                  <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#2563eb' }}>156</p>
                </div>
                <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                  <h3 style={{ color: '#666', fontSize: '14px' }}>Active Classes</h3>
                  <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#16a34a' }}>8</p>
                </div>
                <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                  <h3 style={{ color: '#666', fontSize: '14px' }}>Pending Reviews</h3>
                  <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#9333ea' }}>23</p>
                </div>
                <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                  <h3 style={{ color: '#666', fontSize: '14px' }}>Average Rating</h3>
                  <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#ea580c' }}>4.8</p>
                </div>
              </div>
              <h3 style={{ color: '#333', marginBottom: '15px' }}>Your Classes</h3>
              <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <div style={{ padding: '15px', borderBottom: '1px solid #eee', marginBottom: '10px' }}>
                  <h4 style={{ margin: '0 0 5px 0' }}>Intermediate English - Group A</h4>
                  <p style={{ color: '#666', margin: '0' }}>25 students • Mon, Wed, Fri - 10:00 AM</p>
                </div>
                <div style={{ padding: '15px', borderBottom: '1px solid #eee', marginBottom: '10px' }}>
                  <h4 style={{ margin: '0 0 5px 0' }}>Advanced Business English</h4>
                  <p style={{ color: '#666', margin: '0' }}>18 students • Tue, Thu - 2:00 PM</p>
                </div>
                <div style={{ padding: '15px' }}>
                  <h4 style={{ margin: '0 0 5px 0' }}>IELTS Preparation Course</h4>
                  <p style={{ color: '#666', margin: '0' }}>30 students • Sat, Sun - 9:00 AM</p>
                </div>
              </div>
            </div>
          );
        case 'students':
          return (
            <div>
              <h2 style={{ color: '#333', marginBottom: '20px' }}>👨‍🎓 Students</h2>
              <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', marginBottom: '20px' }}>
                <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                  <input type="text" placeholder="Search students..." style={{ flex: 1, padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }} />
                  <select style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }}>
                    <option>All Status</option>
                    <option>Active</option>
                    <option>Inactive</option>
                    <option>Pending</option>
                  </select>
                  <button onClick={() => handleOpenModal('student')} style={{ padding: '10px 20px', backgroundColor: '#16a34a', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>+ Add Student</button>
                </div>
                <div style={{ marginBottom: '20px' }}>
                  {students.map((student) => (
                    <div key={student.id} style={{ padding: '15px', backgroundColor: '#f0f9ff', borderRadius: '6px', marginBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <div style={{ width: '40px', height: '40px', backgroundColor: '#2563eb', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                          {student.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <h4 style={{ margin: '0 0 5px 0' }}>{student.name}</h4>
                          <p style={{ margin: '0', color: '#666', fontSize: '14px' }}>{student.email} • {student.level} Level</p>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '10px' }}>
                        <span style={{ backgroundColor: student.status === 'Active' ? '#16a34a' : student.status === 'Pending' ? '#ea580c' : '#6b7280', color: 'white', padding: '5px 10px', borderRadius: '4px', fontSize: '14px' }}>{student.status}</span>
                        <button onClick={() => handleEditItem('student', student)} style={{ padding: '8px 16px', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Edit</button>
                        <button onClick={() => handleDeleteConfirm('student', student.id)} style={{ padding: '8px 16px', backgroundColor: '#dc2626', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        case 'courses':
          return (
            <div>
              <h2 style={{ color: '#333', marginBottom: '20px' }}>📚 Courses</h2>
              <div style={{ marginBottom: '20px' }}>
                <button onClick={() => handleOpenModal('course')} style={{ padding: '10px 20px', backgroundColor: '#16a34a', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>+ Create Course</button>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
                {courses.map((course) => (
                  <div key={course.id} style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                    <h3 style={{ color: '#333', marginBottom: '10px' }}>{course.name}</h3>
                    <p style={{ color: '#666', marginBottom: '15px' }}>{course.students} students • {course.lessons} lessons • {course.level}</p>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <button onClick={() => handleEditItem('course', course)} style={{ padding: '8px 16px', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Edit</button>
                      <button onClick={() => handleDeleteConfirm('course', course.id)} style={{ padding: '8px 16px', backgroundColor: '#dc2626', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        case 'profile':
          return (
            <div>
              <h2 style={{ color: '#333', marginBottom: '20px' }}>👤 Profile</h2>
              <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '30px' }}>
                  <div style={{ width: '100px', height: '100px', backgroundColor: '#2563eb', borderRadius: '50%', marginRight: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '36px', color: 'white' }}>
                    {user.name.charAt(0)}
                  </div>
                  <div>
                    <h3 style={{ margin: '0 0 5px 0', fontSize: '24px' }}>{user.name}</h3>
                    <p style={{ margin: '0 0 5px 0', color: '#666' }}>{user.email}</p>
                    <p style={{ margin: '0', color: '#666' }}>Teacher • Senior Level</p>
                  </div>
                </div>
                <button style={{ padding: '12px 24px', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Save Changes</button>
              </div>
            </div>
          );
        default:
          return <div>Select a menu item</div>;
      }
    }
    
    if (user.role === 'admin') {
      switch (activeTab) {
        case 'dashboard':
          return (
            <div>
              <h2 style={{ color: '#333', marginBottom: '20px' }}>Admin Dashboard</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '30px' }}>
                <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                  <h3 style={{ color: '#666', fontSize: '14px' }}>Total Students</h3>
                  <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#2563eb' }}>1,247</p>
                </div>
                <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                  <h3 style={{ color: '#666', fontSize: '14px' }}>Total Teachers</h3>
                  <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#16a34a' }}>18</p>
                </div>
                <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                  <h3 style={{ color: '#666', fontSize: '14px' }}>Active Courses</h3>
                  <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#9333ea' }}>24</p>
                </div>
                <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                  <h3 style={{ color: '#666', fontSize: '14px' }}>Monthly Revenue</h3>
                  <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#ea580c' }}>$12,450</p>
                </div>
              </div>
              <h3 style={{ color: '#333', marginBottom: '15px' }}>Recent Activity</h3>
              <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <div style={{ padding: '15px', borderBottom: '1px solid #eee', marginBottom: '10px' }}>
                  <p style={{ margin: '0 0 5px 0' }}><strong>New user registration:</strong> John Doe (Student)</p>
                  <p style={{ color: '#666', margin: '0', fontSize: '14px' }}>2 hours ago</p>
                </div>
                <div style={{ padding: '15px', borderBottom: '1px solid #eee', marginBottom: '10px' }}>
                  <p style={{ margin: '0 0 5px 0' }}><strong>Course created:</strong> Advanced Grammar</p>
                  <p style={{ color: '#666', margin: '0', fontSize: '14px' }}>5 hours ago</p>
                </div>
                <div style={{ padding: '15px' }}>
                  <p style={{ margin: '0 0 5px 0' }}><strong>System update:</strong> Database backup completed</p>
                  <p style={{ color: '#666', margin: '0', fontSize: '14px' }}>1 day ago</p>
                </div>
              </div>
            </div>
          );
        case 'students':
          return (
            <div>
              <h2 style={{ color: '#333', marginBottom: '20px' }}>👨‍🎓 Students</h2>
              <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', marginBottom: '20px' }}>
                <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                  <input type="text" placeholder="Search students..." style={{ flex: 1, padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }} />
                  <select style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }}>
                    <option>All Status</option>
                    <option>Active</option>
                    <option>Inactive</option>
                    <option>Pending</option>
                  </select>
                  <button onClick={() => handleOpenModal('student')} style={{ padding: '10px 20px', backgroundColor: '#16a34a', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>+ Add Student</button>
                </div>
                <div style={{ marginBottom: '20px' }}>
                  {students.map((student) => (
                    <div key={student.id} style={{ padding: '15px', backgroundColor: '#f0f9ff', borderRadius: '6px', marginBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <div style={{ width: '40px', height: '40px', backgroundColor: '#2563eb', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                          {student.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <h4 style={{ margin: '0 0 5px 0' }}>{student.name}</h4>
                          <p style={{ margin: '0', color: '#666', fontSize: '14px' }}>{student.email} • {student.level} Level</p>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '10px' }}>
                        <span style={{ backgroundColor: student.status === 'Active' ? '#16a34a' : student.status === 'Pending' ? '#ea580c' : '#6b7280', color: 'white', padding: '5px 10px', borderRadius: '4px', fontSize: '14px' }}>{student.status}</span>
                        <button onClick={() => handleEditItem('student', student)} style={{ padding: '8px 16px', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Edit</button>
                        <button onClick={() => handleDeleteConfirm('student', student.id)} style={{ padding: '8px 16px', backgroundColor: '#dc2626', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        case 'teachers':
          return (
            <div>
              <h2 style={{ color: '#333', marginBottom: '20px' }}>👨‍🏫 Teachers</h2>
              <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', marginBottom: '20px' }}>
                <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                  <input type="text" placeholder="Search teachers..." style={{ flex: 1, padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }} />
                  <select style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }}>
                    <option>All Status</option>
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                  <button onClick={() => handleOpenModal('teacher')} style={{ padding: '10px 20px', backgroundColor: '#16a34a', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>+ Add Teacher</button>
                </div>
                <div style={{ marginBottom: '20px' }}>
                  {teachers.map((teacher) => (
                    <div key={teacher.id} style={{ padding: '15px', backgroundColor: '#f0f9ff', borderRadius: '6px', marginBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <div style={{ width: '40px', height: '40px', backgroundColor: '#2563eb', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                          {teacher.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <h4 style={{ margin: '0 0 5px 0' }}>{teacher.name}</h4>
                          <p style={{ margin: '0', color: '#666', fontSize: '14px' }}>{teacher.email} • {teacher.students} students • {teacher.rating} rating</p>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '10px' }}>
                        <span style={{ backgroundColor: teacher.status === 'Active' ? '#16a34a' : '#ea580c', color: 'white', padding: '5px 10px', borderRadius: '4px', fontSize: '14px' }}>{teacher.status}</span>
                        <button onClick={() => handleEditItem('teacher', teacher)} style={{ padding: '8px 16px', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Edit</button>
                        <button onClick={() => handleDeleteConfirm('teacher', teacher.id)} style={{ padding: '8px 16px', backgroundColor: '#dc2626', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        case 'courses':
          return (
            <div>
              <h2 style={{ color: '#333', marginBottom: '20px' }}>📚 Courses</h2>
              <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', marginBottom: '20px' }}>
                <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                  <input type="text" placeholder="Search courses..." style={{ flex: 1, padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }} />
                  <select style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }}>
                    <option>All Levels</option>
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                  <button onClick={() => handleOpenModal('course')} style={{ padding: '10px 20px', backgroundColor: '#16a34a', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>+ Create Course</button>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
                  {courses.map((course) => (
                    <div key={course.id} style={{ backgroundColor: '#f0f9ff', padding: '20px', borderRadius: '8px' }}>
                      <h3 style={{ color: '#333', marginBottom: '10px' }}>{course.name}</h3>
                      <p style={{ color: '#666', marginBottom: '15px' }}>{course.students} students • {course.lessons} lessons • {course.level}</p>
                      <div style={{ display: 'flex', gap: '10px' }}>
                        <button onClick={() => handleEditItem('course', course)} style={{ padding: '8px 16px', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Edit</button>
                        <button onClick={() => handleDeleteConfirm('course', course.id)} style={{ padding: '8px 16px', backgroundColor: '#dc2626', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        case 'statistics':
          return (
            <div>
              <h2 style={{ color: '#333', marginBottom: '20px' }}>📊 Statistics</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '30px' }}>
                <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                  <h3 style={{ color: '#666', fontSize: '14px' }}>Total Revenue</h3>
                  <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#2563eb' }}>$45,230</p>
                  <p style={{ color: '#16a34a', fontSize: '14px', marginTop: '5px' }}>+12% from last month</p>
                </div>
                <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                  <h3 style={{ color: '#666', fontSize: '14px' }}>Active Students</h3>
                  <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#16a34a' }}>1,247</p>
                  <p style={{ color: '#16a34a', fontSize: '14px', marginTop: '5px' }}>+8% from last month</p>
                </div>
                <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                  <h3 style={{ color: '#666', fontSize: '14px' }}>Course Completion Rate</h3>
                  <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#9333ea' }}>78%</p>
                  <p style={{ color: '#16a34a', fontSize: '14px', marginTop: '5px' }}>+5% from last month</p>
                </div>
                <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                  <h3 style={{ color: '#666', fontSize: '14px' }}>Average Session Duration</h3>
                  <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#ea580c' }}>45 min</p>
                  <p style={{ color: '#ea580c', fontSize: '14px', marginTop: '5px' }}>-2% from last month</p>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
                <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                  <h3 style={{ color: '#333', marginBottom: '15px' }}>Student Growth</h3>
                  <div style={{ height: '200px', backgroundColor: '#f0f9ff', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <p style={{ color: '#666' }}>Chart placeholder</p>
                  </div>
                </div>
                <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                  <h3 style={{ color: '#333', marginBottom: '15px' }}>Revenue Trends</h3>
                  <div style={{ height: '200px', backgroundColor: '#f0f9ff', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <p style={{ color: '#666' }}>Chart placeholder</p>
                  </div>
                </div>
                <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                  <h3 style={{ color: '#333', marginBottom: '15px' }}>Course Performance</h3>
                  <div style={{ height: '200px', backgroundColor: '#f0f9ff', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <p style={{ color: '#666' }}>Chart placeholder</p>
                  </div>
                </div>
              </div>
            </div>
          );
        case 'settings':
          return (
            <div>
              <h2 style={{ color: '#333', marginBottom: '20px' }}>⚙️ Settings</h2>
              <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', marginBottom: '20px' }}>
                <h3 style={{ color: '#333', marginBottom: '15px' }}>General Settings</h3>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500' }}>Platform Name</label>
                  <input type="text" defaultValue="English Lab" style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }} />
                </div>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500' }}>Support Email</label>
                  <input type="email" defaultValue="support@englishlab.com" style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }} />
                </div>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                    <input type="checkbox" defaultChecked={true} />
                    <span>Enable user registration</span>
                  </label>
                </div>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                    <input type="checkbox" defaultChecked={true} />
                    <span>Send email notifications</span>
                  </label>
                </div>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                    <input type="checkbox" defaultChecked={true} />
                    <span>Enable payment processing</span>
                  </label>
                </div>
                <button style={{ padding: '12px 24px', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Save Settings</button>
              </div>
              <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <h3 style={{ color: '#333', marginBottom: '15px' }}>Security Settings</h3>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                    <input type="checkbox" defaultChecked={true} />
                    <span>Require email verification</span>
                  </label>
                </div>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                    <input type="checkbox" defaultChecked={true} />
                    <span>Enable two-factor authentication</span>
                  </label>
                </div>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                    <input type="checkbox" />
                    <span>Allow password reset via email</span>
                  </label>
                </div>
                <button style={{ padding: '12px 24px', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Update Security</button>
              </div>
            </div>
          );
        case 'profile':
          return (
            <div>
              <h2 style={{ color: '#333', marginBottom: '20px' }}>👤 Profile</h2>
              <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '30px' }}>
                  <div style={{ width: '100px', height: '100px', backgroundColor: '#dc2626', borderRadius: '50%', marginRight: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '36px', color: 'white' }}>
                    {user.name.charAt(0)}
                  </div>
                  <div>
                    <h3 style={{ margin: '0 0 5px 0', fontSize: '24px' }}>{user.name}</h3>
                    <p style={{ margin: '0 0 5px 0', color: '#666' }}>{user.email}</p>
                    <p style={{ margin: '0', color: '#666' }}>Admin • System Administrator</p>
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500' }}>Full Name</label>
                    <input type="text" defaultValue={user.name} style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500' }}>Email</label>
                    <input type="email" defaultValue={user.email} style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500' }}>Phone</label>
                    <input type="tel" placeholder="+1 234 567 890" style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }} />
                  </div>
                </div>
                <button style={{ marginTop: '20px', padding: '12px 24px', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Save Changes</button>
              </div>
              <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <h3 style={{ color: '#333', marginBottom: '15px' }}>Admin Statistics</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '15px' }}>
                  <div style={{ padding: '15px', backgroundColor: '#f0f9ff', borderRadius: '6px' }}>
                    <p style={{ margin: '0', fontSize: '14px', color: '#666' }}>Platform Members</p>
                    <p style={{ margin: '5px 0 0 0', fontSize: '24px', fontWeight: 'bold', color: '#2563eb' }}>1,265</p>
                  </div>
                  <div style={{ padding: '15px', backgroundColor: '#f0f9ff', borderRadius: '6px' }}>
                    <p style={{ margin: '0', fontSize: '14px', color: '#666' }}>Active Courses</p>
                    <p style={{ margin: '5px 0 0 0', fontSize: '24px', fontWeight: 'bold', color: '#16a34a' }}>24</p>
                  </div>
                  <div style={{ padding: '15px', backgroundColor: '#f0f9ff', borderRadius: '6px' }}>
                    <p style={{ margin: '0', fontSize: '14px', color: '#666' }}>System Uptime</p>
                    <p style={{ margin: '5px 0 0 0', fontSize: '24px', fontWeight: 'bold', color: '#9333ea' }}>99.9%</p>
                  </div>
                  <div style={{ padding: '15px', backgroundColor: '#f0f9ff', borderRadius: '6px' }}>
                    <p style={{ margin: '0', fontSize: '14px', color: '#666' }}>Last Login</p>
                    <p style={{ margin: '5px 0 0 0', fontSize: '24px', fontWeight: 'bold', color: '#ea580c' }}>2h ago</p>
                  </div>
                </div>
              </div>
            </div>
          );
        default:
          return <div>Select a menu item</div>;
      }
    }
    
    return <div>Select a menu item</div>;
  };

  if (isLoggedIn) {
    return (
      <>
        {renderModal()}
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f0f0f0' }}>
          {/* Sidebar */}
          <div style={{ width: '280px', backgroundColor: '#1e293b', color: 'white', padding: '20px', display: 'flex', flexDirection: 'column' }}>
            <h2 style={{ marginBottom: '30px', borderBottom: '1px solid #334155', paddingBottom: '15px', fontSize: '20px' }}>English Lab</h2>
            <nav style={{ flex: 1 }}>
              {(user.role === 'admin' ? adminMenuItems : user.role === 'teacher' ? teacherMenuItems : studentMenuItems).map((item) => (
                <div
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  style={{
                    padding: '12px 15px',
                    borderRadius: '8px',
                    marginBottom: '5px',
                    cursor: 'pointer',
                    backgroundColor: activeTab === item.id ? '#2563eb' : 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    transition: 'all 0.2s'
                  }}
                >
                  <span style={{ fontSize: '20px' }}>{item.icon}</span>
                  <span>{item.label}</span>
                </div>
              ))}
            </nav>
            <div style={{ paddingTop: '20px', borderTop: '1px solid #334155' }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
                <div style={{ width: '45px', height: '45px', backgroundColor: '#2563eb', borderRadius: '50%', marginRight: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px' }}>
                  {user.name.charAt(0)}
                </div>
                <div>
                  <p style={{ margin: '0', fontSize: '14px' }}>{user.name}</p>
                  <p style={{ margin: '0', fontSize: '12px', color: '#94a3b8', textTransform: 'capitalize' }}>{user.role}</p>
                </div>
              </div>
              <button 
                onClick={handleLogout}
                style={{ width: '100%', padding: '12px', backgroundColor: '#dc2626', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
              >
                🚪 Logout
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div style={{ flex: 1, padding: '30px', overflowY: 'auto' }}>
            <div style={{ marginBottom: '20px' }}>
              <h1 style={{ margin: '0', color: '#333', fontSize: '28px' }}>
                {(user.role === 'admin' ? adminMenuItems : user.role === 'teacher' ? teacherMenuItems : studentMenuItems).find(item => item.id === activeTab)?.label || 'Dashboard'}
              </h1>
              <p style={{ color: '#666', margin: '5px 0 0 0' }}>Welcome back, {user.name}!</p>
            </div>
            {renderContent()}
          </div>
        </div>
      </>
    );
  }

  return (
    <div style={{ padding: '40px', backgroundColor: '#f0f0f0', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ backgroundColor: 'white', padding: '40px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', width: '100%', maxWidth: '400px' }}>
        <h1 style={{ color: '#333', textAlign: 'center', marginBottom: '30px' }}>English Lab Login</h1>
        
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500' }}>Role:</label>
          <select 
            value={role} 
            onChange={(e) => setRole(e.target.value)}
            style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '6px', fontSize: '16px' }}
          >
            <option value="student">Student</option>
            <option value="teacher">Teacher</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500' }}>Email:</label>
            <input 
              type="email" 
              placeholder="Enter your email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '6px', fontSize: '16px' }}
              required
            />
          </div>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500' }}>Password:</label>
            <input 
              type="password" 
              placeholder="Enter your password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '6px', fontSize: '16px' }}
              required
            />
          </div>
          <button 
            type="submit"
            style={{ width: '100%', padding: '14px', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '6px', fontSize: '16px', fontWeight: '600', cursor: 'pointer' }}
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;