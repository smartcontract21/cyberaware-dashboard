import React, { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';
import { MdLanguage } from 'react-icons/md';

const FixedLanguageSwitcher = () => {
  const { language, setLanguage } = useContext(LanguageContext);

  const toggleLanguage = () => {
    setLanguage(language === 'ar' ? 'en' : 'ar');
  };

  return (
    <div
      className={`fixed top-4 ${
        language === 'ar' ? 'right-4' : 'left-4'
      } z-50`}
    >
      <button
        onClick={toggleLanguage}
        className="flex items-center gap-1 text-sm font-medium bg-white text-[#0c2545] px-3 py-1.5 rounded-full shadow hover:bg-gray-100 transition"
        title={language === 'ar' ? 'تبديل اللغة' : 'Switch Language'}
      >
        <MdLanguage className="text-base" />
        {language === 'ar' ? 'English' : 'العربية'}
      </button>
    </div>
  );
};

export default FixedLanguageSwitcher;

