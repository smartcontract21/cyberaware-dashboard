// src/utils/PrivateRoute.jsx
import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

const PrivateRoute = ({ children }) => {
  const [isAuthorized, setIsAuthorized] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('access');
    if (!token) return setIsAuthorized(false);

    try {
      const decoded = jwtDecode(token);
      const now = Date.now() / 1000;

      if (decoded.exp < now) {
        setIsAuthorized(false);
      } else {
        setIsAuthorized(true);
      }
    } catch {
      setIsAuthorized(false);
    }
  }, []);

  if (isAuthorized === null) {
    return <div className="text-center py-10">🔐 جاري التحقق من الدخول...</div>;
  }

  return isAuthorized ? children : <Navigate to="/login" />;
};

export default PrivateRoute;

