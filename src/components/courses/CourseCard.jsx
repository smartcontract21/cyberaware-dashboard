import { Link } from 'react-router-dom';

export default function CourseCard({ id, image, title, description, level, duration }) {
  return (
    <div className="glass rounded-xl shadow-lg p-4 space-y-4 transform transition hover:scale-105">
      <img
        src={image}
        alt={title}
        className="rounded-lg h-40 w-full object-cover shadow"
      />
      <div className="space-y-2">
        <h3 className="text-xl font-bold text-[#0c2545] dark:text-[#f8fafc]">{title}</h3>
        <p className="text-gray-700 dark:text-gray-300">{description}</p>
        <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400">
          <span>🎯 {level}</span>
          <span>⏱️ {duration}</span>
        </div>
      </div>
      <Link
        to={`/course/${id}`}
        className="btn-primary w-full text-center mt-2 inline-block"
      >
        👁️ عرض التفاصيل
      </Link>
    </div>
  );
}

