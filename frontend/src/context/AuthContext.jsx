import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

// Mock user database
const MOCK_USERS = {
  'admin@edusense.ai': { password: 'Admin@2024Secure', role: 'admin', name: 'Super Admin', avatar: 'SA' },
  'teacher@edusense.ai': { password: 'Teacher@2024Edu', role: 'teacher', name: 'Ms. Johnson', avatar: 'MJ' },
  'student@edusense.ai': { password: 'Student@2024Learn', role: 'student', name: 'Alex Carter', avatar: 'AC' },
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('edusense_user');
    return stored ? JSON.parse(stored) : null;
  });

  const login = (email, password) => {
    const found = MOCK_USERS[email];
    if (found && found.password === password) {
      const userData = { email, role: found.role, name: found.name, avatar: found.avatar };
      setUser(userData);
      localStorage.setItem('edusense_user', JSON.stringify(userData));
      return { success: true, role: found.role };
    }
    return { success: false, error: 'Invalid credentials' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('edusense_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
