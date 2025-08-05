import { Trophy } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export default function LatestAchievement({ text }) {
  const { t } = useTranslation();
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-r from-yellow-50 to-amber-50 rounded-xl p-4 shadow-sm
                border border-yellow-200 flex items-start gap-3"
    >
      <div className="bg-yellow-100 p-2 rounded-full">
        <Trophy className="text-yellow-600" size={18} />
      </div>
      <div>
        <h4 className="font-medium text-yellow-800 text-sm mb-1">
          {t('latest_achievement')}
        </h4>
        <p className="text-gray-700 text-sm">{text}</p>
      </div>
    </motion.div>
  );
}
