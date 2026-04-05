
export type UserType = "admin" | "viewer";

export type TransactionType = "income" | "expense";

export type Category =
  | "Food & Dining"
  | "Transport"
  | "Shopping"
  | "Entertainment"
  | "Health"
  | "Utilities"
  | "Rent"
  | "Salary"
  | "Freelance"
  | "Investment"
  | "Other";

export type SortField = "date" | "amount" | "category";

export type SortOrder = "asc" | "desc";


export interface Transaction {
  id: string;
  title: string;
  amount: number;           
  type: TransactionType;
  category: Category;
  date: string;             
  note?: string;            
}


export interface NewTransactionInput {
  title: string;
  amount: number;
  type: TransactionType;
  category: Category;
  date: string;
  note?: string;
}


// ─────────────────────────────────────────
// SUMMARY / DERIVED DATA
// ─────────────────────────────────────────

export interface FinancialSummary {
  totalBalance: number;     // totalIncome - totalExpenses
  totalIncome: number;
  totalExpenses: number;
  transactionCount: number;
}

// Balance trend chart ke liye — ek point per month
export interface BalanceTrendPoint {
  month: string;            // "Jan", "Feb" etc.
  income: number;
  expense: number;
  balance: number;
}

// Pie/donut chart ke liye — category wise breakdown
export interface CategoryBreakdown {
  category: Category;
  amount: number;
  percentage: number;       // 0-100
  transactionCount: number;
}


// ─────────────────────────────────────────
// INSIGHTS
// ─────────────────────────────────────────

export interface Insight {
  id: string;
  title: string;
  description: string;
  value: string;            // "₹12,000" ya "+23%" — display ready
  trend?: "up" | "down" | "neutral";
  type: "info" | "warning" | "success";
}

export interface MonthlyComparison {
  currentMonth: string;     // "March 2025"
  previousMonth: string;    // "February 2025"
  currentExpense: number;
  previousExpense: number;
  changePercent: number;    // +ve means zyada kharch, -ve means kam
}


// ─────────────────────────────────────────
// FILTERS & SORTING
// ─────────────────────────────────────────

export interface TransactionFilters {
  search: string;
  type: TransactionType | "all";
  category: Category | "all";
  dateFrom: string;         // ISO string ya ""
  dateTo: string;
  sortField: SortField;
  sortOrder: SortOrder;
}


// ─────────────────────────────────────────
// CONTEXT SHAPES
// ─────────────────────────────────────────

export interface AuthContextType {
  userType: UserType;
  changeUserType: () => void;
}

export interface TransactionContextType {
  transactions: Transaction[];
  addTransaction: (input: NewTransactionInput) => void;
  editTransaction: (id: string, input: NewTransactionInput) => void;
  deleteTransaction: (id: string) => void;
  summary: FinancialSummary;
}

export interface FilterContextType {
  filters: TransactionFilters;
  setFilters: (filters: Partial<TransactionFilters>) => void;
  resetFilters: () => void;
  filteredTransactions: Transaction[];
}