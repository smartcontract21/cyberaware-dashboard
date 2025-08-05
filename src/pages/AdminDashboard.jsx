// src/pages/AdminDashboard.jsx
import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

// بطاقات الأرقام أعلى الصفحة
const stats = [
  { labelKey: 'trainees',        fallback: 'المتدربون',        value: 85 },
  { labelKey: 'courses',         fallback: 'الدورات',           value: 12 },
  { labelKey: 'certificates',    fallback: 'الشهادات',          value: 47 },
  { labelKey: 'completion_rate', fallback: 'نسبة الإكمال',      value: '74%' },
];

// بيانات الرسم البياني
const chartData = [
  { name: 'يناير',  completed: 20 },
  { name: 'فبراير', completed: 30 },
  { name: 'مارس',   completed: 50 },
  { name: 'أبريل',  completed: 65 },
  { name: 'مايو',   completed: 80 },
];

export default function AdminDashboard() {
  const { t, i18n } = useTranslation();
  const rtl       = i18n.language === 'ar';
  const adminName = localStorage.getItem('name') || '';

  return (
    <section className="px-6 py-8 space-y-10">
      {/* ترحيب */}
      <h2
        className={`text-2xl font-bold text-[#0c2545] ${
          rtl ? 'text-right' : 'text-left'
        }`}
      >
        {rtl ? `👋 مرحبًا ${adminName}` : `👋 Welcome, ${adminName}`}
      </h2>

      {/* بطاقات إحصاء */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map(({ labelKey, fallback, value }, idx) => (
          <div
            key={idx}
            className="flex flex-col items-center bg-white shadow rounded-xl p-6"
          >
            <span className="text-3xl font-extrabold text-[#0c2545]">
              {value}
            </span>
            <span className="mt-1 text-gray-500 text-sm">
              {t(labelKey, fallback)}
            </span>
          </div>
        ))}
      </div>

      {/* مخطط معدل الإكمال */}
      <div className="bg-white shadow rounded-xl p-6 space-y-4">
        <h3 className="text-lg font-bold text-[#0c2545] text-center">
          {rtl ? 'معدل إكمال الدورات' : 'Course Completion Rate'}
        </h3>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData} layout={rtl ? 'vertical' : 'horizontal'}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" reversed={rtl} />
            <YAxis />
            <Tooltip />
            <Bar dataKey="completed" fill="#0c2545" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* جدول أحدث المتدربين */}
      <div className="bg-white shadow rounded-xl p-6 space-y-4">
        <h3 className="text-lg font-bold text-[#0c2545] text-center">
          {rtl ? 'أحدث المتدربين' : 'Newest Trainees'}
        </h3>

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-[#0c2545] border-b">
                <th className="p-2">
                  {rtl ? 'الاسم' : 'Name'}
                </th>
                <th className="p-2">
                  {rtl ? 'البريد الإلكتروني' : 'Email'}
                </th>
                <th className="p-2">
                  {rtl ? 'الحالة' : 'Status'}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t">
                <td className="p-2">أحمد سالم</td>
                <td className="p-2">ahmed@example.com</td>
                <td className="p-2 text-green-600 font-bold">
                  {rtl ? 'نشط' : 'Active'}
                </td>
              </tr>
              <tr className="border-t">
                <td className="p-2">نورة علي</td>
                <td className="p-2">noura@example.com</td>
                <td className="p-2 text-yellow-600 font-bold">
                  {rtl ? 'قيد التفعيل' : 'Pending'}
                </td>
              </tr>
              <tr className="border-t">
                <td className="p-2">سعيد فهد</td>
                <td className="p-2">saeed@example.com</td>
                <td className="p-2 text-red-600 font-bold">
                  {rtl ? 'موقوف' : 'Suspended'}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

