import { useTranslation } from 'react-i18next';

export default function EmptyState({ icon: Icon, title, description }) {
  const { t } = useTranslation();
  
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center">
      <div className="bg-gray-100 p-4 rounded-full mb-4">
        <Icon className="text-gray-400" size={24} />
      </div>
      <h3 className="text-lg font-medium text-gray-900 mb-1">
        {t(title)}
      </h3>
      <p className="text-gray-500 text-sm max-w-md">
        {t(description)}
      </p>
    </div>
  );
}
