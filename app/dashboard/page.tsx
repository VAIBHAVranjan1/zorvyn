import SummaryCards from "@/app/components/dashboard/SummaryCards";
import BalanceTrendChart from "@/app/components/dashboard/BalanceTrendChart";
import SpendingBreakdownChart from "@/app/components/dashboard/SpendingBreakdownChart";

export default function DashboardPage() {
  return (
    <div className="space-y-4 lg:space-y-5">

      {/* Row 1 — Summary Cards */}
      <SummaryCards />

      {/* Row 2 — Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Balance Trend — wider */}
        <div className="lg:col-span-3">
          <BalanceTrendChart />
        </div>
        {/* Spending Breakdown — narrower */}
        <div className="lg:col-span-2">
          <SpendingBreakdownChart />
        </div>
      </div>

    </div>
  );
}