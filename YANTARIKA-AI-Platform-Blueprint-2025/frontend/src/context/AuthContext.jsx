import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate auth check
    const checkAuth = () => {
      const savedUser = localStorage.getItem('yantarika_user');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  const login = async (email, password) => {
    // Simulate login
    const mockUser = {
      id: '1',
      email,
      name: 'QA Professional',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      plan: 'Pro',
      credits: 250
    };
    
    setUser(mockUser);
    localStorage.setItem('yantarika_user', JSON.stringify(mockUser));
    return mockUser;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('yantarika_user');
  };

  const signup = async (name, email, password) => {
    // Simulate signup
    const mockUser = {
      id: Date.now().toString(),
      email,
      name,
      avatar: `https://i.pravatar.cc/150?u=${email}`,
      plan: 'Starter',
      credits: 50
    };

    setUser(mockUser);
    localStorage.setItem('yantarika_user', JSON.stringify(mockUser));
    return mockUser;
  };

  const value = {
    user,
    login,
    logout,
    signup,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};