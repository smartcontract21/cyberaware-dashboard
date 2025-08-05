import { CircularProgressbarWithChildren, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

export default function ProgressRing({ value, total }) {
  const percentage = Math.round((value/total)*100);

  return (
    <div className="w-28 h-28">
      <CircularProgressbarWithChildren
        value={percentage}
        styles={buildStyles({
          pathColor:'#4f46e5',
          trailColor:'#e0e7ff',
        })}
      >
        <div className="font-bold text-indigo-600 text-xl">{value}</div>
        <p className="text-[10px] opacity-70">/ {total}</p>
      </CircularProgressbarWithChildren>
    </div>
  );
}

