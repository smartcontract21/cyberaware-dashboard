import { Link, useParams } from 'react-router-dom';

export default function CourseDetails() {
  const { id } = useParams();

  // مثال ثابت – يمكن ربطه بالـ API لاحقًا
  const course = {
    id,
    title: 'مقدمة في الأمن السيبراني',
    description: 'دورة شاملة تعلمك أساسيات الأمن السيبراني بلغة سهلة ومبسطة.',
    level: 'مبتدئ',
    duration: '45 دقيقة',
    image: '/images/cyber1.jpg',
    introVideo: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    units: [
      'مقدمة في الأمن السيبراني',
      'المفاهيم الأساسية',
      'الهجمات الشائعة',
      'طرق الحماية',
      'الملخص والاختبار'
    ]
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* صورة الغلاف / الفيديو */}
      <div className="glass rounded-xl overflow-hidden shadow-lg">
        <img src={course.image} alt={course.title} className="w-full h-64 object-cover" />
      </div>

      {/* التفاصيل الأساسية */}
      <div className="glass rounded-xl p-6 shadow space-y-3">
        <h1 className="text-3xl font-bold text-[#0c2545] dark:text-[#f8fafc]">{course.title}</h1>
        <p className="text-gray-700 dark:text-gray-300">{course.description}</p>
        <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
          <span>🎯 {course.level}</span>
          <span>⏱️ {course.duration}</span>
        </div>
      </div>

      {/* قائمة الوحدات */}
      <div className="glass rounded-xl p-6 shadow space-y-4">
        <h2 className="text-2xl font-bold text-[#0c2545] dark:text-[#f8fafc]">📜 وحدات الدورة</h2>
        <ul className="list-disc pl-6 space-y-1">
          {course.units.map((unit, idx) => (
            <li key={idx} className="text-gray-700 dark:text-gray-300">
              {unit}
            </li>
          ))}
        </ul>
        <Link
          to={`/course/${id}/content`}
          className="btn-primary mt-4 inline-block text-center"
        >
          🚀 ابدأ الدورة
        </Link>
      </div>
    </div>
  );
}

