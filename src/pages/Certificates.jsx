import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Certificates() {
  // يمكنك تغيير هذا للـ "admin" لتجربة تصميم المدير
  const [userType] = useState('admin'); // "admin" أو "trainee"

  // بيانات تجريبية
  const trainees = [
    { id: 1, name: 'أحمد خالد', certificates: 4 },
    { id: 2, name: 'سارة العلي', certificates: 3 },
    { id: 3, name: 'بابكر يوسف', certificates: 5 },
  ];

  const myCertificates = [
    { id: 1, title: 'مقدمة في الأمن السيبراني', issueDate: '2025-06-01', serial: 'CERT-001' },
    { id: 2, title: 'الهندسة الاجتماعية', issueDate: '2025-06-10', serial: 'CERT-002' },
    { id: 3, title: 'تحليل الهجمات', issueDate: '2025-06-15', serial: 'CERT-003' },
  ];

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-8">
      <h1 className="text-3xl font-bold text-right text-[#0c2545] dark:text-[#f8fafc]">📜 الشهادات</h1>

      {userType === 'admin' ? (
        <>
          <p className="text-right text-gray-700 dark:text-gray-300 mb-4">
            قائمة المتدربين في شركتك وعدد الشهادات الصادرة لهم.
          </p>
          <div className="overflow-x-auto glass">
            <table className="min-w-full text-right">
              <thead>
                <tr className="bg-[#0c2545] dark:bg-[#1a1b3c] text-white">
                  <th className="py-3 px-4">#</th>
                  <th className="py-3 px-4">اسم المتدرب</th>
                  <th className="py-3 px-4">عدد الشهادات</th>
                  <th className="py-3 px-4">تفاصيل</th>
                </tr>
              </thead>
              <tbody>
                {trainees.map((t, idx) => (
                  <tr key={t.id} className="hover:bg-gray-50 dark:hover:bg-[#ffffff10] border-b">
                    <td className="py-3 px-4">{idx + 1}</td>
                    <td className="py-3 px-4">{t.name}</td>
                    <td className="py-3 px-4">{t.certificates}</td>
                    <td className="py-3 px-4">
                      <Link
                        to={`/trainees/${t.id}`}
                        className="bg-[#0c2545] hover:bg-[#173b6c] dark:bg-[#3b82f6] dark:hover:bg-[#60a5fa] text-white px-3 py-1 rounded transition"
                      >
                        عرض التفاصيل
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <>
          <p className="text-right text-gray-700 dark:text-gray-300 mb-4">
            هذه شهاداتك التي حصلت عليها بعد إتمام الدورات التدريبية.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {myCertificates.map(cert => (
              <div key={cert.id} className="glass p-5 space-y-3 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-[#0c2545] dark:text-[#f8fafc]">{cert.title}</h3>
                  <p className="text-sm text-gray-700 dark:text-gray-300 mb-1">تاريخ الإصدار: {cert.issueDate}</p>
                  <p className="text-sm text-gray-700 dark:text-gray-300">رقم الشهادة: {cert.serial}</p>
                </div>
                <button className="mt-4 bg-[#0c2545] hover:bg-[#173b6c] dark:bg-[#3b82f6] dark:hover:bg-[#60a5fa] text-white px-4 py-2 rounded transition">
                  عرض الشهادة
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

