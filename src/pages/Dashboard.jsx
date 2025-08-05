// src/pages/Dashboard.jsx
import { useEffect, useState } from "react";
import api from "../api";
import {
  FiBookOpen,
  FiFlag,
  FiShield,
  FiAward,
  FiRefreshCw,
  FiPlusCircle
} from "react-icons/fi";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState("");

  const fetchDashboard = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/dashboard/");
      setData(res.data);
    } catch (err) {
      console.error(err);
      // إذا الخطأ من السيرفر احتفظ بالرسالة
      setError(
        err.response?.data?.error ||
        "فشل جلب بيانات لوحة التحكم."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchDashboard(); }, []);

  return (
    <div dir="rtl" className="min-h-screen bg-indigo-900 text-white">
      {/* افترض أن Topbar و Sidebar موجودان في App.jsx حول الـ <Outlet /> */}
      <div className="container mx-auto px-4 py-12 space-y-12">
        <header className="text-center">
          <h1 className="text-5xl font-extrabold">لوحة التحكم الرئيسية</h1>
          <p className="text-indigo-300 mt-2">مرحباً بك في نظام التوعية الأمنية</p>
        </header>

        {/** الحالة: جارٍ التحميل **/}
        {loading && (
          <div className="flex justify-center">
            <FiRefreshCw className="animate-spin text-5xl text-yellow-400" />
          </div>
        )}

        {/** الحالة: خطأ **/}
        {!loading && error && (
          <div className="bg-red-800 bg-opacity-30 border border-red-400 text-red-200 p-6 rounded-xl shadow-lg">
            <p className="mb-4">{error}</p>
            {/* إذا الخطأ هو عدم وجود شركة، نوفر رابط لإنشائها */}
            {error.includes("No company") && (
              <Link
                to="/companies/create"
                className="inline-flex items-center gap-2 bg-yellow-400 text-indigo-900 px-4 py-2 rounded-lg hover:shadow-lg transition"
              >
                <FiPlusCircle /> أضف شركتك أولاً
              </Link>
            )}
            <button
              onClick={fetchDashboard}
              className="ml-4 bg-indigo-600 px-4 py-2 rounded-lg hover:bg-indigo-500 transition"
            >
              حاول مرة أخرى
            </button>
          </div>
        )}

        {/** الحالة: عرض البيانات **/}
        {!loading && !error && data && (
          <>
            {/* بطاقات الإحصائيات */}
            <section className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { icon: <FiBookOpen />, label: "الدورات المكتملة", value: data.stats.completed_courses, from: "from-indigo-500", to: "to-indigo-400" },
                { icon: <FiFlag />,       label: "التحديات المكتملة", value: data.stats.completed_challenges, from: "from-green-500", to: "to-green-400" },
                { icon: <FiShield />,     label: "المهارات المكتسبة",  value: data.stats.earned_certificates, from: "from-yellow-500", to: "to-yellow-400" },
                { icon: <FiAward />,      label: "النقاط الكلية",       value: data.stats.total_points, from: "from-red-500", to: "to-red-400" },
              ].map((c,i) => (
                <div
                  key={i}
                  className={`
                    bg-gradient-to-br ${c.from} ${c.to}
                    rounded-2xl shadow-2xl p-6 flex items-center gap-4
                    transform hover:scale-[1.03] transition
                  `}
                >
                  <div className="text-white text-4xl">{c.icon}</div>
                  <div>
                    <p className="text-sm text-indigo-100">{c.label}</p>
                    <p className="text-3xl font-bold">{c.value}</p>
                  </div>
                </div>
              ))}
            </section>

            {/* نصيحة الأمان وآخر تحدي */}
            <section className="grid gap-8 grid-cols-1 lg:grid-cols-2">
              <div className="bg-indigo-800 border-l-4 border-yellow-400 p-6 rounded-xl shadow-lg flex items-start gap-4">
                <FiShield className="text-yellow-400 text-4xl mt-1" />
                <div>
                  <h2 className="text-xl font-semibold">نصيحة الأمان اليومية</h2>
                  <p className="mt-2 italic text-indigo-200">
                    &ldquo;{data.security_tip}&rdquo;
                  </p>
                </div>
              </div>
              <div className="bg-indigo-800 p-6 rounded-xl shadow-lg">
                <h2 className="text-xl font-semibold mb-2">آخر تحدي مكتمل</h2>
                <p className="text-2xl font-bold text-yellow-300">
                  {data.latest_challenge}
                </p>
              </div>
            </section>

            {/* معلومات الشركة */}
            <section className="bg-indigo-800 p-6 rounded-xl shadow-lg">
              <h2 className="text-xl font-semibold mb-4">معلومات الشركة</h2>
              <ul className="space-y-2 text-indigo-200">
                <li>
                  <span className="font-medium">اسم الشركة:</span>{" "}
                  <span className="text-white">{data.company_info.name}</span>
                </li>
                <li>
                  <span className="font-medium">عدد الموظفين:</span>{" "}
                  <span className="text-white">{data.company_info.employee_count}</span>
                </li>
              </ul>
            </section>
          </>
        )}
      </div>
    </div>
  );
}

