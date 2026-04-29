import { formatVND } from '../utils/stats';

export default function StatCard({ label, amount, icon, color }) {
  const colorClasses = {
    indigo: 'from-indigo-600/30 to-indigo-800/10 border-indigo-500/30',
    emerald: 'from-emerald-600/30 to-emerald-800/10 border-emerald-500/30',
    amber: 'from-amber-600/30 to-amber-800/10 border-amber-500/30',
  };

  return (
    <div
      className={`rounded-2xl bg-gradient-to-br ${colorClasses[color] || colorClasses.indigo} border p-4 backdrop-blur-sm`}
    >
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xl">{icon}</span>
        <span className="text-text-muted text-sm">{label}</span>
      </div>
      <div className="text-2xl font-bold tracking-tight">{formatVND(amount)}</div>
    </div>
  );
}
