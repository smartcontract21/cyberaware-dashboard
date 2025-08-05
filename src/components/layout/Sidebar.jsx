import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  FiHome,
  FiUsers,
  FiAward,
  FiSettings,
  FiShield,
  FiChevronLeft,
  FiChevronRight,
} from 'react-icons/fi';
import { LanguageContext } from '../../context/LanguageContext';
import { SIDEBAR_WIDTH, HEADER_HEIGHT } from '../../constants/layout';

export default function Sidebar({ collapsed, toggle }) {
  const { language } = React.useContext(LanguageContext);
  const rtl          = language === 'ar';
  const loc          = useLocation();
  const role         = localStorage.getItem('role') || 'trainee';
  const name         = localStorage.getItem('name') || (rtl ? 'المستخدم' : 'User');

  const isActive = (path) => loc.pathname === path;
  const wClass   = collapsed ? 'w-16' : 'w-64';
  const sideProp = rtl ? 'right' : 'left';

  return (
    <aside
      className={`
        fixed top-${HEADER_HEIGHT} h-[calc(100vh-${HEADER_HEIGHT}px)]
        bg-indigo-900 text-white z-40 ${wClass} transition-width duration-300
      `}
      style={{ [sideProp]: 0 }}
    >
      <button
        onClick={toggle}
        className={`
          absolute top-1/2 transform -translate-y-1/2
          ${rtl ? 'left-[-14px]' : 'right-[-14px]'}
          bg-indigo-900 p-2 rounded-full shadow-lg
        `}
      >
        {rtl
          ? (collapsed ? <FiChevronLeft /> : <FiChevronRight />)
          : (collapsed ? <FiChevronRight /> : <FiChevronLeft />)
        }
      </button>

      <div className="px-4 py-5 border-b border-indigo-700 text-center">
        <h3 className="truncate font-semibold">{name}</h3>
        {!collapsed && (
          <p className="text-sm text-indigo-300 mt-1">
            {role === 'admin'
              ? (rtl ? 'مدير' : 'Admin')
              : (rtl ? 'متدرب' : 'Trainee')}
          </p>
        )}
      </div>

      <nav className="mt-4 space-y-1 px-2">
        <NavItem to="/dashboard"    icon={<FiHome />}    label={rtl ? 'الرئيسية'  : 'Home'}         active={isActive('/dashboard')} collapsed={collapsed} />
        <NavItem to="/certificates" icon={<FiAward />}   label={rtl ? 'الشهادات'  : 'Certificates'} active={isActive('/certificates')} collapsed={collapsed} />
        {role === 'admin' && (
          <>
            <NavItem to="/trainees"    icon={<FiUsers />}   label={rtl ? 'المتدربون' : 'Trainees'}    active={isActive('/trainees')} collapsed={collapsed} />
            <NavItem to="/simulations" icon={<FiShield />}  label={rtl ? 'اختبارات'  : 'Simulations'} active={isActive('/simulations')} collapsed={collapsed} />
          </>
        )}
        <NavItem to="/settings"     icon={<FiSettings />} label={rtl ? 'الإعدادات' : 'Settings'}     active={isActive('/settings')} collapsed={collapsed} />
      </nav>
    </aside>
  );
}

function NavItem({ to, icon, label, active, collapsed }) {
  return (
    <Link
      to={to}
      className={`
        flex items-center gap-3 px-3 py-2 rounded-md transition
        ${active
          ? 'bg-indigo-700 text-white'
          : 'text-indigo-200 hover:bg-indigo-800'}
      `}
    >
      {icon}
      {!collapsed && <span>{label}</span>}
    </Link>
  );
}


