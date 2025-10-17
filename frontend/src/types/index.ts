// Tipos principais da aplicação

export interface User {
  id: number;
  name: string;
  email: string;
  phone?: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  type: string;
  userId: number;
  name: string;
  email: string;
}

export interface Account {
  id: number;
  name: string;
  description?: string;
  accountType: AccountType;
  balance: number;
  active: boolean;
  createdAt: string;
  updatedAt: string;
  userId: number;
}

export enum AccountType {
  CHECKING = 'CHECKING',
  SAVINGS = 'SAVINGS',
  INVESTMENT = 'INVESTMENT',
  CREDIT_CARD = 'CREDIT_CARD',
  CASH = 'CASH',
  OTHER = 'OTHER'
}

export interface Category {
  id: number;
  name: string;
  description?: string;
  categoryType: CategoryType;
  color?: string;
  icon?: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
  userId: number;
}

export enum CategoryType {
  INCOME = 'INCOME',
  EXPENSE = 'EXPENSE'
}

export interface Transaction {
  id: number;
  description: string;
  amount: number;
  transactionDate: string;
  transactionType: TransactionType;
  notes?: string;
  recurring: boolean;
  recurringFrequency?: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
  userId: number;
  accountId: number;
  categoryId: number;
  account?: Account;
  category?: Category;
}

export enum TransactionType {
  INCOME = 'INCOME',
  EXPENSE = 'EXPENSE',
  TRANSFER = 'TRANSFER'
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}

export interface DashboardData {
  totalBalance: number;
  totalIncome: number;
  totalExpense: number;
  recentTransactions: Transaction[];
  monthlyIncome: number[];
  monthlyExpense: number[];
  categoryExpenses: Array<{
    category: string;
    amount: number;
    color: string;
  }>;
}

export interface CreateAccountRequest {
  name: string;
  description?: string;
  accountType: AccountType;
  balance?: number;
}

export interface CreateCategoryRequest {
  name: string;
  description?: string;
  categoryType: CategoryType;
  color?: string;
  icon?: string;
}

export interface CreateTransactionRequest {
  description: string;
  amount: number;
  transactionDate: string;
  transactionType: TransactionType;
  notes?: string;
  accountId: number;
  categoryId: number;
  recurring?: boolean;
  recurringFrequency?: string;
}
