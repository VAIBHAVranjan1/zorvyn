"use client";
import { ReactNode } from "react";
import { Loader2 } from "lucide-react";

type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  type?: "button" | "submit" | "reset";
  icon?: ReactNode;
}

const STYLES: Record<ButtonVariant, string> = {
  // Bold Emerald for main actions
  primary: "bg-emerald-600 hover:bg-emerald-700 text-white border-transparent shadow-sm shadow-emerald-200 active:scale-95",
  
  // Clean Slate for neutral actions
  secondary: "bg-white hover:bg-slate-50 text-slate-700 border-slate-200 shadow-sm active:bg-slate-100",
  
  // Clear Red for destructive actions
  danger: "bg-red-50 hover:bg-red-100 text-red-600 border-red-100 active:bg-red-200",
  
  // Subtle ghost for secondary exports/toggles
  ghost: "bg-transparent hover:bg-slate-100 text-slate-500 hover:text-slate-900 border-transparent",
};

export default function Button({
  children,
  onClick,
  variant = "secondary",
  disabled = false,
  loading = false,
  className = "",
  type = "button",
  icon,
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        inline-flex items-center justify-center gap-2 px-4 py-2
        text-sm font-bold rounded-xl border
        transition-all duration-200
        disabled:opacity-50 disabled:cursor-not-allowed disabled:grayscale
        ${STYLES[variant]}
        ${className}
      `}
    >
      {loading ? (
        <Loader2 size={16} className="animate-spin" />
      ) : (
        icon && <span className="shrink-0 transition-transform group-hover:scale-110">{icon}</span>
      )}
      <span>{children}</span>
    </button>
  );
}