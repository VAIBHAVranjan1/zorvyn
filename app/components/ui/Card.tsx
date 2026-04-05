import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export default function Card({ children, className = "", onClick }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={`
        bg-[#111827] border border-white/[0.06] rounded-xl
        ${onClick ? "cursor-pointer hover:border-white/10 transition-colors" : ""}
        ${className}
      `}
    >
      {children}
    </div>
  );
}