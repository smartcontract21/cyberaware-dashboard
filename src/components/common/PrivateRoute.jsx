// src/components/PrivateRoute.jsx
import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

const PrivateRoute = ({ children }) => {
  const [isAuthorized, setIsAuthorized] = useState(null); // null = جاري التحقق

  useEffect(() => {
    const token = localStorage.getItem('access');

    if (!token) {
      setIsAuthorized(false);
      return;
    }

    try {
      const decoded = jwtDecode(token);
      const now = Date.now() / 1000;

      if (decoded.exp < now) {
        // التوكن منتهي – محاولة التجديد عبر refreshToken
        const refreshToken = localStorage.getItem('refresh');
        if (refreshToken) {
          fetch('http://127.0.0.1:8000/api/token/refresh/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ refresh: refreshToken }),
          })
            .then(res => res.json())
            .then(data => {
              if (data.access) {
                localStorage.setItem('access', data.access);
                setIsAuthorized(true);
              } else {
                setIsAuthorized(false);
              }
            })
            .catch(err => {
              console.error('فشل في تجديد التوكن:', err);
              setIsAuthorized(false);
            });
        } else {
          setIsAuthorized(false);
        }
      } else {
        setIsAuthorized(true);
      }
    } catch (err) {
      console.error('فشل فك التوكن:', err);
      setIsAuthorized(false);
    }
  }, []);

  if (isAuthorized === null) {
    return <div className="text-center py-10">🔐 جارٍ التحقق من الصلاحيات...</div>;
  }

  return isAuthorized ? children : <Navigate to="/login" replace />;
};

export default PrivateRoute;

