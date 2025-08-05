import React, { useContext } from 'react';
import { UserContext } from '../context/UserContext';
import { LanguageContext } from '../context/LanguageContext';

const Profile = () => {
  const { user } = useContext(UserContext);
  const { language, toggleLanguage } = useContext(LanguageContext);

  const isStaff = user?.role !== 'trainee';

  return (
    <div dir={language === 'ar' ? 'rtl' : 'ltr'} className="max-w-5xl mx-auto p-6 bg-white rounded-xl shadow-md">
      <h2 className="text-3xl font-bold text-[#0c2545] mb-8 border-b pb-2">
        {language === 'ar' ? 'الملف الشخصي' : 'User Profile'}
      </h2>

      {/* 🧑 بيانات المستخدم */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <div>
          <h4 className="font-semibold text-gray-700">{language === 'ar' ? 'الاسم الكامل' : 'Full Name'}</h4>
          <p className="text-gray-800">{user?.name || '-'}</p>
        </div>
        <div>
          <h4 className="font-semibold text-gray-700">{language === 'ar' ? 'البريد الإلكتروني' : 'Email'}</h4>
          <p className="text-gray-800">{user?.email || '-'}</p>
        </div>
        <div>
          <h4 className="font-semibold text-gray-700">{language === 'ar' ? 'الدور' : 'Role'}</h4>
          <p className="text-gray-800">
            {user?.role === 'trainee'
              ? language === 'ar' ? 'متدرب' : 'Trainee'
              : language === 'ar' ? 'مسؤول شركة' : 'Staff'}
          </p>
        </div>
      </div>

      {/* 📜 الشهادات */}
      <div className="mb-10">
        <h4 className="text-xl font-semibold text-[#0c2545] mb-4">
          {language === 'ar' ? 'الشهادات المكتسبة' : 'Earned Certificates'}
        </h4>
        <ul className="list-disc pl-6 text-gray-700 space-y-1">
          <li>Cybersecurity Basics – 2024</li>
          <li>Phishing Awareness Simulation – 2024</li>
          <li>Data Protection Fundamentals – 2023</li>
        </ul>
      </div>

      {/* 📊 تحليلات الأداء (للمسؤول فقط) */}
      {isStaff && (
        <div className="mb-10">
          <h4 className="text-xl font-semibold text-[#0c2545] mb-2">
            {language === 'ar' ? 'تحليلات الأداء' : 'Performance Insights'}
          </h4>
          <p className="text-gray-600">
            {language === 'ar'
              ? 'يمكنك الإطلاع على تقارير مستوى وعي الموظفين من خلال صفحة مؤشرات الأداء.'
              : 'You can view employee awareness reports via the Smart Analytics page.'}
          </p>
        </div>
      )}

      {/* ⚙️ إعدادات الحساب */}
      <div className="mb-6">
        <h4 className="text-xl font-semibold text-[#0c2545] mb-4">
          {language === 'ar' ? 'إعدادات الحساب' : 'Account Settings'}
        </h4>

        <div className="flex items-center gap-4 mb-4">
          <span className="text-gray-700">
            {language === 'ar' ? 'اللغة الحالية:' : 'Current Language:'}
          </span>
          <span className="font-bold">{language === 'ar' ? 'العربية 🇸🇦' : 'English 🇺🇸'}</span>
          <button
            onClick={toggleLanguage}
            className="ml-2 px-3 py-1 rounded bg-[#0c2545] text-white hover:bg-[#17335d] transition text-sm"
          >
            {language === 'ar' ? 'تبديل إلى الإنجليزية' : 'Switch to Arabic'}
          </button>
        </div>

        <button
          disabled
          className="mt-2 px-4 py-2 bg-gray-200 text-gray-500 rounded cursor-not-allowed text-sm"
        >
          {language === 'ar' ? 'تحديث البيانات (قريبًا)' : 'Update Info (coming soon)'}
        </button>
      </div>
    </div>
  );
};

export default Profile;

