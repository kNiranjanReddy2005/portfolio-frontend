export default function Card({ children, className = "" }) {
  return (
    <div className={`glass rounded-2xl p-6 transition hover:-translate-y-1 hover:border-blue-400/40 hover:shadow-glow ${className}`}>
      {children}
    </div>
  );
}
