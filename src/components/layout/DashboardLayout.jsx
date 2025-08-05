import { Outlet, NavLink } from 'react-router-dom';

export default function DashboardLayout() {
  return (
    <div className="h-screen flex flex-col overflow-hidden">
      {/* رأس ثابت */}
      <header className="h-16 bg-navy text-white flex items-center px-6 justify-between flex-shrink-0">
        <span className="font-bold">CyberAware</span>
        
        <nav className="hidden md:flex gap-6 text-sm">
          <NavLink 
            to="/"
            className={({isActive}) => isActive ? 'text-yellow-400' : 'hover:text-gray-300'}
          >
            الرئيسية
          </NavLink>
          <NavLink 
            to="/news"
            className={({isActive}) => isActive ? 'text-yellow-400' : 'hover:text-gray-300'}
          >
            الأخبار
          </NavLink>
        </nav>
      </header>

      {/* منطقة المحتوى */}
      <main className="flex-1 overflow-hidden">
        <div className="h-full overflow-y-auto">
          <div className="max-w-7xl mx-auto px-4 py-2 w-full">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
}

