import React, { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';

const LanguageSwitcher = ({ className = '' }) => {
  const { language, toggleLanguage } = useContext(LanguageContext);

  const flag = language === 'ar' ? '🇺🇸' : '🇸🇦';

  return (
    <button
      onClick={toggleLanguage}
      className={`text-2xl px-2 py-1 transition hover:scale-110 ${className}`}
      title={language === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
    >
      {flag}
    </button>
  );
};

export default LanguageSwitcher;

