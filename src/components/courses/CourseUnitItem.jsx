// components/CourseUnitItem.jsx
import { FiVideo, FiCheckCircle } from 'react-icons/fi';

export default function CourseUnitItem({ title, duration, completed }) {
  return (
    <div className={`flex items-center justify-between p-4 rounded-lg mb-3 border ${completed ? 'bg-green-50 border-green-300' : 'bg-white border-gray-200'} hover:shadow transition`}>
      <div className="flex items-center gap-3">
        <FiVideo className={`text-xl ${completed ? 'text-green-500' : 'text-[#173b6c]'}`} />
        <div>
          <h4 className="text-lg font-semibold text-[#0c2545]">{title}</h4>
          <p className="text-sm text-gray-600">{duration}</p>
        </div>
      </div>
      {completed && <FiCheckCircle className="text-green-500 text-xl" />}
    </div>
  );
}

