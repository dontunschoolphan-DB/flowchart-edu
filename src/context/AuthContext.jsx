// src/context/AuthContext.jsx
import { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // รูปแบบ: { nickname, class, role }

  // ฟังก์ชันเข้าสู่ระบบ
  const login = (nickname, userClass, role = 'student') => {
    setUser({ nickname, class: userClass, role });
  };

  // ฟังก์ชันออกจากระบบ
  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook สำหรับดึงไปใช้ง่ายๆ
export const useAuth = () => useContext(AuthContext);