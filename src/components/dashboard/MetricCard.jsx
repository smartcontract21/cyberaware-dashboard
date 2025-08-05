import { motion } from 'framer-motion';
import { ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { useTranslation } from 'react-i18next';

const colors = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b'];

export default function MetricCard({ icon: Icon, value, label, index }) {
  const { t } = useTranslation();
  const data = [{ value: 10 }, { value: 15 }, { value: 8 }, { value: 12 }];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="bg-white rounded-xl shadow-sm p-5 flex flex-col border border-gray-100"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="bg-indigo-50 p-2 rounded-lg">
          <Icon className="text-indigo-600 text-xl" />
        </div>
        <div className="w-16 h-10">
          <ResponsiveContainer>
            <BarChart data={data}>
              <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <h3 className="text-2xl font-bold text-gray-900 mb-1">{value}</h3>
      <p className="text-sm text-gray-500">{t(label)}</p>
    </motion.div>
  );
}
