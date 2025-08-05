import { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function Register() {
  const [formData, setFormData] = useState({
    email: '',
    invite_code: '',
    password: '',
  });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    try {
      const response = await axios.post('http://65.21.111.210:8000/api/register-from-invite/', formData);
      setSuccess(response.data.detail);
    } catch (err) {
      if (err.response && err.response.data) {
        setError(err.response.data.detail || 'حدث خطأ ما');
      } else {
        setError('فشل في الاتصال بالخادم');
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 relative">
      <div className="absolute top-5 left-5">
        <button className="px-3 py-1 bg-white border rounded shadow">EN</button>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md space-y-4 text-right"
      >
        <h2 className="text-2xl font-bold text-center text-[#0c2545]">إنشاء حساب جديد</h2>

        {error && <p className="text-red-600 text-center">❌ {error}</p>}
        {success && <p className="text-green-600 text-center">✅ {success}</p>}

        <div>
          <label className="block mb-1">البريد الإلكتروني</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-2 border rounded focus:outline-none focus:ring"
            required
          />
        </div>

        <div>
          <label className="block mb-1">رمز الدعوة</label>
          <input
            type="text"
            name="invite_code"
            value={formData.invite_code}
            onChange={handleChange}
            className="w-full p-2 border rounded focus:outline-none focus:ring"
            required
          />
        </div>

        <div>
          <label className="block mb-1">كلمة المرور</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="w-full p-2 border rounded focus:outline-none focus:ring"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-[#0c2545] text-white py-2 rounded hover:bg-blue-900"
        >
          إنشاء الحساب
        </button>

        <div className="text-center pt-2">
          <span>هل لديك حساب؟ </span>
          <Link to="/login" className="text-blue-600 hover:underline">
            تسجيل الدخول
          </Link>
        </div>
      </form>
    </div>
  );
}

