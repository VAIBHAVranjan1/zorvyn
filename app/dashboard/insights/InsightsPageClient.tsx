"use client";
import InsightCard from "@/app/components/dashboard/insights/InsightCard";
import MonthlyComparisonChart from "@/app/components/dashboard/insights/MonthlyComparisonChart";
import TopCategoriesTable from "@/app/components/dashboard/insights/TopCategoriesTable";
import { useInsights } from "@/app/hooks/useInsights";
import EmptyState from "@/app/components/ui/EmptyState";
import { Lightbulb } from "lucide-react";

export default function InsightsPageClient() {
  const { insights, monthlyComparison } = useInsights();

  return (
    <div className="space-y-5">

      {/* Insight Cards — auto generated */}
      {insights.length === 0 ? (
        <EmptyState
          icon={<Lightbulb size={20} />}
          title="No insights yet"
          description="Add more transactions to generate meaningful insights"
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {insights.map((insight) => (
            <InsightCard key={insight.id} insight={insight} />
          ))}
        </div>
      )}

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Monthly bar chart — wider */}
        <div className="lg:col-span-3">
          <MonthlyComparisonChart />
        </div>

        {/* Top categories — narrower */}
        <div className="lg:col-span-2">
          <TopCategoriesTable />
        </div>
      </div>

      {/* Month over month detail card */}
      {monthlyComparison && (
        <div className="bg-[#111827] border border-white/[0.06] rounded-xl p-4 lg:p-5">
          <p className="text-white/80 text-sm font-semibold mb-4">
            Month-over-Month Detail
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Current month */}
            <div className="space-y-1">
              <p className="text-white/30 text-xs">{monthlyComparison.currentMonth}</p>
              <p className="text-white text-xl font-semibold tabular-nums">
                ₹{monthlyComparison.currentExpense.toLocaleString("en-IN")}
              </p>
              <p className="text-white/30 text-xs">Current expenses</p>
            </div>

            {/* Arrow + change */}
            <div className="flex flex-col items-center justify-center">
              <div
                className={`
                  px-3 py-1.5 rounded-lg text-sm font-bold border
                  ${monthlyComparison.changePercent > 0
                    ? "bg-red-500/10 text-red-400 border-red-500/20"
                    : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                  }
                `}
              >
                {monthlyComparison.changePercent > 0 ? "▲" : "▼"}{" "}
                {Math.abs(monthlyComparison.changePercent)}%
              </div>
              <p className="text-white/20 text-xs mt-1.5">vs previous month</p>
            </div>

            {/* Previous month */}
            <div className="space-y-1 sm:text-right">
              <p className="text-white/30 text-xs">{monthlyComparison.previousMonth}</p>
              <p className="text-white text-xl font-semibold tabular-nums">
                ₹{monthlyComparison.previousExpense.toLocaleString("en-IN")}
              </p>
              <p className="text-white/30 text-xs">Previous expenses</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}