import { useState } from 'react';

function toLocalDatetime(date) {
  const d = new Date(date);
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
}

function TripForm({ editTrip, onSave, onClose }) {
  const [datetime, setDatetime] = useState(
    editTrip ? toLocalDatetime(editTrip.datetime) : toLocalDatetime(new Date())
  );
  const [amount, setAmount] = useState(editTrip ? String(editTrip.amount) : '');
  const [note, setNote] = useState(editTrip ? editTrip.note || '' : '');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || Number(amount) <= 0) return;
    onSave({
      datetime: new Date(datetime).toISOString(),
      amount: Number(amount),
      note,
      ...(editTrip ? { id: editTrip.id } : {}),
    });
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm text-text-muted mb-1.5">Thời gian</label>
        <input
          type="datetime-local"
          value={datetime}
          onChange={(e) => setDatetime(e.target.value)}
          className="w-full bg-surface-light border border-surface-light rounded-xl px-4 py-3 text-text focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      <div>
        <label className="block text-sm text-text-muted mb-1.5">Số tiền tip (VNĐ)</label>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Ví dụ: 20000"
          min="0"
          step="1000"
          className="w-full bg-surface-light border border-surface-light rounded-xl px-4 py-3 text-text focus:outline-none focus:ring-2 focus:ring-primary text-lg font-semibold"
          autoFocus
        />
      </div>

      <div>
        <label className="block text-sm text-text-muted mb-1.5">Ghi chú (tuỳ chọn)</label>
        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Khách dễ thương, đi sân bay..."
          className="w-full bg-surface-light border border-surface-light rounded-xl px-4 py-3 text-text focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-3.5 rounded-xl transition-colors text-lg"
      >
        {editTrip ? 'Cập nhật' : 'Lưu chuyến'}
      </button>
    </form>
  );
}

export default function TripModal({ isOpen, onClose, onSave, editTrip }) {
  if (!isOpen) return null;

  const formKey = editTrip ? editTrip.id : '__new__';

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-surface rounded-t-3xl sm:rounded-2xl w-full max-w-md p-6 animate-slide-up">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">
            {editTrip ? 'Sửa chuyến' : 'Thêm chuyến mới'}
          </h2>
          <button
            onClick={onClose}
            className="text-text-muted hover:text-text text-2xl leading-none"
          >
            ×
          </button>
        </div>
        <TripForm key={formKey} editTrip={editTrip} onSave={onSave} onClose={onClose} />
      </div>
    </div>
  );
}
