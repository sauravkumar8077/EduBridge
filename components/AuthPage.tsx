import React, { useState, useEffect } from 'react';
import { Login } from './Login';
import { Register } from './Register';
import { useSearchParams } from 'react-router-dom'; // Import useSearchParams

export const AuthPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [isRegistering, setIsRegistering] = useState<boolean>(searchParams.get('register') === 'true');

  useEffect(() => {
    setIsRegistering(searchParams.get('register') === 'true');
  }, [searchParams]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-8rem)] bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 p-12 bg-white rounded-3xl shadow-2xl border border-blue-200 ring-4 ring-blue-100 ring-opacity-50">
        <div>
          <h2 className="mt-6 text-center text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-700">
            {isRegistering ? 'Create your account' : 'Welcome Back!'}
          </h2>
          <p className="mt-4 text-center text-lg text-gray-700">
            EduBridge - Your Gateway to Learning
          </p>
        </div>
        {isRegistering ? (
          <Register toggleForm={() => setIsRegistering(false)} />
        ) : (
          <Login toggleForm={() => setIsRegistering(true)} />
        )}
      </div>
    </div>
  );
};