// pages/TraineeDetails.jsx
import { useParams } from 'react-router-dom';
import { FiAward, FiBookOpen, FiPlayCircle } from 'react-icons/fi';

export default function TraineeDetails() {
  const { id } = useParams();

  // بيانات تجريبية
  const trainee = {
    name: 'أحمد خالد',
    company: 'TechCorp',
    profileImage: '/images/avatar.png',
    stats: {
      completedCourses: 5,
      certificates: 4,
      ongoingCourses: 2
    },
    certificates: [
      { id: 1, title: 'مقدمة في الأمن السيبراني', date: '2025-06-01' },
      { id: 2, title: 'الهندسة الاجتماعية', date: '2025-06-10' },
      { id: 3, title: 'تحليل الهجمات', date: '2025-06-15' },
      { id: 4, title: 'حماية البريد الإلكتروني', date: '2025-06-20' }
    ],
    ongoingCourses: [
      { id: 1, title: 'مقدمة في الخصوصية الرقمية', progress: 50 },
      { id: 2, title: 'تقييم الثغرات الأمنية', progress: 30 }
    ]
  };

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-8">

      {/* Header Card */}
      <div className="glass flex flex-col sm:flex-row items-center gap-6 p-6">
        <img
          src={trainee.profileImage}
          alt={trainee.name}
          className="w-24 h-24 rounded-full object-cover border-4 border-[#0c2545]"
        />
        <div className="text-right">
          <h1 className="text-3xl font-bold text-[#0c2545] dark:text-[#f8fafc] mb-1">{trainee.name}</h1>
          <p className="text-gray-700 dark:text-gray-300">الشركة: {trainee.company}</p>
        </div>
      </div>

      {/* إحصائيات */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
        <div className="glass p-4 shadow hover:shadow-lg transition">
          <FiBookOpen className="text-3xl mx-auto text-[#0c2545] dark:text-[#f8fafc] mb-2" />
          <h3 className="text-xl font-bold text-[#0c2545] dark:text-[#f8fafc]">{trainee.stats.completedCourses}</h3>
          <p className="text-gray-700 dark:text-gray-300">دورات مكتملة</p>
        </div>
        <div className="glass p-4 shadow hover:shadow-lg transition">
          <FiAward className="text-3xl mx-auto text-[#0c2545] dark:text-[#f8fafc] mb-2" />
          <h3 className="text-xl font-bold text-[#0c2545] dark:text-[#f8fafc]">{trainee.stats.certificates}</h3>
          <p className="text-gray-700 dark:text-gray-300">الشهادات</p>
        </div>
        <div className="glass p-4 shadow hover:shadow-lg transition">
          <FiPlayCircle className="text-3xl mx-auto text-[#0c2545] dark:text-[#f8fafc] mb-2" />
          <h3 className="text-xl font-bold text-[#0c2545] dark:text-[#f8fafc]">{trainee.stats.ongoingCourses}</h3>
          <p className="text-gray-700 dark:text-gray-300">دورات جارية</p>
        </div>
      </div>

      {/* قائمة الشهادات */}
      <div>
        <h2 className="text-2xl font-bold text-right text-[#0c2545] dark:text-[#f8fafc] mb-4">📜 الشهادات الصادرة</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {trainee.certificates.map(cert => (
            <div
              key={cert.id}
              className="glass p-5 flex flex-col justify-between shadow hover:shadow-lg transition"
            >
              <div>
                <h3 className="text-lg font-semibold text-[#0c2545] dark:text-[#f8fafc]">{cert.title}</h3>
                <p className="text-gray-700 dark:text-gray-300">تاريخ الإصدار: {cert.date}</p>
              </div>
              <button className="mt-4 bg-[#0c2545] hover:bg-[#173b6c] dark:bg-[#3b82f6] dark:hover:bg-[#60a5fa] text-white font-semibold py-2 rounded transition">
                عرض الشهادة
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* قائمة الدورات الجارية */}
      <div>
        <h2 className="text-2xl font-bold text-right text-[#0c2545] dark:text-[#f8fafc] mb-4">📚 الدورات الجارية</h2>
        <div className="space-y-4">
          {trainee.ongoingCourses.map(course => (
            <div key={course.id} className="glass p-5 shadow hover:shadow-lg transition">
              <h3 className="text-lg font-semibold text-[#0c2545] dark:text-[#f8fafc] mb-2">{course.title}</h3>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                <div
                  className="bg-[#0c2545] dark:bg-[#3b82f6] h-3 rounded-full transition-all"
                  style={{ width: `${course.progress}%` }}
                />
              </div>
              <p className="text-sm text-[#173b6c] dark:text-blue-300 mt-1">{course.progress}% مكتملة</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

