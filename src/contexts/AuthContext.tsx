import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, MembershipTier } from '../types';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (userData: RegisterData) => Promise<boolean>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => Promise<void>;
  isAuthenticated: boolean;
}

interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const mockMembershipTiers: MembershipTier[] = [
  {
    id: 'bronze',
    name: 'Bronze',
    color: '#CD7F32',
    pointsRequired: 0,
    benefits: ['Standard shipping', 'Member-only deals'],
    discountPercentage: 0,
    freeShippingThreshold: 75,
    exclusiveAccess: false
  },
  {
    id: 'silver',
    name: 'Silver',
    color: '#C0C0C0',
    pointsRequired: 500,
    benefits: ['Priority support', '5% member discount', 'Free shipping over $50'],
    discountPercentage: 5,
    freeShippingThreshold: 50,
    exclusiveAccess: false
  },
  {
    id: 'gold',
    name: 'Gold',
    color: '#FFD700',
    pointsRequired: 1500,
    benefits: ['VIP support', '10% member discount', 'Free shipping', 'Early access'],
    discountPercentage: 10,
    freeShippingThreshold: 0,
    exclusiveAccess: true
  },
  {
    id: 'platinum',
    name: 'Platinum',
    color: '#E5E4E2',
    pointsRequired: 5000,
    benefits: ['Dedicated support', '15% member discount', 'Free express shipping', 'Exclusive products'],
    discountPercentage: 15,
    freeShippingThreshold: 0,
    exclusiveAccess: true
  }
];

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem('user');
    const storedToken = localStorage.getItem('authToken');
    
    if (storedUser && storedToken) {
      try {
        const userData = JSON.parse(storedUser);
        setUser(userData);
      } catch (error) {
        console.error('Failed to parse stored user data:', error);
        localStorage.removeItem('user');
        localStorage.removeItem('authToken');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      setLoading(true);
      
      // Mock API call - replace with real API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock user data
      const mockUser: User = {
        id: '1',
        email,
        firstName: 'John',
        lastName: 'Doe',
        membershipTier: mockMembershipTiers[0], // Bronze by default
        points: 250,
        createdAt: new Date(),
        addresses: [],
        preferences: {
          newsletter: true,
          smsNotifications: false,
          emailNotifications: true,
          preferredCategories: []
        }
      };

      setUser(mockUser);
      localStorage.setItem('user', JSON.stringify(mockUser));
      localStorage.setItem('authToken', 'mock-jwt-token');
      
      return true;
    } catch (error) {
      console.error('Login failed:', error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData: RegisterData): Promise<boolean> => {
    try {
      setLoading(true);
      
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newUser: User = {
        id: Date.now().toString(),
        email: userData.email,
        firstName: userData.firstName,
        lastName: userData.lastName,
        membershipTier: mockMembershipTiers[0], // Bronze by default
        points: 0,
        createdAt: new Date(),
        addresses: [],
        preferences: {
          newsletter: true,
          smsNotifications: false,
          emailNotifications: true,
          preferredCategories: []
        }
      };

      setUser(newUser);
      localStorage.setItem('user', JSON.stringify(newUser));
      localStorage.setItem('authToken', 'mock-jwt-token');
      
      return true;
    } catch (error) {
      console.error('Registration failed:', error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('authToken');
  };

  const updateUser = async (updates: Partial<User>): Promise<void> => {
    if (!user) return;
    
    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    } catch (error) {
      console.error('Failed to update user:', error);
      throw error;
    }
  };

  const value: AuthContextType = {
    user,
    loading,
    login,
    register,
    logout,
    updateUser,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export { mockMembershipTiers };