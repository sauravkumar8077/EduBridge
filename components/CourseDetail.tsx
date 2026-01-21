import React, { useEffect, useState, useCallback, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { COURSES } from '../constants';
import { Course, UserCourseStatus, QuizQuestion } from '../types';
import { useAuth } from '../context/AuthContext';
import { CourseCard } from './CourseCard'; // Import CourseCard for related courses

export const CourseDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [course, setCourse] = useState<Course | undefined>(undefined);
  const [relatedCourses, setRelatedCourses] = useState<Course[]>([]); // State for related courses
  const [loading, setLoading] = useState<boolean>(true);
  const [currentModuleIndex, setCurrentModuleIndex] = useState<number>(0); // State for current flashcard module
  const { isLoggedIn, userCourses, updateUserCourseStatus } = useAuth(); // Get auth context values

  // Quiz-related states
  const [selectedAnswers, setSelectedAnswers] = useState<Array<number | null>>([]);
  const [submittedQuiz, setSubmittedQuiz] = useState<boolean>(false);
  const [quizResults, setQuizResults] = useState<boolean[]>([]); // To store correct/incorrect for each question

  const videoRef = useRef<HTMLDivElement>(null); // Ref for the video iframe container

  useEffect(() => {
    setLoading(true);
    const foundCourse = COURSES.find((c) => c.id === id);
    setCourse(foundCourse);
    setCurrentModuleIndex(0); // Reset to first module when course changes
    setSubmittedQuiz(false); // Reset quiz submission state
    setSelectedAnswers([]); // Reset selected answers

    if (foundCourse) {
      // Logic to find related courses
      const potentialRelated = COURSES.filter(
        (c) => c.id !== foundCourse.id && // Exclude the current course
               c.gradeLevels.some(grade => foundCourse.gradeLevels.includes(grade)) // Share at least one grade level
      );

      // Sort by the number of shared grade levels, then by title for consistent ordering
      potentialRelated.sort((a, b) => {
        const sharedGradesA = a.gradeLevels.filter(grade => foundCourse.gradeLevels.includes(grade)).length;
        const sharedGradesB = b.gradeLevels.filter(grade => foundCourse.gradeLevels.includes(grade)).length;
        if (sharedGradesA !== sharedGradesB) {
          return sharedGradesB - sharedGradesA; // More shared grades first
        }
        return a.title.localeCompare(b.title); // Alphabetical if shared grades are equal
      });

      // Take the top 4 related courses
      setRelatedCourses(potentialRelated.slice(0, 4));

      // Initialize selected answers array if the *current* module has a quiz
      // This will be reset again in the next useEffect if currentModuleIndex changes
      if (foundCourse.modules[0]?.quiz) { // For the initial module 0
        setSelectedAnswers(new Array(foundCourse.modules[0].quiz!.length).fill(null));
      }
    } else {
      setRelatedCourses([]);
    }

    setLoading(false);
  }, [id]);

  useEffect(() => {
    // Reset quiz states when current module changes, if that module has a quiz
    if (course && currentModule?.quiz) { // Removed isLastModule condition
      setSelectedAnswers(new Array(currentModule.quiz!.length).fill(null));
    } else {
      setSelectedAnswers([]);
    }
    setSubmittedQuiz(false);
    setQuizResults([]);
  }, [currentModuleIndex, course]); // Depend on currentModuleIndex and course

  // Determine the current status of this course for the logged-in user
  const currentCourseStatus = id && isLoggedIn ? userCourses[id] : undefined;

  const handleMarkCourse = (status: UserCourseStatus) => {
    if (id && isLoggedIn) {
      updateUserCourseStatus(id, status);
    }
  };

  const handleUnmarkCourse = () => {
    if (id && isLoggedIn) {
      updateUserCourseStatus(id, null); // Pass null to remove the course
    }
  };

  const handlePrevModule = useCallback(() => {
    setCurrentModuleIndex(prevIndex => Math.max(0, prevIndex - 1));
  }, []);

  const handleNextModule = useCallback(() => {
    if (course) {
      setCurrentModuleIndex(prevIndex => Math.min(course.modules.length - 1, prevIndex + 1));
    }
  }, [course]);

  const handleWatchVideo = () => {
    if (videoRef.current) {
      videoRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAnswerChange = (questionIndex: number, optionIndex: number) => {
    if (!submittedQuiz) { // Only allow changing answers if not yet submitted
      setSelectedAnswers(prev => {
        const newAnswers = [...prev];
        newAnswers[questionIndex] = optionIndex;
        return newAnswers;
      });
    }
  };

  const handleSubmitQuiz = () => {
    if (!currentModule?.quiz) return;

    let correctCount = 0;
    const results = currentModule.quiz.map((q, index) => {
      const isCorrect = selectedAnswers[index] === q.correctAnswerIndex;
      if (isCorrect) {
        correctCount++;
      }
      return isCorrect;
    });
    setQuizResults(results);
    setSubmittedQuiz(true);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[calc(100vh-theme(space.16)-theme(space.16))]">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
        <p className="ml-4 text-lg text-gray-700">Loading course details...</p>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="text-center py-10">
        <h2 className="text-3xl font-bold text-red-600 mb-4">Course Not Found</h2>
        <p className="text-lg text-gray-700 mb-6">The course you are looking for does not exist or has been removed.</p>
        <button
          onClick={() => navigate('/')}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          Back to Course List
        </button>
      </div>
    );
  }

  const currentModule = course.modules[currentModuleIndex];
  const isFirstModule = currentModuleIndex === 0;
  const isLastModule = currentModuleIndex === course.modules.length - 1; 

  const currentModuleQuiz = currentModule.quiz;
  // Quiz is now shown if the current module has a quiz, regardless of whether it's the last module of the course
  const shouldShowQuiz = currentModuleQuiz && currentModuleQuiz.length > 0;
  const quizSubmittedAndHasQuestions = submittedQuiz && shouldShowQuiz;
  const score = quizSubmittedAndHasQuestions
    ? quizResults.filter(result => result).length
    : 0;

  return (
    <div className="py-8">
      <button
        onClick={() => navigate(-1)}
        className="mb-8 flex items-center text-blue-600 hover:text-blue-800 transition duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 p-2 rounded-lg"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
        Back to Courses
      </button>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-800 to-indigo-900">{course.title}</h1>
        {course.videoUrl && (
          <button
            onClick={handleWatchVideo}
            className="flex items-center px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-full shadow-md hover:shadow-lg transition-colors duration-200 self-start sm:self-auto text-lg"
            aria-label="Watch video lesson"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
            </svg>
            Watch Video
          </button>
        )}
      </div>

      {isLoggedIn && ( // Only show course tracking features if logged in
        <div className="flex flex-wrap items-center gap-4 mb-10">
          {currentCourseStatus === 'taking' ? (
            <button
              onClick={() => handleMarkCourse('completed')}
              className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-full shadow-md hover:shadow-lg transition-colors duration-200 text-base"
              aria-label="Mark course as completed"
            >
              Mark as Completed
            </button>
          ) : (
            <button
              onClick={() => handleMarkCourse('taking')}
              className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-full shadow-md hover:shadow-lg transition-colors duration-200 text-base"
              aria-label="Mark course as taking"
            >
              {currentCourseStatus === 'completed' ? 'Retake Course' : 'Start Course'}
            </button>
          )}
          {currentCourseStatus && (
            <button
              onClick={handleUnmarkCourse}
              className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-full shadow-md hover:shadow-lg transition-colors duration-200 text-base"
              aria-label="Remove course from My Courses"
            >
              Remove from My Courses
            </button>
          )}
          {currentCourseStatus && (
            <span className={`ml-2 px-4 py-2 text-md font-semibold rounded-full capitalize ${
              currentCourseStatus === 'taking' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
            }`}>
              Status: {currentCourseStatus}
            </span>
          )}
        </div>
      )}

      {course.videoUrl && (
        <div ref={videoRef} className="relative w-full overflow-hidden rounded-xl shadow-xl mb-10" style={{ paddingTop: '56.25%' }}>
          <iframe
            className="absolute top-0 left-0 w-full h-full"
            src={course.videoUrl}
            title={`${course.title} - Video Lesson`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
          ></iframe>
        </div>
      )}

      {/* Flashcard UI */}
      <div className="bg-white rounded-xl shadow-2xl p-8 mb-8 border border-gray-200 relative">
        <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center">{currentModule.title ?? 'Untitled Module'}</h2>
        <div className="prose prose-lg max-w-none text-gray-800 leading-relaxed" dangerouslySetInnerHTML={{ __html: currentModule.content }}></div>

        {/* Quiz Section - now conditional on any module having a quiz */}
        {shouldShowQuiz && (
          <div className="mt-12 pt-8 border-t-2 border-blue-100 bg-blue-50 p-6 rounded-xl shadow-inner">
            <h3 className="text-3xl font-bold text-blue-800 mb-8 text-center">Module Quiz</h3>
            <form onSubmit={(e) => { e.preventDefault(); handleSubmitQuiz(); }} className="space-y-8">
              {currentModuleQuiz!.map((q: QuizQuestion, qIndex: number) => (
                <div key={qIndex} className="bg-white p-6 rounded-lg shadow-md border border-gray-100 hover:shadow-lg transition-shadow duration-200">
                  <p className="text-xl font-semibold text-gray-800 mb-4" aria-live="polite">
                    {qIndex + 1}. {q.question}
                  </p>
                  <div className="space-y-3">
                    {q.options.map((option: string, oIndex: number) => (
                      <label
                        key={oIndex}
                        className={`flex items-center p-3 rounded-md cursor-pointer transition-all duration-200 text-lg
                          ${submittedQuiz
                            ? (oIndex === q.correctAnswerIndex ? 'bg-green-100 text-green-800 font-medium border-l-4 border-green-500' :
                                (selectedAnswers[qIndex] === oIndex ? 'bg-red-100 text-red-800 font-medium border-l-4 border-red-500' : 'bg-gray-50 text-gray-700 hover:bg-gray-100'))
                            : (selectedAnswers[qIndex] === oIndex ? 'bg-blue-100 text-blue-800 border-l-4 border-blue-500' : 'hover:bg-gray-100 bg-white text-gray-700')
                          }`}
                      >
                        <input
                          type="radio"
                          name={`question-${qIndex}`}
                          value={oIndex}
                          checked={selectedAnswers[qIndex] === oIndex}
                          onChange={() => handleAnswerChange(qIndex, oIndex)}
                          disabled={submittedQuiz}
                          className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300 mr-4"
                          aria-labelledby={`question-${qIndex}-label`}
                        />
                        <span id={`question-${qIndex}-label`}>{option}</span>
                        {submittedQuiz && oIndex === q.correctAnswerIndex && (
                           <span className="ml-3 text-green-700 font-bold"> (Correct)</span>
                        )}
                        {submittedQuiz && selectedAnswers[qIndex] === oIndex && !quizResults[qIndex] && (
                           <span className="ml-3 text-red-700 font-bold"> (Your Answer)</span>
                        )}
                      </label>
                    ))}
                  </div>
                  {submittedQuiz && !quizResults[qIndex] && (
                    <p className="mt-4 text-base text-red-700 font-medium" aria-live="assertive">
                      Incorrect. The correct answer was: <span className="font-bold">{q.options[q.correctAnswerIndex]}</span>
                    </p>
                  )}
                </div>
              ))}

              <div className="text-center mt-8">
                {!submittedQuiz ? (
                  <button
                    type="submit"
                    className="px-10 py-4 bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white text-xl font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={selectedAnswers.includes(null) || selectedAnswers.length === 0 || selectedAnswers.some(ans => ans === null)}
                    aria-label="Submit quiz answers"
                  >
                    Submit Quiz
                  </button>
                ) : (
                  <div className="p-4 bg-green-50 rounded-lg shadow-inner">
                    <p className="text-2xl font-extrabold text-green-800" aria-live="polite">
                      You scored {score} out of {currentModuleQuiz!.length} questions correctly!
                    </p>
                  </div>
                )}
              </div>
            </form>
          </div>
        )}

        {/* Navigation and Progress */}
        <div className="mt-10 flex justify-between items-center">
          <button
            onClick={handlePrevModule}
            disabled={isFirstModule}
            className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 text-lg shadow-md hover:shadow-lg
              ${isFirstModule
                ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                : 'bg-indigo-600 hover:bg-indigo-700 text-white'
            }`}
            aria-label="Previous Module"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 inline-block mr-2 -mt-0.5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            Previous
          </button>

          <span className="text-xl font-medium text-gray-700">
            Module {currentModuleIndex + 1} of {course.modules.length}
          </span>

          <button
            onClick={handleNextModule}
            disabled={isLastModule} // The button is disabled only if it's the last module. Quiz completion is not a blocker.
            className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 text-lg shadow-md hover:shadow-lg
              ${isLastModule
                ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                : 'bg-indigo-600 hover:bg-indigo-700 text-white'
            }`}
            aria-label="Next Module"
          >
            Next
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 inline-block ml-2 -mt-0.5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>

      {/* "You might also like" section */}
      {relatedCourses.length > 0 && (
        <section className="mt-16">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-8 text-center">You might also like</h2>
          <div className="flex overflow-x-auto pb-4 -mx-4 sm:mx-0"> {/* Allow horizontal scrolling */}
            <div className="flex flex-nowrap space-x-6 px-4 sm:px-0"> {/* Ensure items don't wrap */}
              {relatedCourses.map((relatedCourse) => (
                <div key={relatedCourse.id} className="min-w-[280px] sm:min-w-[300px] lg:min-w-[320px]">
                  <CourseCard course={relatedCourse} status={isLoggedIn ? userCourses[relatedCourse.id] : undefined} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};