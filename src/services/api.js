// src/api/axios.js
import axios from 'axios';
import { refreshAccessToken } from '../utils/tokenUtils';

const api = axios.create({
  baseURL: 'http://65.21.111.210:8000/api/',
});

// يُرفق التوكن قبل كل طلب
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// يحاول تحديث التوكن إذا تلقّى 401
api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;
    if (error.response?.status === 401 && !original._retry) {
      original._retry = true;
      const newToken = await refreshAccessToken();
      if (newToken) {
        original.headers.Authorization = `Bearer ${newToken}`;
        return api(original);
      }
    }
    return Promise.reject(error);
  }
);

export default api;

