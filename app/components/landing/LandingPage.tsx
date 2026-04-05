"use client";
import Link from "next/link";
import {
  TrendingUp, ArrowRight, LayoutDashboard,
  ArrowLeftRight, Lightbulb, Shield, Eye,
  Wallet, PieChart, BarChart2,
} from "lucide-react";

const FEATURES = [
  {
    icon: LayoutDashboard,
    title: "Overview Dashboard",
    description:
      "Balance summary, income vs expense trend, and category breakdown — all at a glance.",
    color: "emerald",
  },
  {
    icon: ArrowLeftRight,
    title: "Transaction Management",
    description:
      "Browse, filter, search, and sort every transaction. Export as CSV or JSON anytime.",
    color: "blue",
  },
  {
    icon: Lightbulb,
    title: "Smart Insights",
    description:
      "Auto-generated observations — savings rate, top categories, and month-over-month trends.",
    color: "amber",
  },
];

const STATS = [
  { icon: Wallet,   label: "Track Balance",   value: "Real-time" },
  { icon: PieChart, label: "Spending Breakdown", value: "By Category" },
  { icon: BarChart2,label: "Monthly Trends",   value: "Visual Charts" },
  { icon: Shield,   label: "Role-based UI",    value: "Admin & Viewer" },
];

const COLOR_MAP: Record<string, { border: string; bg: string; text: string; icon: string }> = {
  emerald: {
    border: "border-emerald-100",
    bg:     "bg-emerald-50",
    text:   "text-emerald-700",
    icon:   "text-emerald-600",
  },
  blue: {
    border: "border-blue-100",
    bg:     "bg-blue-50",
    text:   "text-blue-700",
    icon:   "text-blue-600",
  },
  amber: {
    border: "border-amber-100",
    bg:     "bg-amber-50",
    text:   "text-amber-700",
    icon:   "text-amber-600",
  },
};

export default function LandingPage() {
  return (
    <main
      className="min-h-screen bg-slate-50 text-slate-900 overflow-x-hidden"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* ── Grid background ───────────────────────────────── */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.4]"
        style={{
          backgroundImage: `
            linear-gradient(#e2e8f0 1px, transparent 1px),
            linear-gradient(90deg, #e2e8f0 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10">

        {/* ── Navbar ────────────────────────────────────────── */}
        <nav className="flex items-center justify-between px-6 lg:px-12 py-5 bg-white/70 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-200">
              <TrendingUp size={16} className="text-white" strokeWidth={2.5} />
            </div>
            <span className="text-slate-900 font-bold tracking-tight text-lg">
              FinTrack
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2">
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-medium">
                <Shield size={12} /> Admin
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-500 text-xs font-medium">
                <Eye size={12} /> Viewer
              </span>
            </div>

            <Link
              href="/dashboard"
              className="
                flex items-center gap-2 px-5 py-2.5 rounded-full
                bg-slate-900 hover:bg-slate-800
                text-white text-sm font-semibold
                transition-all duration-200 shadow-md
              "
            >
              Get Started
              <ArrowRight size={14} />
            </Link>
          </div>
        </nav>

        {/* ── Hero ──────────────────────────────────────────── */}
        <section className="px-6 lg:px-12 pt-20 pb-16 text-center max-w-4xl mx-auto">
          <div
            className="
              inline-flex items-center gap-2 px-4 py-1.5 rounded-full
              bg-emerald-50 border border-emerald-100
              text-emerald-700 text-xs font-bold mb-8 uppercase tracking-wider
            "
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Modern Finance Tracking
          </div>

          <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-slate-900 mb-6">
            Manage your money,
            <br />
            <span className="text-emerald-600">without the stress.</span>
          </h1>

          <p className="text-slate-600 text-lg leading-relaxed max-w-2xl mx-auto mb-10 font-medium">
            Track income and expenses, understand spending patterns, and get
            smarter insights — all in one beautifully clean dashboard.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/dashboard"
              className="
                flex items-center gap-2.5 px-8 py-4 rounded-xl
                bg-emerald-600 hover:bg-emerald-700
                text-white font-bold text-base
                transition-all duration-200
                shadow-xl shadow-emerald-200
                hover:-translate-y-0.5
              "
            >
              <LayoutDashboard size={18} />
              Open Dashboard
            </Link>
            <Link
              href="/dashboard/transactions"
              className="
                flex items-center gap-2 px-8 py-4 rounded-xl
                bg-white hover:bg-slate-50
                border border-slate-200
                text-slate-700 font-bold text-base
                transition-all duration-200 shadow-sm
              "
            >
              <ArrowLeftRight size={18} />
              Transactions
            </Link>
          </div>
        </section>

        {/* ── Stats ───────────────────────────────────── */}
        <section className="px-6 lg:px-12 pb-20">
          <div className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4">
            {STATS.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="
                  bg-white border border-slate-200
                  rounded-2xl p-5 text-center shadow-sm
                  hover:shadow-md transition-all duration-200
                "
              >
                <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-3">
                  <Icon size={18} className="text-emerald-600" />
                </div>
                <p className="text-slate-900 text-lg font-bold">{value}</p>
                <p className="text-slate-500 text-xs font-semibold uppercase tracking-wide">{label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Feature cards ─────────────────────────────────── */}
        <section className="px-6 lg:px-12 pb-24">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
                Powerful features, simple UI
              </h2>
              <div className="h-1 w-12 bg-emerald-500 mx-auto mt-4 rounded-full" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {FEATURES.map(({ icon: Icon, title, description, color }) => {
                const c = COLOR_MAP[color];
                return (
                  <div
                    key={title}
                    className={`
                      bg-white border ${c.border} rounded-2xl p-7
                      hover:scale-[1.02] transition-all duration-300
                      shadow-sm hover:shadow-xl hover:shadow-slate-200/50
                    `}
                  >
                    <div className={`w-12 h-12 rounded-2xl ${c.bg} flex items-center justify-center mb-5`}>
                      <Icon size={24} className={c.icon} strokeWidth={2} />
                    </div>
                    <h3 className="text-slate-900 font-bold text-lg mb-3">
                      {title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed font-medium">
                      {description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Role section ──────────────────────────────────── */}
        <section className="px-6 lg:px-12 pb-24">
          <div className="max-w-5xl mx-auto">
            <div className="bg-slate-900 rounded-[2.5rem] p-8 lg:p-12 overflow-hidden relative">
                {/* Decorative circle */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full -mr-20 -mt-20 blur-3xl" />
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
                <div>
                  <h3 className="text-3xl font-bold text-white mb-6">
                    Designed for <br/>Roles & Permissions.
                  </h3>
                  <p className="text-slate-400 text-base leading-relaxed mb-8">
                    Experience a full RBAC (Role Based Access Control) demo. Switch between roles to see how the interface adapts instantly.
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="flex -space-x-2">
                        {[1,2,3].map(i => <div key={i} className="w-10 h-10 rounded-full border-2 border-slate-900 bg-slate-800" />)}
                    </div>
                    <p className="text-slate-400 text-sm">Trusted by 2,000+ users</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-5">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-indigo-500/20 rounded-lg"><Shield size={18} className="text-indigo-400" /></div>
                      <span className="text-white font-bold">Admin Privileges</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {["Full Edit", "Delete", "Add New", "Export"].map((f) => (
                        <div key={f} className="text-[11px] font-bold py-1 px-2 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          ● {f}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-5 opacity-60">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-slate-500/20 rounded-lg"><Eye size={18} className="text-slate-400" /></div>
                      <span className="text-white/70 font-bold">Viewer Access</span>
                    </div>
                    <p className="text-slate-500 text-xs">Read-only access to charts and history.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Footer ────────────────────────────────────────── */}
        <footer className="px-6 lg:px-12 py-10 bg-white border-t border-slate-200">
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-emerald-600 flex items-center justify-center">
                <TrendingUp size={12} className="text-white" strokeWidth={2.5} />
              </div>
              <span className="text-slate-900 font-bold text-sm">FinTrack</span>
            </div>
            <p className="text-slate-500 text-xs font-medium">
              © 2024 FinTrack Dashboard. Built with Next.js & Tailwind.
            </p>
            <div className="flex gap-6">
                <button className="text-slate-400 hover:text-emerald-600 text-xs font-bold">Privacy</button>
                <button className="text-slate-400 hover:text-emerald-600 text-xs font-bold">Github</button>
            </div>
          </div>
        </footer>

      </div>
    </main>
  );
}