import { useState, useEffect } from 'react';
import { User } from '../types/user';

// Mock user data for demonstration
const mockUser: User = {
  id: '1',
  name: 'John Smith',
  email: 'john.smith@company.com',
  company: 'Tech Innovations Inc.',
  avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
  joinDate: '2024-01-15',
  preferences: {
    notifications: true,
    newsletter: true,
    theme: 'light'
  }
};

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate auth check
    const checkAuth = () => {
      // For demo purposes, randomly show logged in or logged out state
      // In real app, this would check localStorage, cookies, or API
      const isLoggedIn = Math.random() > 0.5; // 50% chance of being logged in
      
      setTimeout(() => {
        if (isLoggedIn) {
          setUser(mockUser);
        }
        setIsLoading(false);
      }, 1000);
    };

    checkAuth();
  }, []);

  const login = (email: string, password: string) => {
    // Mock login
    setUser(mockUser);
  };

  const logout = () => {
    setUser(null);
  };

  const toggleDemo = () => {
    // For demo purposes - toggle between logged in and logged out
    if (user) {
      setUser(null);
    } else {
      setUser(mockUser);
    }
  };

  return {
    user,
    isLoading,
    login,
    logout,
    toggleDemo
  };
};