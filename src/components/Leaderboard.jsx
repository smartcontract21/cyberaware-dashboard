import { useTranslation } from 'react-i18next';
import { Trophy } from 'lucide-react';

export default function Leaderboard({ data = [] }) {
  const { t } = useTranslation();
  
  if (!data.length) return (
    <div className="bg-white rounded-xl shadow-md p-4 flex flex-col items-center justify-center h-64">
      <Trophy className="text-gray-300 mb-2" size={40} />
      <p className="text-gray-500">{t('no_leaderboard_data')}</p>
    </div>
  );

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <div className="bg-gradient-to-r from-indigo-600 to-indigo-500 p-4">
        <h3 className="font-semibold text-white text-center">
          {t('leaderboard')}
        </h3>
      </div>
      <ul className="divide-y divide-gray-100">
        {data.map((u, idx) => (
          <li 
            key={u.name} 
            className="flex items-center justify-between p-3 hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium
                              ${idx < 3 ? 'bg-indigo-100 text-indigo-600' : 'bg-gray-100 text-gray-600'}`}>
                {idx + 1}
              </span>
              <span className="font-medium">{u.name}</span>
            </div>
            <span className="text-indigo-600 font-semibold">{u.pts} {t('points')}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
