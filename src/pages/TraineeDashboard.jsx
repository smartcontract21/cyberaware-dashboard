import { useEffect, useState } from 'react';
import axios from 'axios';
import { FiShield, FiBook, FiAward, FiAlertTriangle } from 'react-icons/fi';

export default function Dashboard() {
  const [securityTip, setSecurityTip] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState({
    courses: 0,
    challenges: 0,
    certificates: 0
  });

  useEffect(() => {
    // جلب النصيحة الأمنية
    const fetchData = async () => {
      try {
        const [tipRes, statsRes] = await Promise.all([
          axios.get('/api/security-tips'),
          axios.get('/api/user-stats')
        ]);
        
        setSecurityTip(tipRes.data.tip);
        setStats(statsRes.data);
      } catch (err) {
        setError('تعذر الاتصال بالخادم');
        setSecurityTip('استخدم كلمات مرور قوية وتجنب إعادة استخدامها');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="p-6">
      {/* العنوان الرئيسي */}
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-white mb-2">مرحبًا بك في منصة التوعية الأمنية</h1>
        <p className="text-indigo-200">نظام متكامل لتعزيز المهارات الأمنية السيبرانية</p>
      </div>

      {/* إحصائيات سريعة */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard 
          icon={<FiBook className="text-blue-400" size={24} />}
          title="الدورات المتاحة"
          value={stats.courses}
          color="bg-blue-600"
        />
        <StatCard 
          icon={<FiAward className="text-green-400" size={24} />}
          title="التحديات المكتملة"
          value={stats.challenges}
          color="bg-green-600"
        />
        <StatCard 
          icon={<FiShield className="text-purple-400" size={24} />}
          title="الشهادات"
          value={stats.certificates}
          color="bg-purple-600"
        />
      </div>

      {/* قسم النصيحة الأمنية */}
      <div className="bg-indigo-800/50 backdrop-blur-sm rounded-xl p-6 mb-8 border border-indigo-700">
        <div className="flex items-center gap-3 mb-4">
          <FiAlertTriangle className="text-yellow-400" size={20} />
          <h2 className="text-xl font-bold text-white">النصيحة الأمنية اليومية</h2>
        </div>
        
        {loading ? (
          <div className="animate-pulse flex space-x-4">
            <div className="flex-1 space-y-4 py-1">
              <div className="h-4 bg-indigo-700 rounded w-3/4"></div>
              <div className="space-y-2">
                <div className="h-4 bg-indigo-700 rounded"></div>
                <div className="h-4 bg-indigo-700 rounded w-5/6"></div>
              </div>
            </div>
          </div>
        ) : (
          <>
            <p className="text-indigo-100 mb-3">{securityTip}</p>
            {error && (
              <p className="text-red-300 text-sm">
                <span className="font-medium">ملاحظة:</span> {error}
              </p>
            )}
          </>
        )}
      </div>

      {/* الأقسام الرئيسية */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DashboardCard 
          title="آخر الدورات"
          link="/training-courses"
          linkText="عرض الكل"
        >
          {/* محتوى الدورات */}
        </DashboardCard>

        <DashboardCard 
          title="أحدث التحديات" 
          link="/challenge-center"
          linkText="عرض التحديات"
        >
          {/* محتوى التحديات */}
        </DashboardCard>
      </div>
    </div>
  );
}

// مكون البطاقة الإحصائية
function StatCard({ icon, title, value, color }) {
  return (
    <div className={`${color} rounded-xl p-5 shadow-lg`}>
      <div className="flex justify-between items-center">
        <div>
          <p className="text-indigo-100 text-sm">{title}</p>
          <p className="text-2xl font-bold text-white">{value}</p>
        </div>
        <div className="bg-white/20 p-3 rounded-full">
          {icon}
        </div>
      </div>
    </div>
  );
}

// مكون بطاقة القسم الرئيسي
function DashboardCard({ title, children, link, linkText }) {
  return (
    <div className="bg-indigo-800/50 backdrop-blur-sm rounded-xl p-6 border border-indigo-700">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-white">{title}</h3>
        <a href={link} className="text-indigo-300 hover:text-indigo-100 text-sm">
          {linkText} →
        </a>
      </div>
      {children}
    </div>
  );
}
