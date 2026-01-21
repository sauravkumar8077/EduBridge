export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
}

export interface CourseModule {
  title: string;
  content: string; // HTML string for the module's content
  quiz?: QuizQuestion[]; // Optional quiz for the module
}

export interface Course {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  videoUrl: string; // YouTube embed URL
  modules: CourseModule[]; // Changed from 'content: string;' to 'modules: CourseModule[];'
  gradeLevels: string[]; // New: Array of grade levels this course is suitable for (e.g., ['1', '2', '3', '4', '5'])
}

// New types for My Courses feature
export type UserCourseStatus = 'taking' | 'completed';

export interface User {
  email: string;
  // Add other user properties if needed, e.g., userId, token
}

// How we store courses for a user in localStorage
export interface UserCoursesData {
  [courseId: string]: UserCourseStatus;
}

export interface AuthContextType {
  isLoggedIn: boolean;
  user: User | null;
  userCourses: UserCoursesData; // Added for tracking user's courses
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (email: string, password: string) => Promise<boolean>;
  updateUserCourseStatus: (courseId: string, status: UserCourseStatus | null) => void; // Added for updating course status
}