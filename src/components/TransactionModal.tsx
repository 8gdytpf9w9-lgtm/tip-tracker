import { useState, useEffect } from 'react';
import type {
  Transaction,
  TransactionType,
  SourceWallet,
} from '../types';
import {
  INCOME_CATEGORIES,
  EXPENSE_CATEGORIES,
  SOURCE_WALLETS,
} from '../types';

interface TransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (tx: Omit<Transaction, 'id'>) => void;
  editTransaction?: Transaction | null;
}

function getLocalDatetimeString(): string {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  const local = new Date(now.getTime() - offset * 60000);
  return local.toISOString().slice(0, 16);
}

export default function TransactionModal({
  isOpen,
  onClose,
  onSave,
  editTransaction,
}: TransactionModalProps) {
  const [type, setType] = useState<TransactionType>('Income');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [subCategory, setSubCategory] = useState('');
  const [sourceWallet, setSourceWallet] = useState<SourceWallet>('MoMo');
  const [note, setNote] = useState('');
  const [date, setDate] = useState(getLocalDatetimeString());
  const [tagsInput, setTagsInput] = useState('');

  useEffect(() => {
    if (editTransaction) {
      setType(editTransaction.type);
      setAmount(editTransaction.amount.toString());
      setCategory(editTransaction.category);
      setSubCategory(editTransaction.subCategory || '');
      setSourceWallet(editTransaction.sourceWallet);
      setNote(editTransaction.note);
      const offset = new Date().getTimezoneOffset();
      const local = new Date(new Date(editTransaction.date).getTime() - offset * 60000);
      setDate(local.toISOString().slice(0, 16));
      setTagsInput(editTransaction.tags.join(', '));
    } else {
      setType('Income');
      setAmount('');
      setCategory('');
      setSubCategory('');
      setSourceWallet('MoMo');
      setNote('');
      setDate(getLocalDatetimeString());
      setTagsInput('');
    }
  }, [editTransaction, isOpen]);

  const expenseGroups = Object.keys(EXPENSE_CATEGORIES);
  const expenseSubCats = category && EXPENSE_CATEGORIES[category]
    ? EXPENSE_CATEGORIES[category]
    : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !category) return;

    const tags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    onSave({
      type,
      amount: Number(amount),
      category,
      subCategory: subCategory || undefined,
      sourceWallet,
      note,
      date: new Date(date).toISOString(),
      tags,
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-end sm:items-center justify-center">
      <div className="bg-surface w-full max-w-lg max-h-[90vh] overflow-y-auto border-t-2 border-border sm:border-2 sm:mx-4">
        <div className="flex items-center justify-between p-4 border-b-2 border-border">
          <h2 className="text-lg font-bold text-text">
            {editTransaction ? 'Sửa giao dịch' : 'Thêm giao dịch'}
          </h2>
          <button
            onClick={onClose}
            className="text-text-muted text-2xl font-bold leading-none"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          {/* Type toggle */}
          <div className="flex border-2 border-border">
            <button
              type="button"
              onClick={() => { setType('Income'); setCategory(''); setSubCategory(''); }}
              className={`flex-1 py-3 text-sm font-bold ${
                type === 'Income'
                  ? 'bg-income text-white'
                  : 'bg-surface-dark text-text-muted'
              }`}
            >
              THU NHẬP
            </button>
            <button
              type="button"
              onClick={() => { setType('Expense'); setCategory(''); setSubCategory(''); }}
              className={`flex-1 py-3 text-sm font-bold ${
                type === 'Expense'
                  ? 'bg-expense text-white'
                  : 'bg-surface-dark text-text-muted'
              }`}
            >
              CHI TIÊU
            </button>
          </div>

          {/* Amount */}
          <div>
            <label className="block text-sm font-bold text-text mb-1">
              Số tiền (VNĐ)
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0"
              className="w-full border-2 border-border px-4 py-3 text-lg font-bold bg-surface-dark text-text focus:outline-none focus:border-primary"
              required
              min="0"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-bold text-text mb-1">
              Nguồn {type === 'Income' ? 'thu' : 'chi'}
            </label>
            {type === 'Income' ? (
              <div className="grid grid-cols-2 gap-2">
                {INCOME_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`py-3 text-sm font-bold border-2 ${
                      category === cat
                        ? 'border-income bg-success-light text-income'
                        : 'border-border bg-surface-dark text-text-muted'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            ) : (
              <select
                value={category}
                onChange={(e) => { setCategory(e.target.value); setSubCategory(''); }}
                className="w-full border-2 border-border px-4 py-3 bg-surface-dark text-text font-medium focus:outline-none focus:border-primary"
                required
              >
                <option value="">-- Chọn danh mục --</option>
                {expenseGroups.map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            )}
          </div>

          {/* Sub-category */}
          {type === 'Expense' && expenseSubCats.length > 0 && (
            <div>
              <label className="block text-sm font-bold text-text mb-1">
                Chi tiết
              </label>
              <div className="grid grid-cols-2 gap-2">
                {expenseSubCats.map((sub) => (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => setSubCategory(sub)}
                    className={`py-2 px-2 text-xs font-bold border-2 ${
                      subCategory === sub
                        ? 'border-expense bg-danger-light text-expense'
                        : 'border-border bg-surface-dark text-text-muted'
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Source wallet */}
          <div>
            <label className="block text-sm font-bold text-text mb-1">
              Nguồn tiền
            </label>
            <div className="grid grid-cols-3 gap-2">
              {SOURCE_WALLETS.map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => setSourceWallet(w)}
                  className={`py-3 text-xs font-bold border-2 ${
                    sourceWallet === w
                      ? 'border-primary bg-primary text-white'
                      : 'border-border bg-surface-dark text-text-muted'
                  }`}
                >
                  {w}
                </button>
              ))}
            </div>
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-bold text-text mb-1">
              Ngày giờ
            </label>
            <input
              type="datetime-local"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full border-2 border-border px-4 py-3 bg-surface-dark text-text focus:outline-none focus:border-primary"
            />
          </div>

          {/* Note */}
          <div>
            <label className="block text-sm font-bold text-text mb-1">
              Ghi chú
            </label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="VD: Chạy buổi sáng..."
              className="w-full border-2 border-border px-4 py-3 bg-surface-dark text-text focus:outline-none focus:border-primary"
            />
          </div>

          {/* Tags */}
          <div>
            <label className="block text-sm font-bold text-text mb-1">
              Tags (phân tách bằng dấu phẩy)
            </label>
            <input
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="#feliz-2025, #yonex"
              className="w-full border-2 border-border px-4 py-3 bg-surface-dark text-text focus:outline-none focus:border-primary"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className={`w-full py-4 text-white font-bold text-lg ${
              type === 'Income'
                ? 'bg-income'
                : 'bg-expense'
            }`}
          >
            {editTransaction ? 'CẬP NHẬT' : 'LƯU GIAO DỊCH'}
          </button>
        </form>
      </div>
    </div>
  );
}
