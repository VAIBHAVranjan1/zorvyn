import { useMemo } from "react";
import { useFilters } from "@/context/FilterContext";
import { useTransactions as useRawTransactions } from "@/context/TransationContext";
import { Transaction } from "@/types";
import { formatCurrency } from "@/lib/formatter";

// Transactions table + export ke liye useful derived data
export const useTransactionUtils = () => {
  const { filteredTransactions } = useFilters();
  const { summary } = useRawTransactions();

  // Filtered results ka summary — filter lagne ke baad kitna income/expense
  const filteredSummary = useMemo(() => {
    const income = filteredTransactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);

    const expense = filteredTransactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      income,
      expense,
      count: filteredTransactions.length,
    };
  }, [filteredTransactions]);

  // CSV Export ke liye
  const exportToCSV = () => {
    const headers = ["Date", "Title", "Category", "Type", "Amount", "Note"];

    const rows = filteredTransactions.map((t: Transaction) => [
      t.date,
      t.title,
      t.category,
      t.type,
      t.amount.toString(),
      t.note ?? "",
    ]);

    const csvContent = [headers, ...rows]
      .map((row) => row.map((cell) => `"${cell}"`).join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `transactions_${new Date().toISOString().split("T")[0]}.csv`;
    link.click();

    URL.revokeObjectURL(url);
  };

  // JSON Export
  const exportToJSON = () => {
    const json = JSON.stringify(filteredTransactions, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `transactions_${new Date().toISOString().split("T")[0]}.json`;
    link.click();

    URL.revokeObjectURL(url);
  };

  return {
    filteredTransactions,
    filteredSummary,
    totalSummary: summary,
    exportToCSV,
    exportToJSON,
  };
};