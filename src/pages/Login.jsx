import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { LanguageContext } from '../context/LanguageContext';
import { useNavigate } from 'react-router-dom';
import { FiMail, FiLock } from 'react-icons/fi';

import logo from '../assets/cyberlogo.jpg';
import illus from '../assets/login.dash.jpg';

export default function Login() {
  const { t, i18n }           = useTranslation();
  const { language, setLanguage } = useContext(LanguageContext);
  const navigate               = useNavigate();

  const [email, setEmail]      = useState('');
  const [pass , setPass ]      = useState('');

  const rtl                    = language === 'ar';
  const order                  = rtl ? 'md:flex-row-reverse' : 'md:flex-row';

  const submit = e => {
    e.preventDefault();
    // TODO: استدعاء API
    navigate('/dashboard');
  };

  /* مكوّن شريحة اللغة */
  const LangToggle = () => (
    <div className="mx-auto mt-8 bg-gray-200 rounded-full p-[2px] w-32 flex">
      <button
        onClick={() => { setLanguage('ar'); i18n.changeLanguage('ar'); }}
        className={`flex-1 py-1 rounded-full text-sm ${rtl ? 'bg-white shadow' : ''}`}
      >
        عربي
      </button>
      <button
        onClick={() => { setLanguage('en'); i18n.changeLanguage('en'); }}
        className={`flex-1 py-1 rounded-full text-sm ${!rtl ? 'bg-white shadow' : ''}`}
      >
        English
      </button>
    </div>
  );

  return (
    <div dir={rtl ? 'rtl' : 'ltr'} className="min-h-screen flex items-center justify-center bg-white">
      <div className={`w-full max-w-6xl flex flex-col ${order} rounded-xl overflow-hidden shadow-[0_8px_40px_rgba(0,0,0,0.06)]`}>

        {/* الصورة */}
        <div className="hidden md:block w-1/2 bg-gray-50">
          <img src={illus} alt="illustration" className="w-full h-full object-cover" />
        </div>

        {/* النموذج */}
        <div className="w-full md:w-1/2 flex flex-col justify-center px-10 py-12">
          <img src={logo} alt="logo" className="h-14 mx-auto mb-8" />

          <h2 className="text-2xl font-bold text-center mb-8 text-[#0c2545]">
            {t('login_title')}
          </h2>

          <form onSubmit={submit} className="space-y-4">

            {/* بريد */}
            <div className="relative">
              <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                placeholder={t('email')}
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full border border-gray-300 rounded-lg pl-11 pr-4 py-2 focus:outline-none focus:ring"
              />
            </div>

            {/* كلمة المرور */}
            <div className="relative">
              <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="password"
                placeholder={t('password')}
                value={pass}
                onChange={e => setPass(e.target.value)}
                className="w-full border border-gray-300 rounded-lg pl-11 pr-4 py-2 focus:outline-none focus:ring"
              />
            </div>

            {/* زر دخول */}
            <button
              type="submit"
              className="w-full bg-[#0c2545] hover:bg-[#102d59] text-white py-2 rounded-lg font-semibold transform hover:-translate-y-0.5 hover:shadow-md transition"
            >
              {t('login')}
            </button>
          </form>

          <div className="mt-4 text-center">
            <a href="/reset-password" className="text-sm text-gray-600 hover:underline">
              {t('forgot_password')}
            </a>
          </div>

          {/* مفتاح اللغة */}
          <LangToggle />
        </div>
      </div>
    </div>
  );
}

