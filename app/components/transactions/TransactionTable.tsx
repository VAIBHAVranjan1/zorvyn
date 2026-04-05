"use client";
import { useState } from "react";
import { ArrowLeftRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Transaction } from "@/types";
import TransactionRow from "./TransactionRow";
import EmptyState from "@/app/components/ui/EmptyState";
import { useTransactions } from "@/context/TransationContext";
import { useFilters } from "@/context/FilterContext";
import { formatCurrency } from "@/lib/formatter";

interface TransactionTableProps {
  onEdit: (t: Transaction) => void;
}

const PAGE_SIZE = 10;

export default function TransactionTable({ onEdit }: TransactionTableProps) {
  const { deleteTransaction } = useTransactions();
  const { filteredTransactions } = useFilters();
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(filteredTransactions.length / PAGE_SIZE);
  const paginated = filteredTransactions.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  // Filtered totals
  const filteredIncome = filteredTransactions
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + t.amount, 0);
  const filteredExpense = filteredTransactions
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + t.amount, 0);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">

      {/* Table header - Light & Clean */}
      <div className="flex items-center gap-3 px-6 py-4 bg-slate-50/50 border-b border-slate-100">
        <div className="w-2" />
        <p className="flex-1 text-[11px] text-slate-400 font-bold uppercase tracking-widest">
          Title
        </p>
        <p className="hidden sm:block w-36 text-[11px] text-slate-400 font-bold uppercase tracking-widest">
          Category
        </p>
        <p className="hidden md:block w-28 text-right text-[11px] text-slate-400 font-bold uppercase tracking-widest">
          Date
        </p>
        <p className="hidden sm:block w-20 text-right text-[11px] text-slate-400 font-bold uppercase tracking-widest">
          Type
        </p>
        <p className="w-28 text-right text-[11px] text-slate-400 font-bold uppercase tracking-widest">
          Amount
        </p>
        <div className="w-16" />
      </div>

      {/* Rows */}
      <div className="divide-y divide-slate-50">
        {paginated.length === 0 ? (
          <div className="py-12">
            <EmptyState
              icon={<ArrowLeftRight size={32} className="text-slate-300" />}
              title="No transactions found"
              description="Try adjusting your filters or add a new transaction"
            />
          </div>
        ) : (
          paginated.map((t) => (
            <TransactionRow
              key={t.id}
              transaction={t}
              onEdit={onEdit}
              onDelete={deleteTransaction}
            />
          ))
        )}
      </div>

      {/* Footer — Stats & Pagination */}
      {filteredTransactions.length > 0 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-4 bg-slate-50/30 border-t border-slate-100">
          
          {/* Detailed Totals */}
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-tight">
              {filteredTransactions.length} Items
            </span>
            <div className="flex items-center gap-3 bg-white px-3 py-1.5 rounded-full border border-slate-200 shadow-sm">
              <span className="text-emerald-600 font-bold text-xs">
                In: +{formatCurrency(filteredIncome)}
              </span>
              <div className="w-px h-3 bg-slate-200" />
              <span className="text-red-600 font-bold text-xs">
                Out: -{formatCurrency(filteredExpense)}
              </span>
            </div>
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center gap-3">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="p-2 rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-sm"
              >
                <ChevronLeft size={16} />
              </button>
              
              <div className="flex items-center gap-1">
                <span className="text-xs font-bold text-slate-900 tabular-nums">
                  {page}
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  / {totalPages}
                </span>
              </div>

              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="p-2 rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-sm"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}