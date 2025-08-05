// src/utils/tokenUtils.js
import axios from 'axios';

export async function refreshAccessToken() {
  const refreshToken = localStorage.getItem('refreshToken');
  if (!refreshToken) return null;

  try {
    const res = await axios.post(
      'http://65.21.111.210:8000/api/token/refresh/',
      { refresh: refreshToken }
    );
    const newAccessToken = res.data.access;
    localStorage.setItem('accessToken', newAccessToken);
    return newAccessToken;
  } catch (err) {
    console.error('فشل تجديد التوكن:', err);
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    window.location.href = '/login';
    return null;
  }
}

