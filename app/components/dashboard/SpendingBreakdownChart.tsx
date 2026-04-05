"use client";
import {
  PieChart, Pie, Cell,
  Tooltip, ResponsiveContainer,
} from "recharts";
import Card from "@/app/components/ui/Card";
import { useInsights } from "@/app/hooks/useInsights";
import { formatCurrency } from "@/lib/formatter";
import EmptyState from "@/app/components/ui/EmptyState";
import { PieChart as PieIcon } from "lucide-react";

const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-3 text-xs shadow-xl ring-1 ring-black/5">
      <p className="text-slate-900 font-bold text-sm">{d.category}</p>
      <div className="h-px bg-slate-100 my-1.5" />
      <p className="text-emerald-600 font-bold text-base">{formatCurrency(d.amount)}</p>
      <p className="text-slate-400 font-medium">{d.percentage}% of total</p>
    </div>
  );
};

export default function SpendingBreakdownChart() {
  const { categoryBreakdown } = useInsights();

  const top5 = categoryBreakdown.slice(0, 5);
  const rest = categoryBreakdown.slice(5);
  const othersAmount = rest.reduce((s, c) => s + c.amount, 0);
  const chartData = othersAmount > 0
      ? [...top5, { category: "Other", amount: othersAmount, percentage: 0 }]
      : top5;

  const COLORS = ["#059669", "#2563eb", "#d97706", "#7c3aed", "#db2777", "#94a3b8"];

  return (
    <Card className="p-5 bg-white border-slate-200">
      <p className="text-slate-900 text-base font-bold mb-6">Spending Breakdown</p>

      {categoryBreakdown.length === 0 ? (
        <EmptyState
          icon={<PieIcon size={24} className="text-slate-300" />}
          title="No data yet"
          description="Expenses will appear here"
        />
      ) : (
        <div className="flex flex-col gap-6">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={85}
                dataKey="amount"
                paddingAngle={4}
                stroke="none"
              >
                {chartData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>

          <div className="grid grid-cols-1 gap-2">
            {chartData.map((item, i) => (
              <div key={item.category} className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                  <span className="text-sm text-slate-700 font-semibold">{item.category}</span>
                </div>
                <div className="text-right">
                  <p className="text-sm text-slate-900 font-bold">{formatCurrency(item.amount)}</p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">{item.percentage}%</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
}