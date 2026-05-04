import { useMemo, useState } from 'react';
import type { Transaction } from '../types';
import { useTransactionStore } from '../store/transactionStore';
import { formatVND, formatDate, isSameDay } from '../utils/format';

interface HistoryProps {
  onEdit: (tx: Transaction) => void;
}

export default function History({ onEdit }: HistoryProps) {
  const transactions = useTransactionStore((s) => s.transactions);
  const deleteTransaction = useTransactionStore((s) => s.deleteTransaction);
  const [filter, setFilter] = useState<'all' | 'Income' | 'Expense'>('all');
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const list = filter === 'all'
      ? transactions
      : transactions.filter((t) => t.type === filter);

    return [...list].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }, [transactions, filter]);

  const grouped = useMemo(() => {
    const groups: { date: string; items: Transaction[] }[] = [];
    for (const tx of filtered) {
      const last = groups[groups.length - 1];
      if (last && isSameDay(last.date, tx.date)) {
        last.items.push(tx);
      } else {
        groups.push({ date: tx.date, items: [tx] });
      }
    }
    return groups;
  }, [filtered]);

  const handleDelete = (id: string) => {
    deleteTransaction(id);
    setConfirmDelete(null);
  };

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold text-text">Lịch sử giao dịch</h1>

      {/* Filter */}
      <div className="flex border-2 border-border">
        {(['all', 'Income', 'Expense'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`flex-1 py-2 text-sm font-bold ${
              filter === f
                ? 'bg-primary text-white'
                : 'bg-surface-dark text-text-muted'
            }`}
          >
            {f === 'all' ? 'Tất cả' : f === 'Income' ? 'Thu' : 'Chi'}
          </button>
        ))}
      </div>

      {/* Transaction list */}
      {grouped.length === 0 ? (
        <div className="bg-card border-2 border-border p-8 text-center">
          <p className="text-text-muted font-medium">Chưa có giao dịch nào</p>
        </div>
      ) : (
        grouped.map((group) => {
          const dayIncome = group.items
            .filter((t) => t.type === 'Income')
            .reduce((s, t) => s + t.amount, 0);
          const dayExpense = group.items
            .filter((t) => t.type === 'Expense')
            .reduce((s, t) => s + t.amount, 0);

          return (
            <div key={group.date} className="space-y-0">
              <div className="bg-surface-dark border-2 border-border px-4 py-2 flex items-center justify-between">
                <span className="text-sm font-bold text-text">{formatDate(group.date)}</span>
                <div className="flex gap-3">
                  <span className="text-xs font-bold text-income">+{formatVND(dayIncome)}</span>
                  <span className="text-xs font-bold text-expense">-{formatVND(dayExpense)}</span>
                </div>
              </div>

              {group.items.map((tx) => (
                <div
                  key={tx.id}
                  className="bg-card border-x-2 border-b-2 border-border px-4 py-3 flex items-center justify-between"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-bold px-1.5 py-0.5 ${
                        tx.type === 'Income'
                          ? 'bg-success-light text-income border border-income'
                          : 'bg-danger-light text-expense border border-expense'
                      }`}>
                        {tx.type === 'Income' ? 'THU' : 'CHI'}
                      </span>
                      <span className="text-sm font-bold text-text truncate">
                        {tx.category}
                        {tx.subCategory ? ` › ${tx.subCategory}` : ''}
                      </span>
                    </div>
                    {tx.note && (
                      <p className="text-xs text-text-muted mt-0.5 truncate">{tx.note}</p>
                    )}
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs text-text-muted">{tx.sourceWallet}</span>
                      {tx.tags.length > 0 && (
                        <span className="text-xs text-primary">{tx.tags.join(' ')}</span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 ml-3 shrink-0">
                    <span className={`text-sm font-bold ${
                      tx.type === 'Income' ? 'text-income' : 'text-expense'
                    }`}>
                      {tx.type === 'Income' ? '+' : '-'}{formatVND(tx.amount)}
                    </span>
                    <div className="flex gap-1">
                      <button
                        onClick={() => onEdit(tx)}
                        className="text-xs border border-border px-2 py-1 text-text-muted font-bold"
                      >
                        Sửa
                      </button>
                      {confirmDelete === tx.id ? (
                        <button
                          onClick={() => handleDelete(tx.id)}
                          className="text-xs bg-danger text-white px-2 py-1 font-bold"
                        >
                          Xác nhận
                        </button>
                      ) : (
                        <button
                          onClick={() => setConfirmDelete(tx.id)}
                          className="text-xs border border-danger px-2 py-1 text-danger font-bold"
                        >
                          Xóa
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          );
        })
      )}
    </div>
  );
}
