import FeatureCard from '../components/FeatureCard';

export default function Challenges() {
  const challenges = [
    {
      id: 1,
      title: 'تحدي التصيد الاحتيالي',
      description: 'حدد رسائل البريد الاحتيالية في بيئة آمنة.',
      image: '/images/cyber1.jpg'
    },
    {
      id: 2,
      title: 'اختبار كلمات المرور',
      description: 'تعلم اختيار كلمات مرور قوية وتقييمها.',
      image: '/images/cyber1.jpg'
    },
    {
      id: 3,
      title: 'كشف الروابط الضارة',
      description: 'تحليل روابط مشبوهة وتحديد ما إذا كانت خطيرة.',
      image: '/images/cyber1.jpg'
    },
  ];

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-6">
      <h1 className="text-3xl font-bold text-right text-[#0c2545] dark:text-[#f8fafc] mb-4">🎯 مركز التحديات</h1>
      <p className="text-right text-gray-700 dark:text-gray-300 mb-6">
        اختر تحديًا لتحسين مهاراتك في الأمن السيبراني من خلال تجارب تفاعلية.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {challenges.map(challenge => (
          <FeatureCard
            key={challenge.id}
            image={challenge.image}
            title={challenge.title}
            description={challenge.description}
            buttonLabel="ابدأ التحدي"
          />
        ))}
      </div>
    </div>
  );
}

