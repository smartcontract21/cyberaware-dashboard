import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);
    setError(null);

    try {
      const response = await axios.post("http://65.21.111.210:8000/api/request-password-reset/", {
        email,
      });
      setMessage(response.data.detail);
    } catch (err) {
      setError(err.response?.data?.detail || "حدث خطأ ما. حاول لاحقًا.");
    }
  };

  return (
    <div className="min-h-screen bg-cover bg-center flex items-center justify-center" style={{ backgroundImage: "url('/images/default1-course.jpg')" }}>
      <div className="bg-white bg-opacity-90 p-8 rounded-2xl shadow-lg max-w-md w-full">
        <h2 className="text-2xl font-bold mb-6 text-center text-[#0c2545]">🔐 إعادة تعيين كلمة المرور</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              البريد الإلكتروني
            </label>
            <input
              type="email"
              id="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 p-2 w-full border rounded-md focus:ring focus:ring-blue-200"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 px-4 bg-[#0c2545] text-white rounded-md hover:bg-blue-900 transition"
          >
            إرسال رابط إعادة التعيين
          </button>

          {message && <p className="text-green-600 text-center">{message}</p>}
          {error && <p className="text-red-600 text-center">{error}</p>}
        </form>

        <div className="mt-4 text-center">
          <button onClick={() => navigate("/login")} className="text-sm text-blue-700 hover:underline">
            🔙 العودة إلى تسجيل الدخول
          </button>
        </div>
      </div>
    </div>
  );
}

