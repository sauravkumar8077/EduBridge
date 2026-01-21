import React from 'react';
import { Link } from 'react-router-dom';

export const AboutPage: React.FC = () => {
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 bg-white rounded-xl shadow-2xl">
      <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-700 text-center mb-12">
        About EduBridge
      </h1>

      <section className="max-w-4xl mx-auto mb-16 p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl shadow-lg">
        <h2 className="text-4xl font-bold text-gray-900 mb-6 text-center">Our Mission</h2>
        <p className="text-xl text-gray-700 leading-relaxed text-center">
          EduBridge is dedicated to breaking down barriers to education by providing a free, high-quality e-learning platform for students everywhere. We believe that access to knowledge is a fundamental right, and our mission is to empower learners of all ages with engaging, structured content and valuable resources.
        </p>
      </section>

      <section className="max-w-4xl mx-auto mb-16 p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl shadow-lg">
        <h2 className="text-4xl font-bold text-gray-900 mb-6 text-center">Our Vision</h2>
        <p className="text-xl text-gray-700 leading-relaxed text-center">
          We envision a world where every curious mind has the tools and opportunities to learn, grow, and achieve their full potential, regardless of their background or location. EduBridge strives to be a bridge to knowledge, fostering a global community of lifelong learners.
        </p>
      </section>

      <section className="max-w-4xl mx-auto mb-16">
        <h2 className="text-4xl font-bold text-gray-900 mb-10 text-center">What We Offer</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-center">
          <div className="p-8 bg-purple-100 rounded-xl shadow-lg flex flex-col items-center hover:-translate-y-2 transition-transform duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-purple-700 mb-5 drop-shadow-md" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.205 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.795 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.795 5 16.5 5s3.332.477 4.5 1.253v13C19.832 18.477 18.205 18 16.5 18s-3.332.477-4.5 1.253" />
            </svg>
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">Diverse Course Catalog</h3>
            <p className="text-lg text-gray-700">A wide range of subjects tailored for various grade levels, from basic math to coding and humanities.</p>
          </div>
          <div className="p-8 bg-green-100 rounded-xl shadow-lg flex flex-col items-center hover:-translate-y-2 transition-transform duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-green-700 mb-5 drop-shadow-md" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">Engaging Multimedia</h3>
            <p className="text-lg text-gray-700">Each course combines interactive flashcards with supplementary YouTube videos for a rich learning experience.</p>
          </div>
          <div className="p-8 bg-yellow-100 rounded-xl shadow-lg flex flex-col items-center hover:-translate-y-2 transition-transform duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-yellow-700 mb-5 drop-shadow-md" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">Progress Tracking</h3>
            <p className="text-lg text-gray-700">Personalize your learning journey by tracking courses you're taking and those you've completed.</p>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto mb-16 p-6 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl shadow-lg">
        <h2 className="text-4xl font-bold text-gray-900 mb-6 text-center">Our Team</h2>
        <p className="text-xl text-gray-700 leading-relaxed text-center">
          EduBridge is built by a passionate team of educators, developers, and designers who are committed to making a positive impact on global education. We continuously work to improve our platform and expand our content, ensuring a seamless and enriching learning experience for all.
        </p>
      </section>

      <div className="text-center mt-12">
        <Link
          to="/"
          className="inline-flex items-center px-8 py-4 border border-transparent text-xl font-medium rounded-full shadow-lg text-white bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-300 transform hover:-translate-y-1"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
          </svg>
          Explore Courses
        </Link>
      </div>
    </div>
  );
};