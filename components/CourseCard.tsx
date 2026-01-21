import React from 'react';
import { Course, UserCourseStatus } from '../types';
import { useNavigate } from 'react-router-dom';

interface CourseCardProps {
  course: Course;
  status?: UserCourseStatus; // Add optional status prop
}

// Helper function to extract the text from the first paragraph of an HTML string
const getFirstParagraph = (htmlContent: string): string => {
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlContent, 'text/html');
    const firstParagraph = doc.querySelector('p');
    return firstParagraph ? firstParagraph.textContent || '' : '';
  } catch (error) {
    console.error("Error parsing HTML content for preview:", error);
    return ''; // Return empty string on error
  }
};

export const CourseCard: React.FC<CourseCardProps> = ({ course, status }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/course/${course.id}`);
  };

  // Get content preview from the first module's content, if available
  const contentPreview = course.modules.length > 0 ? getFirstParagraph(course.modules[0].content) : '';

  return (
    <div
      className="bg-white rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 ease-in-out overflow-hidden cursor-pointer relative flex flex-col group" // Added 'group' for more complex hover effects
      onClick={handleClick}
      aria-label={`View course: ${course.title}`}
    >
      <div className="relative w-full h-48 overflow-hidden">
        <img
          src={course.imageUrl}
          alt={course.title}
          className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-300 ease-in-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      <div className="p-5 flex-grow"> {/* Increased padding */}
        <h3 className="text-xl font-bold text-gray-900 mb-2 leading-tight">{course.title}</h3> {/* Larger title, tighter leading */}
        <p className="text-gray-600 text-sm line-clamp-3 mb-3"> {/* Adjusted line-clamp, padding */}
          {course.description}
        </p>
        {status !== 'completed' && contentPreview && (
          <p className="text-gray-500 text-xs line-clamp-2 mt-2" aria-hidden="true"> {/* Added margin-top */}
            {contentPreview}
          </p>
        )}
      </div>
      {status && (
        <span className={`absolute top-3 right-3 px-3 py-1.5 text-xs font-bold rounded-full capitalize shadow-md ${ // Increased padding, font-weight
          status === 'taking' ? 'bg-blue-600 text-white' : 'bg-green-600 text-white' // Stronger colors for badges
        }`}>
          {status}
        </span>
      )}
    </div>
  );
};