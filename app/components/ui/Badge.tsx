type BadgeVariant = "income" | "expense" | "admin" | "viewer" | "info" | "warning" | "success";

interface BadgeProps {
  label: string;
  variant: BadgeVariant;
}

const STYLES: Record<BadgeVariant, string> = {
  income:  "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  expense: "bg-red-500/10    text-red-400     border-red-500/20",
  admin:   "bg-violet-500/10 text-violet-400  border-violet-500/20",
  viewer:  "bg-white/[0.04]  text-white/50    border-white/10",
  info:    "bg-blue-500/10   text-blue-400    border-blue-500/20",
  warning: "bg-amber-500/10  text-amber-400   border-amber-500/20",
  success: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
};

export default function Badge({ label, variant }: BadgeProps) {
  return (
    <span
      className={`
        inline-flex items-center px-2 py-0.5
        text-[11px] font-medium rounded-md border
        ${STYLES[variant]}
      `}
    >
      {label}
    </span>
  );
}