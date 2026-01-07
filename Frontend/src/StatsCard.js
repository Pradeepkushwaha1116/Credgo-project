export default function StatsCard({ title, value, color }) {
  return (
    <div
      className={`p-6 rounded-xl shadow-lg bg-${color} text-green-900 text-center`}
      style={{ backgroundColor: color }}
    >
      <h3 className="text-xl font-semibold">{value}</h3>
      <p className="text-sm font-medium opacity-80 mt-1">{title}</p>
    </div>
  );
}
