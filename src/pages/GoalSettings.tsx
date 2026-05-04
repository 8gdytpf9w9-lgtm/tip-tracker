import { useState } from 'react';
import { useGoalStore } from '../store/goalStore';
import { useTransactionStore } from '../store/transactionStore';
import ProgressBar from '../components/ProgressBar';
import { formatVND, daysBetween } from '../utils/format';

function toLocalDate(iso: string): string {
  return new Date(iso).toISOString().split('T')[0];
}

export default function GoalSettings() {
  const goal = useGoalStore((s) => s.goal);
  const updateGoal = useGoalStore((s) => s.updateGoal);
  const transactions = useTransactionStore((s) => s.transactions);

  const [editing, setEditing] = useState(false);
  const [targetAmount, setTargetAmount] = useState(goal.targetAmount.toString());
  const [startDate, setStartDate] = useState(toLocalDate(goal.startDate));
  const [endDate, setEndDate] = useState(toLocalDate(goal.endDate));

  const totalIncome = transactions
    .filter((t) => t.type === 'Income')
    .reduce((s, t) => s + t.amount, 0);
  const totalExpense = transactions
    .filter((t) => t.type === 'Expense')
    .reduce((s, t) => s + t.amount, 0);
  const surplus = totalIncome - totalExpense;

  const totalDays = daysBetween(goal.startDate, goal.endDate);
  const daysElapsed = daysBetween(goal.startDate, new Date().toISOString());
  const daysRemaining = Math.max(totalDays - daysElapsed, 0);
  const remaining = Math.max(goal.targetAmount - surplus, 0);
  const dailyNeeded = daysRemaining > 0 ? remaining / daysRemaining : remaining;
  const expectedProgress = totalDays > 0 ? (daysElapsed / totalDays) * goal.targetAmount : 0;
  const isBehind = surplus < expectedProgress;

  const handleSave = () => {
    updateGoal({
      targetAmount: Number(targetAmount),
      startDate: new Date(startDate).toISOString(),
      endDate: new Date(endDate).toISOString(),
    });
    setEditing(false);
  };

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold text-text">Mục tiêu tài chính</h1>

      {/* Progress overview */}
      <div className="bg-card border-2 border-border p-4 space-y-3">
        <div className="flex justify-between items-center">
          <h2 className="text-sm font-bold text-text uppercase">Tiến độ</h2>
          <span className={`text-xs font-bold px-2 py-1 ${
            isBehind
              ? 'bg-danger-light text-danger border border-danger'
              : 'bg-success-light text-success border border-success'
          }`}>
            {isBehind ? 'CHẬM TIẾN ĐỘ' : 'ĐÚNG TIẾN ĐỘ'}
          </span>
        </div>

        <ProgressBar
          current={Math.max(surplus, 0)}
          target={goal.targetAmount}
          isBehind={isBehind}
        />

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-surface-dark border border-border p-3 text-center">
            <p className="text-xs text-text-muted font-medium">Đã tích lũy</p>
            <p className="text-lg font-bold text-income">{formatVND(Math.max(surplus, 0))}</p>
          </div>
          <div className="bg-surface-dark border border-border p-3 text-center">
            <p className="text-xs text-text-muted font-medium">Mục tiêu</p>
            <p className="text-lg font-bold text-text">{formatVND(goal.targetAmount)}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="bg-surface-dark border border-border p-2">
            <p className="text-xs text-text-muted">Còn thiếu</p>
            <p className="text-sm font-bold text-expense">{formatVND(remaining)}</p>
          </div>
          <div className="bg-surface-dark border border-border p-2">
            <p className="text-xs text-text-muted">Còn lại</p>
            <p className="text-sm font-bold text-text">{daysRemaining} ngày</p>
          </div>
          <div className="bg-surface-dark border border-border p-2">
            <p className="text-xs text-text-muted">Cần/ngày</p>
            <p className={`text-sm font-bold ${isBehind ? 'text-danger' : 'text-income'}`}>
              {formatVND(Math.round(dailyNeeded))}
            </p>
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="bg-card border-2 border-border p-4">
        <h3 className="text-xs text-text-muted font-bold uppercase mb-3">Tổng kết dòng tiền</h3>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-sm text-text">Tổng thu nhập</span>
            <span className="text-sm font-bold text-income">+{formatVND(totalIncome)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-text">Tổng chi tiêu</span>
            <span className="text-sm font-bold text-expense">-{formatVND(totalExpense)}</span>
          </div>
          <div className="border-t-2 border-border pt-2 flex justify-between">
            <span className="text-sm font-bold text-text">Thặng dư</span>
            <span className={`text-sm font-bold ${surplus >= 0 ? 'text-income' : 'text-expense'}`}>
              {formatVND(surplus)}
            </span>
          </div>
        </div>
      </div>

      {/* Edit goal */}
      <div className="bg-card border-2 border-border p-4">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-xs text-text-muted font-bold uppercase">Cài đặt mục tiêu</h3>
          {!editing && (
            <button
              onClick={() => setEditing(true)}
              className="text-xs font-bold text-primary border border-primary px-3 py-1"
            >
              CHỈNH SỬA
            </button>
          )}
        </div>

        {editing ? (
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-bold text-text mb-1">Mục tiêu (VNĐ)</label>
              <input
                type="number"
                value={targetAmount}
                onChange={(e) => setTargetAmount(e.target.value)}
                className="w-full border-2 border-border px-4 py-3 bg-surface-dark text-text font-bold focus:outline-none focus:border-primary"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-bold text-text mb-1">Bắt đầu</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full border-2 border-border px-4 py-3 bg-surface-dark text-text focus:outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-text mb-1">Kết thúc</label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full border-2 border-border px-4 py-3 bg-surface-dark text-text focus:outline-none focus:border-primary"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleSave}
                className="flex-1 bg-primary text-white font-bold py-3"
              >
                LƯU
              </button>
              <button
                onClick={() => setEditing(false)}
                className="flex-1 border-2 border-border text-text-muted font-bold py-3"
              >
                HỦY
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-text-muted">Mục tiêu</span>
              <span className="font-bold text-text">{formatVND(goal.targetAmount)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted">Thời gian</span>
              <span className="font-bold text-text">{totalDays} ngày</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted">Tiến độ</span>
              <span className="font-bold text-text">{daysElapsed}/{totalDays} ngày</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
