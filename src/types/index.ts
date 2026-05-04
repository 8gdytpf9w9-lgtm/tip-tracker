export type TransactionType = 'Income' | 'Expense';

export type SourceWallet = 'MoMo' | 'Tiền mặt' | 'Thẻ ngân hàng';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  subCategory?: string;
  sourceWallet: SourceWallet;
  note: string;
  date: string; // ISO 8601
  tags: string[];
}

export interface FinancialGoal {
  targetAmount: number;
  startDate: string;
  endDate: string;
  currentSaved: number;
}

export const INCOME_CATEGORIES = ['TADA', 'Grab', 'be', 'XanhSM'] as const;

export const EXPENSE_CATEGORIES: Record<string, string[]> = {
  'Phương tiện': ['Sạc pin', 'Nâng cấp/Bảo dưỡng xe', 'Rửa xe'],
  'Cá nhân & Giải trí': [
    'Build PC/Linh kiện',
    'Billiards 9-ball',
    'Đồ thể thao (Cầu lông)',
    'Ăn uống',
    'Cà phê',
  ],
};

export const SOURCE_WALLETS: SourceWallet[] = ['MoMo', 'Tiền mặt', 'Thẻ ngân hàng'];
