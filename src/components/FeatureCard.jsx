// components/FeatureCard.jsx
export default function FeatureCard({ image, title, description, buttonLabel }) {
  return (
    <div className="glass overflow-hidden hover:shadow-2xl transition transform hover:scale-105 cursor-pointer flex flex-col">
      <div className="h-40 w-full overflow-hidden">
        <img
          src={image}
          alt={title}
          className="object-cover w-full h-full"
        />
      </div>
      <div className="p-4 flex-1 flex flex-col justify-between text-right">
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-[#0c2545] dark:text-[#f8fafc]">{title}</h3>
          <p className="text-sm text-gray-700 dark:text-gray-300">{description}</p>
        </div>
        <div className="mt-4">
          <button className="w-full bg-[#0c2545] hover:bg-[#173b6c] dark:bg-[#3b82f6] dark:hover:bg-[#60a5fa] text-white font-semibold py-2 rounded transition">
            {buttonLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

