import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { FinancialGoal } from '../types';

interface GoalState {
  goal: FinancialGoal;
  updateGoal: (goal: Partial<FinancialGoal>) => void;
  resetGoal: () => void;
}

const now = new Date();
const threeMonthsLater = new Date(now);
threeMonthsLater.setMonth(threeMonthsLater.getMonth() + 3);

const DEFAULT_GOAL: FinancialGoal = {
  targetAmount: 50000000,
  startDate: now.toISOString(),
  endDate: threeMonthsLater.toISOString(),
  currentSaved: 0,
};

export const useGoalStore = create<GoalState>()(
  persist(
    (set) => ({
      goal: DEFAULT_GOAL,
      updateGoal: (updates) =>
        set((state) => ({
          goal: { ...state.goal, ...updates },
        })),
      resetGoal: () => set({ goal: DEFAULT_GOAL }),
    }),
    { name: 'goal-store' }
  )
);
