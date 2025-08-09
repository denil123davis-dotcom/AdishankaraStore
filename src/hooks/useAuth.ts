import { useState, useEffect } from 'react';
import { User, AuthState } from '../types/User';

// Mock user database - in real app, this would be from a backend
const mockUsers: Record<string, { password: string; user: User }> = {
  'AS2021001': {
    password: 'password123',
    user: {
      id: '1',
      collegeId: 'AS2021001',
      name: 'John Doe',
      email: 'john.doe@adishankara.edu',
      course: 'Computer Science',
      year: 4,
      joinedDate: '2021-08-15'
    }
  },
  'AS2022015': {
    password: 'password123',
    user: {
      id: '2',
      collegeId: 'AS2022015',
      name: 'Jane Smith',
      email: 'jane.smith@adishankara.edu',
      course: 'Mechanical Engineering',
      year: 3,
      joinedDate: '2022-08-20'
    }
  },
  'AS2023030': {
    password: 'password123',
    user: {
      id: '3',
      collegeId: 'AS2023030',
      name: 'Mike Johnson',
      email: 'mike.johnson@adishankara.edu',
      course: 'Electrical Engineering',
      year: 2,
      joinedDate: '2023-08-18'
    }
  }
};

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    user: null
  });

  // Check for saved session on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('collegeStoreUser');
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        setAuthState({
          isAuthenticated: true,
          user
        });
      } catch (error) {
        localStorage.removeItem('collegeStoreUser');
      }
    }
  }, []);

  const login = async (collegeId: string, password: string): Promise<boolean> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const userRecord = mockUsers[collegeId];
    
    if (userRecord && userRecord.password === password) {
      const user = userRecord.user;
      setAuthState({
        isAuthenticated: true,
        user
      });
      
      // Save to localStorage
      localStorage.setItem('collegeStoreUser', JSON.stringify(user));
      return true;
    }
    
    return false;
  };

  const logout = () => {
    setAuthState({
      isAuthenticated: false,
      user: null
    });
    localStorage.removeItem('collegeStoreUser');
  };

  return {
    ...authState,
    login,
    logout
  };
};