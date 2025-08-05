// ✅ Sidebar.jsx (مع التحسينات)
import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FiHome, FiBook, FiUsers, FiFlask, FiTarget, FiBarChart2, FiRss, FiAward } from 'react-icons/fi';

export default function Sidebar() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const links = [
    { to: '/dashboard', label: t('الرئيسية'), icon: <FiHome /> },
    { to: '/courses', label: t('الدورات'), icon: <FiBook /> },
    { to: '/trainees', label: t('المتدربون'), icon: <FiUsers /> },
    { to: '/safelab', label: t('مختبر التجارب'), icon: <FiFlask /> },
    { to: '/simulations', label: t('محاكاة التصيد'), icon: <FiTarget /> },
    { to: '/challenge-center', label: t('التحديات الجماعية'), icon: <FiTarget /> },
    { to: '/leaderboard', label: t('لوحة الصدارة'), icon: <FiBarChart2 /> },
    { to: '/smart-analytics', label: t('مؤشرات الأداء'), icon: <FiBarChart2 /> },
    { to: '/cyber-news', label: t('الأخبار'), icon: <FiRss /> },
    { to: '/certificates', label: t('الشهادات'), icon: <FiAward /> },
  ];

  return (
    <div className={`fixed top-0 ${isRTL ? 'right-0' : 'left-0'} h-full w-48 bg-[#0c2545] text-white shadow-lg z-50`}>
      <div className="h-16 flex items-center justify-center text-xl font-bold border-b border-gray-700">
        CyberAware
      </div>
      <nav className="mt-4 px-2">
        {links.map(({ to, label, icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 mb-1 rounded-lg transition-all duration-200 ${
                isActive ? 'bg-[#19335a]' : 'hover:bg-[#132d4c]'
              }`
            }
          >
            <span className="text-lg">{icon}</span>
            <span className={`text-sm ${isRTL ? 'text-right' : 'text-left'}`}>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}

