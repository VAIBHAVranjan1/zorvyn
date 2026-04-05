"use client";
import { Transaction } from "@/types";
import { formatCurrency, formatDate } from "@/lib/formatter";
import { CATEGORY_COLORS } from "@/lib/constants";
import Badge from "@/app/components/ui/Badge";
import { Pencil, Trash2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

interface TransactionRowProps {
  transaction: Transaction;
  onEdit: (t: Transaction) => void;
  onDelete: (id: string) => void;
}

export default function TransactionRow({
  transaction,
  onEdit,
  onDelete,
}: TransactionRowProps) {
  const { userType } = useAuth();
  const isAdmin = userType === "admin";
  const isIncome = transaction.type === "income";

  return (
    <div
      className="
        flex items-center gap-3 px-6 py-4
        border-b border-slate-100 last:border-0
        hover:bg-slate-50/80 transition-all duration-200 group
      "
    >
      {/* Category indicator dot */}
      <div
        className="w-2.5 h-2.5 rounded-full shrink-0 shadow-sm"
        style={{
          backgroundColor: CATEGORY_COLORS[transaction.category] ?? "#94a3b8",
        }}
      />

      {/* Title + Note (Primary Data) */}
      <div className="flex-1 min-w-0">
        <p className="text-sm text-slate-900 font-bold truncate group-hover:text-emerald-700 transition-colors">
          {transaction.title}
        </p>
        {transaction.note && (
          <p className="text-[11px] text-slate-400 font-medium truncate mt-0.5 italic">
            {transaction.note}
          </p>
        )}
      </div>

      {/* Category Info */}
      <div className="hidden sm:block w-36">
        <span className="text-xs text-slate-500 font-semibold bg-slate-100 px-2 py-1 rounded-md">
          {transaction.category}
        </span>
      </div>

      {/* Date */}
      <div className="hidden md:block w-28 text-right">
        <span className="text-xs text-slate-400 font-bold tabular-nums">
          {formatDate(transaction.date)}
        </span>
      </div>

      {/* Badge Type */}
      <div className="hidden sm:block w-20 text-right">
        <Badge
          label={isIncome ? "Income" : "Expense"}
          variant={isIncome ? "income" : "expense"}
        />
      </div>

      {/* Amount (High Contrast) */}
      <div className="w-28 text-right">
        <span
          className={`
            text-sm font-extrabold tabular-nums tracking-tight
            ${isIncome ? "text-emerald-600" : "text-red-600"}
          `}
        >
          {isIncome ? "+" : "-"} {formatCurrency(transaction.amount)}
        </span>
      </div>

      {/* Admin Actions - Modern Buttons */}
      <div className="w-16 flex justify-end">
        {isAdmin ? (
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
            <button
              onClick={() => onEdit(transaction)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors border border-transparent hover:border-indigo-100"
              title="Edit"
            >
              <Pencil size={14} strokeWidth={2.5} />
            </button>
            <button
              onClick={() => onDelete(transaction.id)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors border border-transparent hover:border-red-100"
              title="Delete"
            >
              <Trash2 size={14} strokeWidth={2.5} />
            </button>
          </div>
        ) : (
          <div className="w-4" /> // Spacer for non-admins to keep alignment
        )}
      </div>
    </div>
  );
}