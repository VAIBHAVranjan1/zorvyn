import { useMemo } from "react";
import { useTransactions } from "@/context/TransationContext";
import {
  Insight,
  MonthlyComparison,
  CategoryBreakdown,
  BalanceTrendPoint,
  Category,
} from "@/types";
import { CATEGORY_COLORS } from "@/lib/constants";

export const useInsights = () => {
  const { transactions } = useTransactions();

  // ─── 1. Category Breakdown — Pie chart ke liye ─────────────────

  const categoryBreakdown: CategoryBreakdown[] = useMemo(() => {
    const expenseOnly = transactions.filter((t) => t.type === "expense");
    const totalExpense = expenseOnly.reduce((sum, t) => sum + t.amount, 0);

    // Category wise group karo
    const grouped = expenseOnly.reduce<Partial<Record<Category, number>>>(
      (acc, t) => {
        acc[t.category] = (acc[t.category] ?? 0) + t.amount;
        return acc;
      },
      {}
    );

    return Object.entries(grouped)
      .map(([category, amount]) => ({
        category: category as Category,
        amount: amount as number,
        percentage:
          totalExpense > 0
            ? Math.round(((amount as number) / totalExpense) * 100)
            : 0,
        transactionCount: expenseOnly.filter((t) => t.category === category)
          .length,
        color: CATEGORY_COLORS[category as Category],
      }))
      .sort((a, b) => b.amount - a.amount); // highest first
  }, [transactions]);

  // ─── 2. Balance Trend — Line chart ke liye ─────────────────────

  const balanceTrend: BalanceTrendPoint[] = useMemo(() => {
    // Transactions ko month wise group karo
    const monthMap = new Map<
  string,
  { income: number; expense: number; label: string }
>();

    transactions.forEach((t) => {
      const date = new Date(t.date);
      // Key: "2025-03" — sort ke liye
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
      // Label: "Mar 25" — display ke liye
      const label = date.toLocaleDateString("en-IN", {
        month: "short",
        year: "2-digit",
      });

      if (!monthMap.has(key)) {
        monthMap.set(key, { income: 0, expense: 0, label });
      }

      const entry = monthMap.get(key)!;
      if (t.type === "income") entry.income += t.amount;
      else entry.expense += t.amount;
    });

    // Sort by month, then calculate running balance
    return Array.from(monthMap.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([, data]) => ({
        month: data.label,
        income: data.income,
        expense: data.expense,
        balance: data.income - data.expense,
      }));
  }, [transactions]);

  // ─── 3. Monthly Comparison ──────────────────────────────────────

  const monthlyComparison: MonthlyComparison | null = useMemo(() => {
    const now = new Date();
    const currentMonthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;

    const prevDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const prevMonthKey = `${prevDate.getFullYear()}-${String(prevDate.getMonth() + 1).padStart(2, "0")}`;

    const getExpenseForMonth = (key: string) =>
      transactions
        .filter((t) => t.type === "expense" && t.date.startsWith(key))
        .reduce((sum, t) => sum + t.amount, 0);

    const currentExpense = getExpenseForMonth(currentMonthKey);
    const previousExpense = getExpenseForMonth(prevMonthKey);

    // Dono months mein data nahi hai toh null return karo
    if (currentExpense === 0 && previousExpense === 0) return null;

    const changePercent =
      previousExpense > 0
        ? Math.round(((currentExpense - previousExpense) / previousExpense) * 100)
        : 0;

    return {
      currentMonth: now.toLocaleDateString("en-IN", {
        month: "long",
        year: "numeric",
      }),
      previousMonth: prevDate.toLocaleDateString("en-IN", {
        month: "long",
        year: "numeric",
      }),
      currentExpense,
      previousExpense,
      changePercent,
    };
  }, [transactions]);

  // ─── 4. Insights Cards — Auto generated observations ───────────

  const insights: Insight[] = useMemo(() => {
    const result: Insight[] = [];

    // Insight 1 — Highest spending category
    if (categoryBreakdown.length > 0) {
      const top = categoryBreakdown[0];
      result.push({
        id: "top-category",
        title: "Top Spending Category",
        description: `${top.percentage}% of your total expenses`,
        value: top.category,
        trend: "neutral",
        type: "info",
      });
    }

    // Insight 2 — Monthly comparison
    if (monthlyComparison) {
      const { changePercent, currentMonth } = monthlyComparison;
      const increased = changePercent > 0;
      result.push({
        id: "monthly-change",
        title: `${currentMonth} vs Last Month`,
        description: increased
          ? `Spending increased by ${changePercent}% this month`
          : `Spending decreased by ${Math.abs(changePercent)}% this month`,
        value: `${increased ? "+" : ""}${changePercent}%`,
        trend: increased ? "up" : "down",
        type: increased ? "warning" : "success",
      });
    }

    // Insight 3 — Savings rate
    const totalIncome = transactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);
    const totalExpense = transactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);

    if (totalIncome > 0) {
      const savingsRate = Math.round(
        ((totalIncome - totalExpense) / totalIncome) * 100
      );
      result.push({
        id: "savings-rate",
        title: "Savings Rate",
        description:
          savingsRate >= 20
            ? "Great job! You are saving well."
            : "Try to save at least 20% of income",
        value: `${savingsRate}%`,
        trend: savingsRate >= 20 ? "up" : "down",
        type: savingsRate >= 20 ? "success" : "warning",
      });
    }

    // Insight 4 — Most active month
    if (balanceTrend.length > 0) {
      const busiestMonth = balanceTrend.reduce((max, curr) =>
        curr.expense > max.expense ? curr : max
      );
      result.push({
        id: "busiest-month",
        title: "Highest Expense Month",
        description: `Most spending recorded in this month`,
        value: busiestMonth.month,
        trend: "neutral",
        type: "info",
      });
    }

    return result;
  }, [categoryBreakdown, monthlyComparison, balanceTrend, transactions]);

  return {
    categoryBreakdown,
    balanceTrend,
    monthlyComparison,
    insights,
  };
};