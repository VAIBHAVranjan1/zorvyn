"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import Sidebar from "@/app/components/layout/Sidebar";
import Header from "@/app/components/layout/Header";

// Route se page title nikalna
const PAGE_TITLES: Record<string, string> = {
  "/dashboard":              "Overview",
  "/dashboard/transactions": "Transactions",
  "/dashboard/insights":     "Insights",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const title = PAGE_TITLES[pathname] ?? "Dashboard";

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden text-slate-900">
      {/* Sidebar - Note: Ensure your Sidebar component also uses bg-white / light borders */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        
        {/* Decorative subtle background gradient (Top-left) */}
        <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-emerald-50/50 to-transparent pointer-events-none" />

        <Header
          onMenuClick={() => setSidebarOpen(true)}
          title={title}
        />

        {/* Page content — scrollable */}
        <main className="flex-1 overflow-y-auto relative z-10">
          <div className="p-5 lg:p-8 max-w-7xl mx-auto">
            {/* Page Header (Optional inside children or here) */}
            <div className="mb-6">
               <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 lg:text-3xl">
                  {title}
               </h1>
               <p className="text-slate-500 text-sm font-medium mt-1">
                 Manage and track your financial activities.
               </p>
            </div>
            
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}