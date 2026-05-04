import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Transaction, TransactionType, SourceWallet } from '../types';

function uuid(): string {
  return crypto.randomUUID();
}

interface TransactionState {
  transactions: Transaction[];
  addTransaction: (tx: Omit<Transaction, 'id'>) => void;
  updateTransaction: (id: string, tx: Partial<Omit<Transaction, 'id'>>) => void;
  deleteTransaction: (id: string) => void;
}

const MOCK_DATA: Transaction[] = [
  {
    id: uuid(),
    type: 'Income',
    amount: 320000,
    category: 'Grab',
    sourceWallet: 'MoMo',
    note: 'Chạy buổi sáng',
    date: new Date(Date.now() - 0 * 86400000).toISOString(),
    tags: ['#feliz-2025'],
  },
  {
    id: uuid(),
    type: 'Income',
    amount: 185000,
    category: 'TADA',
    sourceWallet: 'Tiền mặt',
    note: 'Chạy buổi chiều',
    date: new Date(Date.now() - 0 * 86400000).toISOString(),
    tags: [],
  },
  {
    id: uuid(),
    type: 'Income',
    amount: 420000,
    category: 'Grab',
    sourceWallet: 'MoMo',
    note: 'Chạy tối khuya',
    date: new Date(Date.now() - 1 * 86400000).toISOString(),
    tags: [],
  },
  {
    id: uuid(),
    type: 'Income',
    amount: 250000,
    category: 'be',
    sourceWallet: 'Thẻ ngân hàng',
    note: 'Chạy sáng sớm',
    date: new Date(Date.now() - 1 * 86400000).toISOString(),
    tags: [],
  },
  {
    id: uuid(),
    type: 'Income',
    amount: 380000,
    category: 'XanhSM',
    sourceWallet: 'MoMo',
    note: 'Chạy cả ngày',
    date: new Date(Date.now() - 2 * 86400000).toISOString(),
    tags: [],
  },
  {
    id: uuid(),
    type: 'Expense',
    amount: 55000,
    category: 'Phương tiện',
    subCategory: 'Sạc pin',
    sourceWallet: 'MoMo',
    note: 'Sạc pin xe điện',
    date: new Date(Date.now() - 0 * 86400000).toISOString(),
    tags: [],
  },
  {
    id: uuid(),
    type: 'Expense',
    amount: 900000,
    category: 'Phương tiện',
    subCategory: 'Nâng cấp/Bảo dưỡng xe',
    sourceWallet: 'Tiền mặt',
    note: 'Làm phuộc 900k',
    date: new Date(Date.now() - 2 * 86400000).toISOString(),
    tags: [],
  },
  {
    id: uuid(),
    type: 'Expense',
    amount: 45000,
    category: 'Cá nhân & Giải trí',
    subCategory: 'Ăn uống',
    sourceWallet: 'Tiền mặt',
    note: 'Cơm trưa',
    date: new Date(Date.now() - 0 * 86400000).toISOString(),
    tags: [],
  },
  {
    id: uuid(),
    type: 'Expense',
    amount: 80000,
    category: 'Cá nhân & Giải trí',
    subCategory: 'Billiards 9-ball',
    sourceWallet: 'Tiền mặt',
    note: 'Chơi bida tối',
    date: new Date(Date.now() - 1 * 86400000).toISOString(),
    tags: ['#bida'],
  },
  {
    id: uuid(),
    type: 'Expense',
    amount: 35000,
    category: 'Cá nhân & Giải trí',
    subCategory: 'Cà phê',
    sourceWallet: 'MoMo',
    note: 'Cà phê sáng',
    date: new Date(Date.now() - 1 * 86400000).toISOString(),
    tags: [],
  },
  {
    id: uuid(),
    type: 'Income',
    amount: 290000,
    category: 'Grab',
    sourceWallet: 'MoMo',
    note: 'Chạy buổi trưa',
    date: new Date(Date.now() - 3 * 86400000).toISOString(),
    tags: [],
  },
  {
    id: uuid(),
    type: 'Expense',
    amount: 150000,
    category: 'Cá nhân & Giải trí',
    subCategory: 'Đồ thể thao (Cầu lông)',
    sourceWallet: 'Thẻ ngân hàng',
    note: 'Mua cầu lông Yonex',
    date: new Date(Date.now() - 3 * 86400000).toISOString(),
    tags: ['#yonex'],
  },
];

export const useTransactionStore = create<TransactionState>()(
  persist(
    (set) => ({
      transactions: MOCK_DATA,
      addTransaction: (tx) =>
        set((state) => ({
          transactions: [{ ...tx, id: uuid() }, ...state.transactions],
        })),
      updateTransaction: (id, updates) =>
        set((state) => ({
          transactions: state.transactions.map((t) =>
            t.id === id ? { ...t, ...updates } : t
          ),
        })),
      deleteTransaction: (id) =>
        set((state) => ({
          transactions: state.transactions.filter((t) => t.id !== id),
        })),
    }),
    { name: 'transaction-store' }
  )
);
