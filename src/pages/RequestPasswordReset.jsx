// src/pages/RequestPasswordReset.jsx
import { useState } from 'react';
import axios from 'axios';

const RequestPasswordReset = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      const res = await axios.post('http://65.21.111.210:8000/api/request-password-reset/', { email });
      setMessage(res.data.detail);
    } catch (err) {
      setMessage(err.response?.data?.detail || 'حدث خطأ.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f1f5f9] p-4">
      <form onSubmit={handleSubmit} className="bg-white shadow-md p-6 rounded max-w-md w-full space-y-4">
        <h2 className="text-2xl font-bold text-center text-[#0f172a]">🔑 إعادة تعيين كلمة المرور</h2>
        <input
          type="email"
          placeholder="أدخل بريدك الإلكتروني"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border border-gray-300 p-2 rounded"
          required
        />
        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
          إرسال رابط إعادة التعيين
        </button>
        {message && <p className="text-center text-sm text-gray-600">{message}</p>}
      </form>
    </div>
  );
};

export default RequestPasswordReset;

