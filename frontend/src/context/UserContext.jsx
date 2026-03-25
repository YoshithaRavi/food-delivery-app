import React, { createContext, useState, useEffect } from 'react';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('fooddash_user');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('fooddash_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('fooddash_user');
    }
  }, [user]);

  const updateProfile = (details) => {
    setUser(prev => ({ ...prev, ...details }));
  };

  const login = (userData) => {
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <UserContext.Provider value={{ user, updateProfile, login, logout }}>
      {children}
    </UserContext.Provider>
  );
};
