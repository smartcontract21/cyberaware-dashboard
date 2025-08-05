// src/api/index.js
import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://65.21.111.210:8000/api',
});

api.interceptors.request.use(config => {
  const token = localStorage.getItem('access');   // تأكد أن هذا مفتاح التخزين عندك
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

/**
 * يستدعي لوحة التحكم ثم يعيد نصيحة الأمان فقط
 * @returns {Promise<string>} الـ tip
 */
export function fetchCyberTip() {
  return api.get('/dashboard/')
    .then(res => res.data.security_tip);
}

export default api;

