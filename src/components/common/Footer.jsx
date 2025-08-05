import { useLanguage } from '../hooks/useLanguage';

export default function Footer() {
  const { language } = useLanguage();
  return (
    <footer className="glass p-4 text-center text-sm mt-8">
      {language === 'ar'
        ? '© 2024 جميع الحقوق محفوظة لمنصة CyberAware'
        : '© 2024 All rights reserved to CyberAware Platform'}
    </footer>
  );
}

