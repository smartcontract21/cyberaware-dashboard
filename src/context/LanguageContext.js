import React, { createContext, useState, useEffect } from 'react';
import i18n from '../i18n'; // تأكد أن ملف i18n موجود ومفعّل بشكل صحيح

export const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('ar');

  // تحميل اللغة من localStorage عند بدء التشغيل
  useEffect(() => {
    const savedLang = localStorage.getItem('lang') || 'ar';
    setLanguage(savedLang);
    i18n.changeLanguage(savedLang);
    document.documentElement.lang = savedLang;
    document.documentElement.dir = savedLang === 'ar' ? 'rtl' : 'ltr';
  }, []);

  // تغيير اللغة وتحديث i18n و localStorage
  const toggleLanguage = () => {
    const newLang = language === 'ar' ? 'en' : 'ar';
    setLanguage(newLang);
    i18n.changeLanguage(newLang);
    localStorage.setItem('lang', newLang);
    document.documentElement.lang = newLang;
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

