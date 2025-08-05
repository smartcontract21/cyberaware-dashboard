// components/DashboardCard.jsx
export default function DashboardCard({ icon, number, label, bgColor }) {
  return (
    <div
      className={`rounded-2xl shadow hover:shadow-lg p-6 transition transform hover:scale-105 cursor-pointer ${bgColor}`}
    >
      <div className="flex items-center justify-center mb-4 text-[#0c2545]">
        {icon}
      </div>
      <div className="text-center">
        <div className="text-4xl font-bold text-[#0c2545]">{number}</div>
        <div className="text-[#173b6c] mt-2">{label}</div>
      </div>
    </div>
  );
}

