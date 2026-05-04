import { useMemo } from 'react';
import { useTransactionStore } from '../store/transactionStore';
import { formatVND } from '../utils/format';

export default function Stats() {
  const transactions = useTransactionStore((s) => s.transactions);

  const categoryStats = useMemo(() => {
    const incomeMap = new Map<string, number>();
    const expenseMap = new Map<string, number>();

    for (const tx of transactions) {
      const map = tx.type === 'Income' ? incomeMap : expenseMap;
      const key = tx.subCategory ? `${tx.category} › ${tx.subCategory}` : tx.category;
      map.set(key, (map.get(key) || 0) + tx.amount);
    }

    const sortByAmount = (map: Map<string, number>) =>
      [...map.entries()].sort((a, b) => b[1] - a[1]);

    return {
      income: sortByAmount(incomeMap),
      expense: sortByAmount(expenseMap),
    };
  }, [transactions]);

  const walletStats = useMemo(() => {
    const map = new Map<string, { income: number; expense: number }>();
    for (const tx of transactions) {
      const current = map.get(tx.sourceWallet) || { income: 0, expense: 0 };
      if (tx.type === 'Income') current.income += tx.amount;
      else current.expense += tx.amount;
      map.set(tx.sourceWallet, current);
    }
    return [...map.entries()];
  }, [transactions]);

  const totals = useMemo(() => {
    const income = transactions
      .filter((t) => t.type === 'Income')
      .reduce((s, t) => s + t.amount, 0);
    const expense = transactions
      .filter((t) => t.type === 'Expense')
      .reduce((s, t) => s + t.amount, 0);
    return { income, expense, surplus: income - expense };
  }, [transactions]);

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold text-text">Thống kê</h1>

      {/* Overall */}
      <div className="bg-card border-2 border-border p-4">
        <h3 className="text-xs text-text-muted font-bold uppercase mb-3">Tổng quan</h3>
        <div className="grid grid-cols-3 gap-3 text-center">
          <div>
            <p className="text-xs text-text-muted">Tổng thu</p>
            <p className="text-lg font-bold text-income">{formatVND(totals.income)}</p>
          </div>
          <div>
            <p className="text-xs text-text-muted">Tổng chi</p>
            <p className="text-lg font-bold text-expense">{formatVND(totals.expense)}</p>
          </div>
          <div>
            <p className="text-xs text-text-muted">Thặng dư</p>
            <p className={`text-lg font-bold ${totals.surplus >= 0 ? 'text-income' : 'text-expense'}`}>
              {formatVND(totals.surplus)}
            </p>
          </div>
        </div>
      </div>

      {/* Income breakdown */}
      <div className="bg-card border-2 border-border p-4">
        <h3 className="text-xs text-text-muted font-bold uppercase mb-3">Thu nhập theo nguồn</h3>
        {categoryStats.income.length === 0 ? (
          <p className="text-sm text-text-muted">Chưa có dữ liệu</p>
        ) : (
          categoryStats.income.map(([cat, amount]) => {
            const pct = totals.income > 0 ? (amount / totals.income) * 100 : 0;
            return (
              <div key={cat} className="mb-3 last:mb-0">
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-bold text-text">{cat}</span>
                  <span className="font-bold text-income">{formatVND(amount)}</span>
                </div>
                <div className="w-full bg-surface-dark border border-border h-4">
                  <div
                    className="h-full bg-income"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Expense breakdown */}
      <div className="bg-card border-2 border-border p-4">
        <h3 className="text-xs text-text-muted font-bold uppercase mb-3">Chi tiêu theo danh mục</h3>
        {categoryStats.expense.length === 0 ? (
          <p className="text-sm text-text-muted">Chưa có dữ liệu</p>
        ) : (
          categoryStats.expense.map(([cat, amount]) => {
            const pct = totals.expense > 0 ? (amount / totals.expense) * 100 : 0;
            return (
              <div key={cat} className="mb-3 last:mb-0">
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-bold text-text">{cat}</span>
                  <span className="font-bold text-expense">{formatVND(amount)}</span>
                </div>
                <div className="w-full bg-surface-dark border border-border h-4">
                  <div
                    className="h-full bg-expense"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Wallet breakdown */}
      <div className="bg-card border-2 border-border p-4">
        <h3 className="text-xs text-text-muted font-bold uppercase mb-3">Theo nguồn tiền (Ví)</h3>
        {walletStats.map(([wallet, data]) => (
          <div key={wallet} className="border-b border-border pb-3 mb-3 last:border-b-0 last:mb-0 last:pb-0">
            <p className="text-sm font-bold text-text mb-1">{wallet}</p>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-surface-dark border border-border p-2">
                <p className="text-xs text-text-muted">Thu</p>
                <p className="text-xs font-bold text-income">{formatVND(data.income)}</p>
              </div>
              <div className="bg-surface-dark border border-border p-2">
                <p className="text-xs text-text-muted">Chi</p>
                <p className="text-xs font-bold text-expense">{formatVND(data.expense)}</p>
              </div>
              <div className="bg-surface-dark border border-border p-2">
                <p className="text-xs text-text-muted">Ròng</p>
                <p className={`text-xs font-bold ${data.income - data.expense >= 0 ? 'text-income' : 'text-expense'}`}>
                  {formatVND(data.income - data.expense)}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
