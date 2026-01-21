import { User } from '../types';

interface AuthResponse {
  success: boolean;
  user?: User;
  message?: string;
}

/**
 * Mock authentication service.
 * In a real application, this would involve API calls to a backend.
 */

// Simple in-memory "database" for mock users
const mockUsers: Record<string, string> = {
  'test@example.com': 'password123',
};

export const loginUser = async (email: string, password: string): Promise<AuthResponse> => {
  return new Promise((resolve) => {
    setTimeout(() => { // Simulate network delay
      if (mockUsers[email] === password) {
        resolve({ success: true, user: { email } });
      } else {
        resolve({ success: false, message: 'Invalid email or password.' });
      }
    }, 500);
  });
};

export const registerUser = async (email: string, password: string): Promise<AuthResponse> => {
  return new Promise((resolve) => {
    setTimeout(() => { // Simulate network delay
      if (mockUsers[email]) {
        resolve({ success: false, message: 'User with this email already exists.' });
      } else {
        mockUsers[email] = password;
        resolve({ success: true, user: { email } });
      }
    }, 500);
  });
};