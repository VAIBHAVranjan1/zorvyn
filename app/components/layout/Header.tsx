"use client";
import { Menu, Bell } from "lucide-react";
import RoleSwitcher from "./RoleSwitcher";
import { useAuth } from "@/context/AuthContext";

interface HeaderProps {
  onMenuClick: () => void;
  title: string;
}

export default function Header({ onMenuClick, title }: HeaderProps) {
  const { userType } = useAuth();

  return (
    <header className="h-16 bg-[#0d1117]/80 backdrop-blur-sm border-b border-white/[0.06] flex items-center justify-between px-4 lg:px-6 sticky top-0 z-10">
      {/* Left */}
      <div className="flex items-center gap-4">
        {/* Hamburger — mobile only */}
        <button
          onClick={onMenuClick}
          className="lg:hidden text-white/40 hover:text-white transition-colors"
        >
          <Menu size={20} />
        </button>
        <h1 className="text-white font-semibold text-[15px] tracking-tight">
          {title}
        </h1>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        <RoleSwitcher />

        {/* Avatar */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-[11px] font-bold text-white">
            {userType === "admin" ? "AD" : "VW"}
          </div>
        </div>
      </div>
    </header>
  );
}