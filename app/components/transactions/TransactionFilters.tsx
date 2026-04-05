"use client";
import { Search, X, Filter } from "lucide-react";
import { useFilters } from "@/context/FilterContext";
import { CATEGORIES } from "@/lib/constants";
import Button from "@/app/components/ui/Button";

export default function TransactionFilters() {
  const { filters, setFilters, resetFilters } = useFilters();

  const hasActiveFilters =
    filters.search ||
    filters.type !== "all" ||
    filters.category !== "all" ||
    filters.dateFrom ||
    filters.dateTo;

  // Base style for all light-mode inputs
  const inputBaseStyles = `
    bg-white border border-slate-200 rounded-xl
    px-3 py-2 text-sm text-slate-700 font-semibold
    placeholder:text-slate-400
    focus:outline-none focus:ring-4 focus:ring-emerald-500/5 focus:border-emerald-500
    transition-all cursor-pointer shadow-sm hover:border-slate-300
  `;

  return (
    <div className="space-y-4">
      {/* Row 1 — Search + Reset */}
      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            placeholder="Search transactions..."
            value={filters.search}
            onChange={(e) => setFilters({ search: e.target.value })}
            className={`w-full pl-10 pr-10 ${inputBaseStyles}`}
          />
          {filters.search && (
            <button
              onClick={() => setFilters({ search: "" })}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1 hover:bg-slate-100 rounded-full transition-colors"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {hasActiveFilters && (
          <Button 
            variant="danger" 
            onClick={resetFilters} 
            className="px-5 py-2 h-full text-xs font-bold uppercase tracking-widest bg-red-50 text-red-600 border-red-100 hover:bg-red-100"
            icon={<X size={14} />}
          >
            Clear Filters
          </Button>
        )}
      </div>

      {/* Row 2 — Selectors Grid */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Filter Label Indicator */}
        <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-lg border border-slate-200/50">
           <Filter size={14} className="text-slate-500" />
           <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">Quick Filters</span>
        </div>

        {/* Type Select */}
        <select
          value={filters.type}
          onChange={(e) =>
            setFilters({ type: e.target.value as typeof filters.type })
          }
          className={`${inputBaseStyles} text-xs py-1.5 min-w-[120px]`}
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        {/* Category Select */}
        <select
          value={filters.category}
          onChange={(e) =>
            setFilters({ category: e.target.value as typeof filters.category })
          }
          className={`${inputBaseStyles} text-xs py-1.5 min-w-[140px]`}
        >
          <option value="all">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        {/* Date Grouping */}
        <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-slate-200 shadow-sm">
           <input
             type="date"
             value={filters.dateFrom}
             onChange={(e) => setFilters({ dateFrom: e.target.value })}
             className="bg-transparent border-none text-xs font-bold text-slate-600 focus:ring-0 p-1 cursor-pointer"
           />
           <span className="text-slate-300 font-light px-1">|</span>
           <input
             type="date"
             value={filters.dateTo}
             onChange={(e) => setFilters({ dateTo: e.target.value })}
             className="bg-transparent border-none text-xs font-bold text-slate-600 focus:ring-0 p-1 cursor-pointer"
           />
        </div>

        {/* Sort Select — Pushed to right on desktop */}
        <div className="flex-1 min-w-[160px] md:flex-none md:ml-auto">
          <select
            value={`${filters.sortField}-${filters.sortOrder}`}
            onChange={(e) => {
              const [field, order] = e.target.value.split("-");
              setFilters({
                sortField: field as typeof filters.sortField,
                sortOrder: order as typeof filters.sortOrder,
              });
            }}
            className={`${inputBaseStyles} w-full text-xs py-1.5 bg-slate-900 text-black hover:text-white border-transparent hover:bg-slate-800 focus:ring-slate-900/10`}
          >
            <option value="date-desc">Newest First</option>
            <option value="date-asc">Oldest First</option>
            <option value="amount-desc">Amount (High to Low)</option>
            <option value="amount-asc">Amount (Low to High)</option>
            <option value="category-asc">Category (A-Z)</option>
          </select>
        </div>
      </div>
    </div>
  );
}