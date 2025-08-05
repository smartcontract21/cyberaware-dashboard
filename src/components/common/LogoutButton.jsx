export default function LogoutButton() {
  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    window.location.href = '/login';
  };

  return (
    <button
      onClick={handleLogout}
      className="text-red-600 hover:text-red-800"
    >
      تسجيل الخروج
    </button>
  );
}

