import { formatVND } from '../utils/stats';

export default function ChartTooltip({ active, payload, label }) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-surface-light border border-surface-light rounded-lg px-3 py-2 shadow-lg">
        <p className="text-text-muted text-xs">{label}</p>
        <p className="text-primary font-bold">{formatVND(payload[0].value)}</p>
      </div>
    );
  }
  return null;
}
