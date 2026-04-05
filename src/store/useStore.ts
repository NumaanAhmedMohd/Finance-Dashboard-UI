import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Role = 'Admin' | 'Viewer';
export type TransactionType = 'Income' | 'Expense';

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  category: string;
  type: TransactionType;
  description?: string;
}

interface AppState {
  role: Role;
  setRole: (role: Role) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  transactions: Transaction[];
  addTransaction: (tx: Omit<Transaction, 'id'>) => void;
  updateTransaction: (id: string, tx: Omit<Transaction, 'id'>) => void;
  deleteTransaction: (id: string) => void;
}

const mockTransactions: Transaction[] = [
  { id: '1', date: '2023-10-01', amount: 5000, category: 'Salary', type: 'Income', description: 'Monthly Salary' },
  { id: '2', date: '2023-10-03', amount: 1500, category: 'Rent', type: 'Expense', description: 'Apartment Rent' },
  { id: '3', date: '2023-10-05', amount: 300, category: 'Groceries', type: 'Expense', description: 'Whole Foods' },
  { id: '4', date: '2023-10-10', amount: 120, category: 'Utilities', type: 'Expense', description: 'Electric Bill' },
  { id: '5', date: '2023-10-15', amount: 200, category: 'Entertainment', type: 'Expense', description: 'Netflix & Spotify' },
  { id: '6', date: '2023-10-20', amount: 800, category: 'Freelance', type: 'Income', description: 'Web Design Project' },
  { id: '7', date: '2023-10-25', amount: 50, category: 'Transport', type: 'Expense', description: 'Uber' },
];

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      role: 'Admin',
      setRole: (role) => set({ role }),
      isDarkMode: false,
      toggleDarkMode: () => set((state) => {
        const newMode = !state.isDarkMode;
        if (newMode) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
        return { isDarkMode: newMode };
      }),
      transactions: mockTransactions,
      addTransaction: (tx) => set((state) => ({
        transactions: [{ ...tx, id: crypto.randomUUID() }, ...state.transactions],
      })),
      updateTransaction: (id, tx) => set((state) => ({
        transactions: state.transactions.map((t) => t.id === id ? { ...tx, id } : t),
      })),
      deleteTransaction: (id) => set((state) => ({
        transactions: state.transactions.filter((t) => t.id !== id),
      })),
    }),
    {
      name: 'finance-dashboard-storage',
      onRehydrateStorage: () => (state) => {
        if (state?.isDarkMode) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      }
    }
  )
);
