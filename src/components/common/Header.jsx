import { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';
import { FiUser, FiGlobe } from 'react-icons/fi';

export default function Header() {
  const context = useContext(LanguageContext);

  // ✅ حلول آمنة للقيم
  const language = context?.language || 'ar';
  const setLanguage = context?.setLanguage || (() => {});

  const toggleLanguage = () => {
    setLanguage(language === 'ar' ? 'en' : 'ar');
  };

  return (
    <header className="glass flex justify-between items-center p-4 shadow-md sticky top-0 z-50">
      <h2 className="text-xl font-bold text-[#0c2545] dark:text-[#f8fafc]">
        {language === 'ar' ? '👋 مرحبًا بك في لوحة التحكم' : '👋 Welcome to Dashboard'}
      </h2>
      <div className="flex items-center gap-3">
        <button onClick={toggleLanguage} className="btn-secondary flex items-center gap-2">
          <FiGlobe className="text-lg" />
          {language === 'ar' ? 'English' : 'العربية'}
        </button>
        <div className="flex items-center gap-2 btn-secondary cursor-pointer">
          <FiUser className="text-xl" />
          <span className="hidden sm:inline">{language === 'ar' ? 'ملفي' : 'Profile'}</span>
        </div>
      </div>
    </header>
  );
}

