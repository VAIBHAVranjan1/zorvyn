"use client";
import {
  BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from "recharts";
import Card from "@/app/components/ui/Card";
import { useInsights } from "@/app/hooks/useInsights";
import { formatCurrency } from "@/lib/formatter";
import EmptyState from "@/app/components/ui/EmptyState";
import { BarChart2 } from "lucide-react";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#1a2235] border border-white/10 rounded-xl p-3 text-xs shadow-xl">
      <p className="text-white/50 mb-1.5 font-medium">{label}</p>
      <p className="text-white font-semibold">
        {formatCurrency(payload[0].value)}
      </p>
    </div>
  );
};

export default function MonthlyComparisonChart() {
  const { monthlyComparison, balanceTrend } = useInsights();

  // Bar chart data — expense per month
  const chartData = balanceTrend.map((point) => ({
    month:   point.month,
    expense: point.expense,
    income:  point.income,
  }));

  return (
    <Card className="p-4 lg:p-5">
      <div className="flex items-start justify-between mb-4">
        <p className="text-white/80 text-sm font-semibold">Monthly Overview</p>

        {/* Month-over-month badge */}
        {monthlyComparison && (
          <div
            className={`
              px-2.5 py-1 rounded-lg text-xs font-semibold border
              ${monthlyComparison.changePercent > 0
                ? "bg-red-500/10 text-red-400 border-red-500/20"
                : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
              }
            `}
          >
            {monthlyComparison.changePercent > 0 ? "+" : ""}
            {monthlyComparison.changePercent}% vs last month
          </div>
        )}
      </div>

      {chartData.length === 0 ? (
        <EmptyState
          icon={<BarChart2 size={20} />}
          title="No monthly data"
          description="Transactions across multiple months will appear here"
        />
      ) : (
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={chartData} barGap={4}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#ffffff08"
              vertical={false}
            />
            <XAxis
              dataKey="month"
              tick={{ fill: "#ffffff30", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "#ffffff30", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "#ffffff05" }} />

            {/* Income bars */}
            <Bar dataKey="income" radius={[4, 4, 0, 0]} maxBarSize={28}>
              {chartData.map((_, i) => (
                <Cell key={i} fill="#10b981" opacity={0.7} />
              ))}
            </Bar>

            {/* Expense bars */}
            <Bar dataKey="expense" radius={[4, 4, 0, 0]} maxBarSize={28}>
              {chartData.map((_, i) => (
                <Cell key={i} fill="#ef4444" opacity={0.7} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}

      {/* Legend */}
      <div className="flex items-center gap-4 mt-3">
        {[
          { label: "Income",  color: "#10b981" },
          { label: "Expense", color: "#ef4444" },
        ].map(({ label, color }) => (
          <div key={label} className="flex items-center gap-1.5">
            <span
              className="w-2.5 h-2.5 rounded-sm"
              style={{ backgroundColor: color, opacity: 0.7 }}
            />
            <span className="text-xs text-white/30">{label}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}