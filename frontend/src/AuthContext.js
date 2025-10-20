import React, { createContext, useState, useEffect } from 'react';
import { setAuthToken } from './lib/api';  // Ensure this import is correct

export const AuthContext = createContext();  // No default value needed, but ensure it's exported

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setAuthToken(token);
      setIsAuthenticated(true);
    }
  }, []);

  const loginUser = (token) => {
    setAuthToken(token);
    setIsAuthenticated(true);
    localStorage.setItem('token', token);
  };

  const logoutUser = () => {
    setAuthToken(null);
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, loginUser, logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
};