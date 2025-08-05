// src/App.jsx

import React, { Suspense, useContext } from 'react';
import { useLocation } from 'react-router-dom';
import Topbar from './components/layout/Topbar';
import Sidebar from './components/layout/Sidebar';
import AppRoutes from './routes/AppRoutes';
import { LanguageContext } from './context/LanguageContext';

const SIDEBAR_WIDTH = 256;

function LoadingSpinner() {
  return (
    <div className="flex justify-center items-center h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500" />
    </div>
  );
}

export default function App() {
  const location = useLocation();
  const { language } = useContext(LanguageContext);
  const rtl = language === 'ar';
  const isLoginPage = location.pathname === '/login';
  const role = localStorage.getItem('role') || 'trainee';

  const showSidebar = role === 'admin' && !isLoginPage;

  // When sidebar is shown, shift the main content
  const mainStyle = showSidebar
    ? rtl
      ? { marginRight: SIDEBAR_WIDTH }
      : { marginLeft: SIDEBAR_WIDTH }
    : {};

  return (
    <div
      className="min-h-screen flex flex-col bg-indigo-900"
      dir={rtl ? 'rtl' : 'ltr'}
    >
      {!isLoginPage && <Topbar />}

      <div className="flex-1 flex min-h-screen">
        {showSidebar && <Sidebar />}

        <main
          className="flex-1 p-4 md:p-6 transition-all duration-300"
          style={mainStyle}
        >
          <Suspense fallback={<LoadingSpinner />}>
            <AppRoutes />
          </Suspense>
        </main>
      </div>
    </div>
  );
}

