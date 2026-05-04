interface ProgressBarProps {
  current: number;
  target: number;
  isBehind: boolean;
}

export default function ProgressBar({ current, target, isBehind }: ProgressBarProps) {
  const pct = Math.min((current / target) * 100, 100);

  return (
    <div className="w-full bg-surface-dark border-2 border-border h-8 relative overflow-hidden">
      <div
        className={`h-full transition-all duration-300 ${
          isBehind ? 'bg-danger' : 'bg-income'
        }`}
        style={{ width: `${pct}%` }}
      />
      <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-text">
        {pct.toFixed(1)}%
      </span>
    </div>
  );
}
