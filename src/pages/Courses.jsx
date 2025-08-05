import { useState } from 'react';
import CourseCard from '../components/CourseCard';

export default function Courses() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('الكل');

  const courses = [
    {
      id: 1,
      image: '/images/cyber1.jpg',
      title: 'مقدمة في الأمن السيبراني',
      description: 'تعلم أساسيات الأمن السيبراني بطريقة سهلة ومبسطة.',
      level: 'مبتدئ',
      duration: '45 دقيقة'
    },
    {
      id: 2,
      image: '/images/cyber2.jpg',
      title: 'الهندسة الاجتماعية',
      description: 'فهم طرق الخداع وكيفية الحماية منها.',
      level: 'متوسط',
      duration: '1 ساعة'
    },
    {
      id: 3,
      image: '/images/cyber3.jpg',
      title: 'تحليل الهجمات السيبرانية',
      description: 'تعلم تحليل وفهم الهجمات الإلكترونية.',
      level: 'متقدم',
      duration: '2 ساعة'
    },
  ];

  const filteredCourses = courses.filter(course =>
    (filter === 'الكل' || course.level === filter) &&
    course.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-6">
      <h1 className="text-3xl font-bold text-center text-[#0c2545] dark:text-[#f8fafc] mb-4">
        📚 الدورات التدريبية
      </h1>

      {/* ✅ شريط البحث والتصفية */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 glass p-4 rounded-xl shadow">
        <input
          type="text"
          placeholder="🔍 ابحث عن دورة..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="flex-1 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-[#1a1b3c] dark:text-white"
        />

        <select
          value={filter}
          onChange={e => setFilter(e.target.value)}
          className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 focus:outline-none dark:bg-[#1a1b3c] dark:text-white"
        >
          <option value="الكل">الكل</option>
          <option value="مبتدئ">مبتدئ</option>
          <option value="متوسط">متوسط</option>
          <option value="متقدم">متقدم</option>
        </select>
      </div>

      {/* ✅ بطاقات الدورات */}
      {filteredCourses.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map(course => (
            <CourseCard key={course.id} {...course} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 dark:text-gray-400 mt-4">
          لا توجد دورات مطابقة لبحثك.
        </p>
      )}
    </div>
  );
}

