"use client";
import {
  createContext,
  useState,
  useContext,
  useMemo,
  ReactNode,
} from "react";
import {
  Transaction,
  NewTransactionInput,
  TransactionContextType,
  FinancialSummary,
} from "@/types";
import { MOCK_TRANSACTIONS } from "@/lib/mockData";

const TransactionContext = createContext<TransactionContextType | undefined>(
  undefined
);

export const useTransactions = () => {
  const context = useContext(TransactionContext);
  if (!context) {
    throw new Error("useTransactions must be used within TransactionProvider");
  }
  return context;
};

const TransactionProvider = ({ children }: { children: ReactNode }) => {
  const [transactions, setTransactions] =
    useState<Transaction[]>(MOCK_TRANSACTIONS);

  // ─── CRUD ───────────────────────────────────────────

  const addTransaction = (input: NewTransactionInput) => {
    const newTransaction: Transaction = {
      ...input,
      id: crypto.randomUUID(),
      // agar user ne date nahi di toh aaj ki date
      date: input.date || new Date().toISOString().split("T")[0],
    };
    setTransactions((prev) => [newTransaction, ...prev]);
  };

  const editTransaction = (id: string, input: NewTransactionInput) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...input } : t))
    );
  };

  const deleteTransaction = (id: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  // ─── DERIVED — Summary Cards ke liye ───────────────
  // useMemo — transactions change hone par hi recalculate hoga

  const summary: FinancialSummary = useMemo(() => {
    const totalIncome = transactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpenses = transactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      totalIncome,
      totalExpenses,
      totalBalance: totalIncome - totalExpenses,
      transactionCount: transactions.length,
    };
  }, [transactions]);

  return (
    <TransactionContext.Provider
      value={{
        transactions,
        addTransaction,
        editTransaction,
        deleteTransaction,
        summary,
      }}
    >
      {children}
    </TransactionContext.Provider>
  );
};

export default TransactionProvider;