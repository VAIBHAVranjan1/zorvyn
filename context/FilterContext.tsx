"use client";
import {
  createContext,
  useState,
  useContext,
  useMemo,
  ReactNode,
} from "react";
import {
  FilterContextType,
  TransactionFilters,
  Transaction,
} from "@/types";
import { DEFAULT_FILTERS } from "@/lib/constants";
import { useTransactions } from "./TransationContext";

const FilterContext = createContext<FilterContextType | undefined>(undefined);

export const useFilters = () => {
  const context = useContext(FilterContext);
  if (!context) {
    throw new Error("useFilters must be used within FilterProvider");
  }
  return context;
};

const FilterProvider = ({ children }: { children: ReactNode }) => {
  const { transactions } = useTransactions(); // parent context se data
  const [filters, setFiltersState] =
    useState<TransactionFilters>(DEFAULT_FILTERS);

  // Partial update — sirf jo fields change ho wo pass karo
  // e.g. setFilters({ search: "amazon" }) — baaki filters same rahenge
  const setFilters = (partial: Partial<TransactionFilters>) => {
    setFiltersState((prev) => ({ ...prev, ...partial }));
  };

  const resetFilters = () => setFiltersState(DEFAULT_FILTERS);

  // ─── DERIVED — filtered + sorted list ──────────────

  const filteredTransactions: Transaction[] = useMemo(() => {
    let result = [...transactions];

    // 1. Search — title ya note mein dhundo
    if (filters.search.trim()) {
      const query = filters.search.toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(query) ||
          t.note?.toLowerCase().includes(query) ||
          t.category.toLowerCase().includes(query)
      );
    }

    // 2. Type filter — income / expense / all
    if (filters.type !== "all") {
      result = result.filter((t) => t.type === filters.type);
    }

    // 3. Category filter
    if (filters.category !== "all") {
      result = result.filter((t) => t.category === filters.category);
    }

    // 4. Date range
    if (filters.dateFrom) {
      result = result.filter((t) => t.date >= filters.dateFrom);
    }
    if (filters.dateTo) {
      result = result.filter((t) => t.date <= filters.dateTo);
    }

    // 5. Sort
    result.sort((a, b) => {
      let comparison = 0;

      if (filters.sortField === "date") {
        comparison = a.date.localeCompare(b.date);
      } else if (filters.sortField === "amount") {
        comparison = a.amount - b.amount;
      } else if (filters.sortField === "category") {
        comparison = a.category.localeCompare(b.category);
      }

      return filters.sortOrder === "asc" ? comparison : -comparison;
    });

    return result;
  }, [transactions, filters]); // dono badlenge toh recalculate

  return (
    <FilterContext.Provider
      value={{ filters, setFilters, resetFilters, filteredTransactions }}
    >
      {children}
    </FilterContext.Provider>
  );
};

export default FilterProvider;