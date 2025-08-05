import React, { createContext, useState, useEffect } from 'react';

// إنشاء السياق
export const UserContext = createContext();

// مزود السياق
export function UserProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedToken = localStorage.getItem('accessToken');
    if (storedToken) {
      // تحميل بيانات المستخدم من localStorage أو تعيين بيانات افتراضية
      const storedUser = JSON.parse(localStorage.getItem('user'));
      setUser(storedUser || { is_staff: true, name: 'John Doe' }); // ✅ استخدم is_staff
    }
  }, []);

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
}

