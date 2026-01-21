import React, { useState } from 'react';
import { CourseCard } from './CourseCard';
import { COURSES } from '../constants';
import { useAuth } from '../context/AuthContext'; // Import useAuth

export const CourseList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedGrade, setSelectedGrade] = useState<string>('all'); // New state for grade filter
  const { isLoggedIn, userCourses } = useAuth(); // Get auth state and user courses

  // Fix: Renamed 'available Grades' to 'availableGrades' to correct the typo.
  const availableGrades = ['all', '1', '2', '3', '4', '5']; // Define available grade options

  const filteredCourses = COURSES.filter(course => {
    const matchesSearchTerm = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesGrade = selectedGrade === 'all' || course.gradeLevels.includes(selectedGrade);

    return matchesSearchTerm && matchesGrade;
  });

  return (
    <div className="py-8">
      <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-700 mb-10 text-center">Our Courses</h1>
      <div className="mb-10 max-w-2xl mx-auto flex flex-col sm:flex-row gap-4 p-4 bg-white rounded-xl shadow-lg border border-gray-200">
        <input
          type="text"
          placeholder="Search courses..."
          className="w-full sm:flex-grow px-5 py-2.5 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-gray-800"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          aria-label="Search courses"
        />
        <select
          value={selectedGrade}
          onChange={(e) => setSelectedGrade(e.target.value)}
          className="w-full sm:w-auto px-5 py-2.5 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white text-gray-800 cursor-pointer"
          aria-label="Filter courses by grade"
        >
          <option value="all">All Grades</option>
          {availableGrades.filter(grade => grade !== 'all').map(grade => (
            <option key={grade} value={grade}>{`Grade ${grade}`}</option>
          ))}
        </select>
      </div>
      {filteredCourses.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              // Pass the status if the user is logged in and the course is in userCourses
              status={isLoggedIn ? userCourses[course.id] : undefined}
            />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-600 text-xl py-10">
          {searchTerm || selectedGrade !== 'all'
            ? `No courses found matching your criteria.`
            : 'No courses available at the moment. Please check back later!'}
        </p>
      )}
    </div>
  );
};