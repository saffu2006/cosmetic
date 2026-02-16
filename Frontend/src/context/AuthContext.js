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
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [adminExists, setAdminExists] = useState(false);

  // Check if admin exists on component mount
  useEffect(() => {
    checkAdminExists();
  }, []);

  // Save user to localStorage when currentUser changes
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('currentUser');
    }
  }, [currentUser]);

  const checkAdminExists = async () => {
    // Multiple admins are now allowed, so always return false for public registration
    setAdminExists(false);
  };

  const registerUser = () => {
    // Registration handled by backend
    return null;
  };

  const loginUser = (userData) => {
    setCurrentUser(userData);
    return { success: true, user: userData };
  };

  const logoutUser = () => {
    setCurrentUser(null);
  };

  const isUserExists = () => false;
  const isAdminExists = () => adminExists;
  const deleteUser = (userId) => {
    setUsers(prevUsers => prevUsers.filter(user => user.id !== userId));
  };

  return (
    <AuthContext.Provider value={{
      users,
      currentUser,
      registerUser,
      loginUser,
      logoutUser,
      isUserExists,
      isAdminExists,
      deleteUser,
      checkAdminExists
    }}>
      {children}
    </AuthContext.Provider>
  );
};