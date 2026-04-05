"use client";
import Card from "@/app/components/ui/Card";
import { useInsights } from "@/app/hooks/useInsights";
import { formatCurrency } from "@/lib/formatter";
import EmptyState from "@/app/components/ui/EmptyState";
import { LayoutList } from "lucide-react";
import { CATEGORY_COLORS } from "@/lib/constants";

export default function TopCategoriesTable() {
  const { categoryBreakdown } = useInsights();
  const top = categoryBreakdown.slice(0, 6);

  return (
    <Card className="p-4 lg:p-5">
      <p className="text-white/80 text-sm font-semibold mb-4">
        Top Spending Categories
      </p>

      {top.length === 0 ? (
        <EmptyState
          icon={<LayoutList size={20} />}
          title="No category data"
          description="Add expense transactions to see category breakdown"
        />
      ) : (
        <div className="space-y-3">
          {top.map((item, i) => (
            <div key={item.category}>
              {/* Label row */}
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-white/20 text-xs tabular-nums w-4">
                    #{i + 1}
                  </span>
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{
                      backgroundColor:
                        CATEGORY_COLORS[item.category] ?? "#6b7280",
                    }}
                  />
                  <span className="text-sm text-white/70">{item.category}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-white/30">
                    {item.transactionCount} txn
                    {item.transactionCount !== 1 ? "s" : ""}
                  </span>
                  <span className="text-sm text-white/80 font-semibold tabular-nums">
                    {formatCurrency(item.amount)}
                  </span>
                  <span className="text-xs text-white/30 w-8 text-right">
                    {item.percentage}%
                  </span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="h-1 bg-white/[0.04] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width:           `${item.percentage}%`,
                    backgroundColor: CATEGORY_COLORS[item.category] ?? "#6b7280",
                    opacity:         0.7,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}