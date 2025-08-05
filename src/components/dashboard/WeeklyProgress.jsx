import { ResponsiveContainer, AreaChart, Area, XAxis, Tooltip, YAxis, CartesianGrid } from 'recharts';
import { useTranslation } from 'react-i18next';

const data = [
  { day: 'س', v: 15 },
  { day: 'ح', v: 37 },
  { day: 'ن', v: 55 },
  { day: 'ث', v: 81 },
  { day: 'ر', v: 101 },
  { day: 'خ', v: 113 },
  { day: 'ج', v: 121 },
];

export default function WeeklyProgress() {
  const { t } = useTranslation();
  
  return (
    <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
      <h3 className="font-medium text-gray-700 mb-4 text-center">
        {t('weekly_progress')}
      </h3>

      <div className="w-full h-60">
        <ResponsiveContainer>
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
            <XAxis 
              dataKey="day" 
              tick={{ fontSize: 12, fill: '#6b7280' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis 
              tick={{ fontSize: 12, fill: '#6b7280' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip 
              contentStyle={{
                borderRadius: '8px',
                border: 'none',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
              }}
            />
            <Area 
              type="monotone" 
              dataKey="v"
              stroke="#4f46e5" 
              fill="#6366f1" 
              fillOpacity={0.1}
              strokeWidth={2}
              activeDot={{ r: 6, stroke: '#4f46e5', fill: '#fff', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <p className="text-center text-xs text-gray-500 mt-2">
        {t('weekly_progress_description')}
      </p>
    </div>
  );
}
