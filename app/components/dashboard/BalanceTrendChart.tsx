"use client";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import Card from "@/app/components/ui/Card";
import { useInsights } from "@/app/hooks/useInsights";
import { formatCurrency } from "@/lib/formatter";
import EmptyState from "@/app/components/ui/EmptyState";
import { LineChart } from "lucide-react";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-3 text-xs shadow-xl ring-1 ring-black/5">
      <p className="text-slate-900 mb-2 font-bold">{label}</p>
      {payload.map((entry: any) => (
        <div key={entry.name} className="flex items-center gap-2 mb-1">
          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-slate-500 capitalize font-medium">{entry.name}:</span>
          <span className="text-slate-900 font-bold">
            {formatCurrency(entry.value)}
          </span>
        </div>
      ))}
    </div>
  );
};

export default function BalanceTrendChart() {
  const { balanceTrend } = useInsights();

  return (
    <Card className="p-5 bg-white border-slate-200">
      <p className="text-slate-900 text-base font-bold mb-6">Balance Trend</p>

      {balanceTrend.length === 0 ? (
        <EmptyState
          icon={<LineChart size={24} className="text-slate-300" />}
          title="No trend data"
          description="Add transactions to visualize your growth"
        />
      ) : (
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={balanceTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#059669" stopOpacity={0.1} />
                <stop offset="95%" stopColor="#059669" stopOpacity={0}    />
              </linearGradient>
              <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#dc2626" stopOpacity={0.1} />
                <stop offset="95%" stopColor="#dc2626" stopOpacity={0}    />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fill: "#64748b", fontSize: 12, fontWeight: 500 }}
              axisLine={false}
              tickLine={false}
              dy={10}
            />
            <YAxis
              tick={{ fill: "#64748b", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#e2e8f0', strokeWidth: 2 }} />
            <Legend verticalAlign="top" align="right" iconType="circle" wrapperStyle={{ paddingBottom: '20px', fontSize: '12px', fontWeight: '600' }} />
            <Area
              name="Income"
              type="monotone"
              dataKey="income"
              stroke="#059669"
              strokeWidth={3}
              fill="url(#incomeGrad)"
              activeDot={{ r: 6, strokeWidth: 0 }}
            />
            <Area
              name="Expense"
              type="monotone"
              dataKey="expense"
              stroke="#dc2626"
              strokeWidth={3}
              fill="url(#expenseGrad)"
              activeDot={{ r: 6, strokeWidth: 0 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </Card>
  );
}