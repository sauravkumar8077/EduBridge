import React from 'react';
import { HashRouter, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CourseList } from './components/CourseList';
import { CourseDetail } from './components/CourseDetail';
import { AuthPage } from './components/AuthPage';
import { MyCoursesPage } from './components/MyCoursesPage';
import { AboutPage } from './components/AboutPage'; // Import the new AboutPage

// Header component for logged-in users
const Header: React.FC = () => {
  const { user, logout, isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/'); // Redirect to course list after logout
  };

  return (
    <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-4 shadow-xl sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-3xl font-extrabold tracking-wide hover:opacity-80 transition-opacity duration-300">EduBridge</Link>
        <nav className="flex items-center space-x-6">
          <Link to="/about" className="text-base font-medium hover:text-blue-200 transition-colors duration-300" aria-label="Learn about EduBridge">
            About
          </Link>
          {isLoggedIn ? (
            <>
              <Link to="/my-courses" className="text-base font-medium hover:text-blue-200 transition-colors duration-300" aria-label="View my marked courses">
                My Courses
              </Link>
              <span className="text-base font-light">Welcome, <span className="font-semibold">{user?.email}</span>!</span>
              <button
                onClick={handleLogout}
                className="bg-white text-blue-600 px-5 py-2 rounded-full hover:bg-gray-100 transition duration-300 ease-in-out text-base font-medium shadow-md"
                aria-label="Logout from your account"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/auth" className="text-base font-medium hover:text-blue-200 transition-colors duration-300" aria-label="Login to your account">
                Login
              </Link>
              <Link to="/auth?register=true" className="text-base font-medium bg-white text-blue-600 px-5 py-2 rounded-full hover:bg-gray-100 transition duration-300 ease-in-out shadow-md" aria-label="Register for a new account">
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

// Main App component
const AppContent: React.FC = () => {
  const { isLoggedIn } = useAuth();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-6 lg:p-8">
        <Routes>
          {/* Always show CourseList and CourseDetail */}
          <Route path="/" element={<CourseList />} />
          <Route path="/course/:id" element={<CourseDetail />} />

          {/* AuthPage is always available at /auth */}
          <Route path="/auth" element={<AuthPage />} />

          {/* New About Page */}
          <Route path="/about" element={<AboutPage />} />

          {/* MyCoursesPage is only available for logged-in users */}
          {isLoggedIn && (
            <Route path="/my-courses" element={<MyCoursesPage />} />
          )}

          {/* Fallback route */}
          <Route path="*" element={<CourseList />} />
        </Routes>
      </main>
      <footer className="bg-gradient-to-r from-gray-800 to-gray-900 text-white p-6 mt-12 shadow-inner">
        <div className="container mx-auto text-center text-sm">
          &copy; {new Date().getFullYear()} EduBridge. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </HashRouter>
  );
};

export default App;