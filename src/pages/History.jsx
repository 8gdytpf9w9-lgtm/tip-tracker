import { useState } from 'react';
import { formatVND, formatTime, groupTripsByDate, filterTripsByPeriod } from '../utils/stats';

const periods = [
  { key: 'all', label: 'Tất cả' },
  { key: 'week', label: 'Tuần này' },
  { key: 'month', label: 'Tháng này' },
];

export default function History({ trips, onEdit, onDelete }) {
  const [period, setPeriod] = useState('all');
  const [confirmDelete, setConfirmDelete] = useState(null);

  const filtered = filterTripsByPeriod(trips, period);
  const grouped = groupTripsByDate(filtered);

  const handleDelete = (id) => {
    if (confirmDelete === id) {
      onDelete(id);
      setConfirmDelete(null);
    } else {
      setConfirmDelete(id);
      setTimeout(() => setConfirmDelete(null), 3000);
    }
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Lịch sử chuyến</h1>

      <div className="flex gap-2">
        {periods.map((p) => (
          <button
            key={p.key}
            onClick={() => setPeriod(p.key)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
              period === p.key
                ? 'bg-primary text-white'
                : 'bg-surface-light text-text-muted hover:text-text'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      {grouped.length === 0 ? (
        <div className="text-center text-text-muted py-16">
          <span className="text-4xl block mb-3">🚗</span>
          <p>Chưa có chuyến nào</p>
        </div>
      ) : (
        grouped.map((group) => (
          <div key={group.dateStr}>
            <div className="text-sm text-text-muted font-medium mb-2 capitalize">
              {group.dateLabel}
            </div>
            <div className="space-y-2">
              {group.trips.map((trip) => (
                <div
                  key={trip.id}
                  className="bg-card rounded-xl p-4 border border-surface-light flex items-center gap-3 group hover:bg-card-hover transition-colors"
                >
                  <div className="bg-surface-light rounded-lg px-2.5 py-1.5 text-sm text-text-muted font-mono">
                    {formatTime(trip.datetime)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-lg">{formatVND(trip.amount)}</div>
                    {trip.note && (
                      <div className="text-text-muted text-sm truncate">{trip.note}</div>
                    )}
                  </div>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => onEdit(trip)}
                      className="p-2 rounded-lg hover:bg-surface-light text-text-muted hover:text-text transition-colors"
                      title="Sửa"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => handleDelete(trip.id)}
                      className={`p-2 rounded-lg transition-colors ${
                        confirmDelete === trip.id
                          ? 'bg-danger/20 text-danger'
                          : 'hover:bg-surface-light text-text-muted hover:text-text'
                      }`}
                      title={confirmDelete === trip.id ? 'Nhấn lần nữa để xoá' : 'Xoá'}
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))
      )}

      <div className="text-center text-text-muted text-sm py-2">
        {filtered.length} chuyến · Tổng {formatVND(filtered.reduce((s, t) => s + t.amount, 0))}
      </div>
    </div>
  );
}
