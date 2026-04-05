import { Category, TransactionFilters } from "@/types";

export const CATEGORIES: Category[] = [
  "Food & Dining", "Transport", "Shopping", "Entertainment",
  "Health", "Utilities", "Rent", "Salary", "Freelance",
  "Investment", "Other",
];

// Pie chart ke liye consistent colors
export const CATEGORY_COLORS: Record<Category, string> = {
  "Food & Dining":  "#f97316",
  "Transport":      "#3b82f6",
  "Shopping":       "#a855f7",
  "Entertainment":  "#ec4899",
  "Health":         "#22c55e",
  "Utilities":      "#eab308",
  "Rent":           "#ef4444",
  "Salary":         "#10b981",
  "Freelance":      "#06b6d4",
  "Investment":     "#8b5cf6",
  "Other":          "#6b7280",
};

export const DEFAULT_FILTERS: TransactionFilters = {
  search: "",
  type: "all",
  category: "all",
  dateFrom: "",
  dateTo: "",
  sortField: "date",
  sortOrder: "desc",
};