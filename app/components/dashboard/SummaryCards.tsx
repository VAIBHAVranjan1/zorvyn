"use client";
import { TrendingUp, TrendingDown, Wallet, ArrowLeftRight } from "lucide-react";
import Card from "@/app/components/ui/Card";
import { useTransactions } from "@/context/TransationContext";
import { formatCurrency } from "@/lib/formatter";

export default function SummaryCards() {
  const { summary } = useTransactions();
  const { totalBalance, totalIncome, totalExpenses, transactionCount } = summary;

  const CARDS = [
    {
      label: "Total Balance",
      value: formatCurrency(totalBalance),
      icon: Wallet,
      iconClass: totalBalance >= 0 ? "text-emerald-600" : "text-red-600",
      bgClass: totalBalance >= 0 ? "bg-emerald-50" : "bg-red-50",
      valueClass: totalBalance >= 0 ? "text-emerald-700" : "text-red-700",
      sub: "Net available",
    },
    {
      label: "Total Income",
      value: formatCurrency(totalIncome),
      icon: TrendingUp,
      iconClass: "text-emerald-600",
      bgClass: "bg-emerald-50",
      valueClass: "text-slate-900",
      sub: "All time earnings",
    },
    {
      label: "Total Expenses",
      value: formatCurrency(totalExpenses),
      icon: TrendingDown,
      iconClass: "text-red-600",
      bgClass: "bg-red-50",
      valueClass: "text-slate-900",
      sub: "Total spending",
    },
    {
      label: "Transactions",
      value: transactionCount.toString(),
      icon: ArrowLeftRight,
      iconClass: "text-blue-600",
      bgClass: "bg-blue-50",
      valueClass: "text-slate-900",
      sub: "Activity count",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {CARDS.map((card) => {
        const Icon = card.icon;
        return (
          <Card key={card.label} className="p-5 bg-white border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">{card.label}</p>
              <div className={`w-9 h-9 rounded-xl ${card.bgClass} flex items-center justify-center shadow-sm`}>
                <Icon size={18} className={card.iconClass} strokeWidth={2.5} />
              </div>
            </div>
            <p className={`text-2xl font-bold tracking-tight ${card.valueClass}`}>
              {card.value}
            </p>
            <p className="text-slate-400 text-xs mt-1 font-medium">{card.sub}</p>
          </Card>
        );
      })}
    </div>
  );
}