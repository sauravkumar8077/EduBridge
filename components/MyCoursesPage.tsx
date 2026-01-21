import React from 'react';
import { CourseCard } from './CourseCard';
import { COURSES } from '../constants';
import { useAuth } from '../context/AuthContext';
import { Course } from '../types';
import { Link } from 'react-router-dom';

export const MyCoursesPage: React.FC = () => {
  const { userCourses } = useAuth();

  // Filter global courses based on what the user has marked
  const myCourseIds = Object.keys(userCourses);
  const myCourses: Course[] = COURSES.filter(course => myCourseIds.includes(course.id));

  return (
    <div className="py-8">
      <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-700 mb-10 text-center">My Courses</h1>
      {myCourses.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {myCourses.map((course) => (
            <CourseCard key={course.id} course={course} status={userCourses[course.id]} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-600 text-xl py-10">
          You haven't marked any courses yet. Start learning by browsing our{' '}
          <Link to="/" className="text-blue-600 hover:text-blue-800 hover:underline font-semibold transition-colors duration-200">
            available courses
          </Link>
          !
        </p>
      )}
    </div>
  );
};