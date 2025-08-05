export default function ProgressBar({ progress }) {
  return (
    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 overflow-hidden shadow-inner">
      <div
        className="bg-gradient-to-r from-[#0c2545] to-[#173b6c] h-full transition-all duration-500"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

