import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  FiHome,
  FiBookOpen,
  FiCode,
  FiFlag,
  FiBell,
  FiAward,
  FiUser,
  FiLogOut,
  FiMenu,
  FiX,
} from 'react-icons/fi';
import { LanguageContext } from '../../context/LanguageContext';

export default function Topbar({ menuOpen, setMenuOpen }) {
  const { language, toggleLanguage } = React.useContext(LanguageContext);
  const rtl      = language === 'ar';
  const role     = localStorage.getItem('role') || 'trainee';
  const username = localStorage.getItem('name') || (rtl ? 'مستخدم' : 'User');

  const links = [
    { to: '/dashboard',    icon: <FiHome />,    label: rtl ? 'الرئيسية' : 'Home' },
    { to: '/training-courses', icon: <FiBookOpen />, label: rtl ? 'الدورات' : 'Courses' },
    { to: '/simulations',  icon: <FiCode />,    label: rtl ? 'المختبر' : 'Lab' },
    { to: '/challenge-center', icon: <FiFlag />,    label: rtl ? 'التحديات' : 'Challenges' },
    { to: '/leaderboard',  icon: <FiAward />,   label: rtl ? 'التصنيف' : 'Leaderboard' },
    { to: '/news',         icon: <FiBell />,    label: rtl ? 'الأخبار' : 'News' },
    { to: '/certificates', icon: <FiAward />,   label: rtl ? 'الشهادات' : 'Certificates' },
  ];

  return (
    <header className="flex items-center justify-between bg-indigo-800 p-4 text-white">
      <button
        className="md:hidden p-2"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
      </button>

      <nav className={`flex-1 space-x-4 hidden md:flex ${rtl ? 'justify-end' : ''}`}>
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            className="flex items-center gap-1 hover:underline"
            activeClassName="underline font-semibold"
          >
            {l.icon}<span>{l.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="flex items-center gap-4">
        <button
          onClick={toggleLanguage}
          className="px-2 py-1 border rounded hover:bg-indigo-700"
        >
          {rtl ? 'EN' : 'ع'}
        </button>

        <div className="flex items-center gap-2">
          <FiUser size={20}/>
          <span>{username}</span>
        </div>

        <button className="p-2 hover:bg-indigo-700">
          <FiLogOut size={20}/>
        </button>
      </div>
    </header>
  );
}

