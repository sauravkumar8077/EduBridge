import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { AuthContextType, User, UserCoursesData, UserCourseStatus } from '../types';
import { loginUser, registerUser } from '../services/authService';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [user, setUser] = useState<User | null>(null);
  const [userCourses, setUserCourses] = useState<UserCoursesData>({}); // New state for user's courses
  const [loading, setLoading] = useState<boolean>(true);

  // Helper to get localStorage key for user-specific courses
  const getUserCoursesStorageKey = (email: string) => `myCourses_${email}`;

  useEffect(() => {
    const initializeAuth = async () => {
      const storedUser = localStorage.getItem('currentUser');
      if (storedUser) {
        try {
          const parsedUser: User = JSON.parse(storedUser);
          setUser(parsedUser);
          setIsLoggedIn(true);

          // Load user-specific courses
          const storedUserCourses = localStorage.getItem(getUserCoursesStorageKey(parsedUser.email));
          if (storedUserCourses) {
            setUserCourses(JSON.parse(storedUserCourses));
          } else {
            setUserCourses({}); // Initialize empty if no courses saved
          }

        } catch (error) {
          console.error("Failed to parse stored user or courses from localStorage", error);
          localStorage.removeItem('currentUser');
          // Also clear potentially corrupted user courses
          // If the user email is available from a partially parsed user, clear that too.
          // Otherwise, we cannot reliably clear user-specific courses.
          const tempUser = JSON.parse(storedUser || '{}');
          if (tempUser && tempUser.email) {
            localStorage.removeItem(getUserCoursesStorageKey(tempUser.email));
          }
        }
      }
      setLoading(false);
    };
    initializeAuth();
  }, []); // Empty dependency array means this runs once on mount

  const login = useCallback(async (email: string, password: string) => {
    const response = await loginUser(email, password);
    if (response.success && response.user) {
      setUser(response.user);
      setIsLoggedIn(true);
      localStorage.setItem('currentUser', JSON.stringify(response.user));

      // Load user-specific courses after login
      const storedUserCourses = localStorage.getItem(getUserCoursesStorageKey(response.user.email));
      if (storedUserCourses) {
        setUserCourses(JSON.parse(storedUserCourses));
      } else {
        setUserCourses({}); // No courses saved for this user yet
      }
      return true;
    }
    console.error(response.message);
    return false;
  }, []);

  const register = useCallback(async (email: string, password: string) => {
    const response = await registerUser(email, password);
    if (response.success && response.user) {
      // Automatically log in after successful registration
      setUser(response.user);
      setIsLoggedIn(true);
      localStorage.setItem('currentUser', JSON.stringify(response.user));
      setUserCourses({}); // New user, no courses yet
      // Initialize empty courses for the new user in localStorage
      localStorage.setItem(getUserCoursesStorageKey(response.user.email), JSON.stringify({}));
      return true;
    }
    console.error(response.message);
    return false;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setIsLoggedIn(false);
    setUserCourses({}); // Clear courses state on logout
    localStorage.removeItem('currentUser');
    // For a real app, you might also clear the user's specific courses from localStorage
    // or keep them for next login. For this mock, we'll keep them but not load them.
  }, []);

  const updateUserCourseStatus = useCallback((courseId: string, status: UserCourseStatus | null) => {
    if (!user?.email) {
      console.warn("Cannot update course status: no user logged in.");
      return;
    }

    setUserCourses(prevCourses => {
      const newCourses = { ...prevCourses };
      if (status === null) {
        delete newCourses[courseId]; // Remove if status is null
      } else {
        newCourses[courseId] = status;
      }
      localStorage.setItem(getUserCoursesStorageKey(user.email), JSON.stringify(newCourses));
      return newCourses;
    });
  }, [user?.email]); // Depend on user.email to ensure correct storage key

  const value = {
    isLoggedIn,
    user,
    userCourses, // Provide userCourses state
    login,
    logout,
    register,
    updateUserCourseStatus, // Provide updater function
  };

  if (loading) {
    // Optionally render a loading spinner or placeholder while authenticating from localStorage
    return (
      <div className="flex justify-center items-center min-h-screen text-gray-700">
        Loading authentication...
      </div>
    );
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};