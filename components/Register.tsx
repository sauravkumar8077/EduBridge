import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

interface RegisterProps {
  toggleForm: () => void;
}

export const Register: React.FC<RegisterProps> = ({ toggleForm }) => {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const { register } = useAuth();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    const success = await register(email, password);
    if (!success) {
      setError('Registration failed. This email might already be in use.');
    }
    setLoading(false);
  };

  return (
    <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
      <div className="rounded-lg shadow-sm -space-y-px">
        <div>
          <label htmlFor="email-address-register" className="sr-only">
            Email address
          </label>
          <input
            id="email-address-register"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="appearance-none rounded-t-lg relative block w-full px-4 py-2.5 border border-blue-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm transition-all duration-200"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="password-register" className="sr-only">
            Password
          </label>
          <input
            id="password-register"
            name="password"
            type="password"
            autoComplete="new-password"
            required
            className="appearance-none rounded-none relative block w-full px-4 py-2.5 border border-blue-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm transition-all duration-200"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="confirm-password-register" className="sr-only">
            Confirm Password
          </label>
          <input
            id="confirm-password-register"
            name="confirm-password"
            type="password"
            autoComplete="new-password"
            required
            className="appearance-none rounded-b-lg relative block w-full px-4 py-2.5 border border-blue-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm transition-all duration-200"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>
      </div>

      {error && <p className="mt-4 text-center text-sm text-red-600 font-medium" role="alert">{error}</p>}

      <div>
        <button
          type="submit"
          disabled={loading}
          className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-lg font-semibold rounded-xl text-white bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
        >
          {loading ? 'Registering...' : 'Register'}
        </button>
      </div>

      <div className="text-sm text-center">
        <a href="#" onClick={toggleForm} className="font-semibold text-blue-600 hover:text-blue-800 transition-colors duration-200">
          Already have an account? Sign in
        </a>
      </div>
    </form>
  );
};