export default function GlassCard({ children, className = '' }) {
  return (
    <div className={`glass rounded-xl shadow-lg p-4 ${className}`}>
      {children}
    </div>
  );
}

