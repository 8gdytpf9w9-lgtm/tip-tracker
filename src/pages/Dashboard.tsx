import { useMemo } from 'react';
import { useTransactionStore } from '../store/transactionStore';
import { useGoalStore } from '../store/goalStore';
import ProgressBar from '../components/ProgressBar';
import { formatVND, isToday, isThisWeek, daysBetween } from '../utils/format';

interface DashboardProps {
  onAddTransaction: () => void;
}

export default function Dashboard({ onAddTransaction }: DashboardProps) {
  const transactions = useTransactionStore((s) => s.transactions);
  const goal = useGoalStore((s) => s.goal);

  const stats = useMemo(() => {
    const todayIncome = transactions
      .filter((t) => t.type === 'Income' && isToday(t.date))
      .reduce((s, t) => s + t.amount, 0);
    const todayExpense = transactions
      .filter((t) => t.type === 'Expense' && isToday(t.date))
      .reduce((s, t) => s + t.amount, 0);
    const weekIncome = transactions
      .filter((t) => t.type === 'Income' && isThisWeek(t.date))
      .reduce((s, t) => s + t.amount, 0);
    const weekExpense = transactions
      .filter((t) => t.type === 'Expense' && isThisWeek(t.date))
      .reduce((s, t) => s + t.amount, 0);
    const totalIncome = transactions
      .filter((t) => t.type === 'Income')
      .reduce((s, t) => s + t.amount, 0);
    const totalExpense = transactions
      .filter((t) => t.type === 'Expense')
      .reduce((s, t) => s + t.amount, 0);

    return { todayIncome, todayExpense, weekIncome, weekExpense, totalIncome, totalExpense };
  }, [transactions]);

  const surplus = stats.totalIncome - stats.totalExpense;

  const goalCalc = useMemo(() => {
    const now = new Date();
    const totalDays = daysBetween(goal.startDate, goal.endDate);
    const daysElapsed = daysBetween(goal.startDate, now.toISOString());
    const daysRemaining = Math.max(totalDays - daysElapsed, 0);
    const remaining = Math.max(goal.targetAmount - surplus, 0);
    const dailyNeeded = daysRemaining > 0 ? remaining / daysRemaining : remaining;
    const expectedProgress = totalDays > 0 ? (daysElapsed / totalDays) * goal.targetAmount : 0;
    const isBehind = surplus < expectedProgress;
    return { totalDays, daysElapsed, daysRemaining, remaining, dailyNeeded, isBehind };
  }, [goal, surplus]);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-text">Dòng Tiền</h1>
          <p className="text-text-muted text-sm">Quản lý thu chi cá nhân</p>
        </div>
        <button
          onClick={onAddTransaction}
          className="bg-primary text-white w-12 h-12 flex items-center justify-center text-2xl font-bold border-2 border-primary-dark"
        >
          +
        </button>
      </div>

      {/* Goal Dashboard */}
      <div className="bg-card border-2 border-border p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-text uppercase tracking-wide">Mục tiêu tài chính</h2>
          <span className={`text-xs font-bold px-2 py-1 ${
            goalCalc.isBehind
              ? 'bg-danger-light text-danger border border-danger'
              : 'bg-success-light text-success border border-success'
          }`}>
            {goalCalc.isBehind ? 'CHẬM TIẾN ĐỘ' : 'ĐÚNG TIẾN ĐỘ'}
          </span>
        </div>

        <ProgressBar
          current={Math.max(surplus, 0)}
          target={goal.targetAmount}
          isBehind={goalCalc.isBehind}
        />

        <div className="grid grid-cols-2 gap-3 text-center">
          <div className="bg-surface-dark border border-border p-2">
            <p className="text-xs text-text-muted font-medium">Đã tích lũy</p>
            <p className="text-sm font-bold text-income">{formatVND(Math.max(surplus, 0))}</p>
          </div>
          <div className="bg-surface-dark border border-border p-2">
            <p className="text-xs text-text-muted font-medium">Mục tiêu</p>
            <p className="text-sm font-bold text-text">{formatVND(goal.targetAmount)}</p>
          </div>
          <div className="bg-surface-dark border border-border p-2">
            <p className="text-xs text-text-muted font-medium">Còn lại</p>
            <p className="text-sm font-bold text-expense">{formatVND(goalCalc.remaining)}</p>
          </div>
          <div className="bg-surface-dark border border-border p-2">
            <p className="text-xs text-text-muted font-medium">Cần/ngày</p>
            <p className={`text-sm font-bold ${goalCalc.isBehind ? 'text-danger' : 'text-text'}`}>
              {formatVND(Math.round(goalCalc.dailyNeeded))}
            </p>
          </div>
        </div>

        <p className="text-xs text-text-muted text-center">
          Còn <span className="font-bold text-text">{goalCalc.daysRemaining}</span> ngày
          (đã qua {goalCalc.daysElapsed}/{goalCalc.totalDays} ngày)
        </p>
      </div>

      {/* Today stats */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-card border-2 border-border p-4">
          <p className="text-xs text-text-muted font-bold uppercase">Thu hôm nay</p>
          <p className="text-xl font-bold text-income mt-1">{formatVND(stats.todayIncome)}</p>
        </div>
        <div className="bg-card border-2 border-border p-4">
          <p className="text-xs text-text-muted font-bold uppercase">Chi hôm nay</p>
          <p className="text-xl font-bold text-expense mt-1">{formatVND(stats.todayExpense)}</p>
        </div>
      </div>

      {/* Week stats */}
      <div className="bg-card border-2 border-border p-4">
        <h3 className="text-xs text-text-muted font-bold uppercase mb-3">Tuần này</h3>
        <div className="grid grid-cols-3 gap-3 text-center">
          <div>
            <p className="text-xs text-text-muted">Thu</p>
            <p className="text-sm font-bold text-income">{formatVND(stats.weekIncome)}</p>
          </div>
          <div>
            <p className="text-xs text-text-muted">Chi</p>
            <p className="text-sm font-bold text-expense">{formatVND(stats.weekExpense)}</p>
          </div>
          <div>
            <p className="text-xs text-text-muted">Thặng dư</p>
            <p className={`text-sm font-bold ${stats.weekIncome - stats.weekExpense >= 0 ? 'text-income' : 'text-expense'}`}>
              {formatVND(stats.weekIncome - stats.weekExpense)}
            </p>
          </div>
        </div>
      </div>

      {/* Wallet breakdown */}
      <div className="bg-card border-2 border-border p-4">
        <h3 className="text-xs text-text-muted font-bold uppercase mb-3">Theo nguồn tiền</h3>
        {(['MoMo', 'Tiền mặt', 'Thẻ ngân hàng'] as const).map((wallet) => {
          const inc = transactions
            .filter((t) => t.type === 'Income' && t.sourceWallet === wallet)
            .reduce((s, t) => s + t.amount, 0);
          const exp = transactions
            .filter((t) => t.type === 'Expense' && t.sourceWallet === wallet)
            .reduce((s, t) => s + t.amount, 0);
          return (
            <div key={wallet} className="flex items-center justify-between py-2 border-b border-border last:border-b-0">
              <span className="text-sm font-bold text-text">{wallet}</span>
              <div className="text-right">
                <span className="text-xs text-income mr-3">+{formatVND(inc)}</span>
                <span className="text-xs text-expense">-{formatVND(exp)}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick add button */}
      <button
        onClick={onAddTransaction}
        className="w-full bg-primary text-white font-bold py-4 text-lg border-2 border-primary-dark"
      >
        + THÊM GIAO DỊCH
      </button>
    </div>
  );
}
