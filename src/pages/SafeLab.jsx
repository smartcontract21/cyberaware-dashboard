import FeatureCard from '../components/FeatureCard';

export default function SafeLab() {
  const scenarios = [
    {
      id: 1,
      title: 'محاكاة بريد تصيدي',
      description: 'تجربة تحديد رسالة احتيالية داخل بيئة آمنة.',
      image: '/images/cyber1.jpg'
    },
    {
      id: 2,
      title: 'تحليل رابط مشبوه',
      description: 'افحص روابط وتحقق من كونها آمنة أم ضارة.',
      image: '/images/cyber1.jpg'
    },
    {
      id: 3,
      title: 'تأمين الحسابات',
      description: 'تدريب على إعدادات الأمان لحسابات المستخدم.',
      image: '/images/cyber1.jpg'
    },
  ];

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-6">
      <h1 className="text-3xl font-bold text-right text-[#0c2545] dark:text-[#f8fafc] mb-4">🧪 مختبر التجارب الآمنة</h1>
      <p className="text-right text-gray-700 dark:text-gray-300 mb-6">
        تدرب على سيناريوهات الأمن السيبراني الحقيقية في بيئة تعليمية آمنة.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {scenarios.map(scenario => (
          <FeatureCard
            key={scenario.id}
            image={scenario.image}
            title={scenario.title}
            description={scenario.description}
            buttonLabel="ابدأ التجربة"
          />
        ))}
      </div>
    </div>
  );
}

