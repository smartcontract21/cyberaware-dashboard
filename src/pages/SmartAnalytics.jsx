// pages/SmartAnalytics.jsx
export default function SmartAnalytics() {
  const stats = [
    { id: 1, title: 'عدد المتدربين', value: 120 },
    { id: 2, title: 'الدورات المكتملة', value: 85 },
    { id: 3, title: 'الشهادات المصدرة', value: 70 },
    { id: 4, title: 'نتائج الاختبارات', value: 'متوسط 82%' },
  ];

  return (
    <div className="max-w-5xl mx-auto p-4 space-y-6">
      <h1 className="text-3xl font-bold text-center text-[#0c2545]">📈 التحليلات الذكية</h1>
      <p className="text-center text-gray-600 mb-6">
        نظرة شاملة على أداء التدريب في مؤسستك.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map(stat => (
          <div
            key={stat.id}
            className="bg-white rounded-xl shadow hover:shadow-lg transition p-5 text-center space-y-3"
          >
            <h3 className="text-lg font-semibold text-[#0c2545]">{stat.title}</h3>
            <p className="text-3xl font-bold text-[#173b6c]">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

