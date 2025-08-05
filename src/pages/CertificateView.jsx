export default function CertificateView() {
  return (
    <div className="max-w-3xl mx-auto glass p-6 rounded-xl shadow space-y-6 text-center">
      <h1 className="text-4xl font-bold mb-2">🎓 شهادة إتمام</h1>
      <p className="text-lg">هذه الشهادة تؤكد أن:</p>
      <h2 className="text-2xl font-bold text-[#0c2545] dark:text-[#f8fafc]">[اسم المتدرب]</h2>
      <p className="text-lg">قد أكمل بنجاح دورة</p>
      <h2 className="text-2xl font-bold text-[#0c2545] dark:text-[#f8fafc]">مقدمة في الأمن السيبراني</h2>
      <p className="text-sm text-gray-500 dark:text-gray-400">رقم الشهادة: 12345-ABC</p>
      <button className="btn-primary mt-4">📥 تحميل الشهادة PDF</button>
    </div>
  );
}

