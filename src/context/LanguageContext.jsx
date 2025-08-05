import React, { createContext, useState, useEffect } from 'react';
import i18n from '../i18n';

export const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguageState] = useState('ar');

  const setLanguage = (lang) => {
    setLanguageState(lang);
    i18n.changeLanguage(lang); // ✅ تغيير اللغة فعليًا في i18n
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'; // ✅ دعم RTL
  };

  // تهيئة RTL عند بدء التطبيق
  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    i18n.changeLanguage(language);
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

