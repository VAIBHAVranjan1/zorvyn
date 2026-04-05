import { Insight } from "@/types";
import Card from "@/app/components/ui/Card";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

const TYPE_STYLES = {
  success: {
    border: "border-emerald-500/20",
    bg:     "bg-emerald-500/10",
    text:   "text-emerald-400",
  },
  warning: {
    border: "border-amber-500/20",
    bg:     "bg-amber-500/10",
    text:   "text-amber-400",
  },
  info: {
    border: "border-blue-500/20",
    bg:     "bg-blue-500/10",
    text:   "text-blue-400",
  },
};

const TREND_ICON = {
  up:      TrendingUp,
  down:    TrendingDown,
  neutral: Minus,
};

export default function InsightCard({ insight }: { insight: Insight }) {
  const styles  = TYPE_STYLES[insight.type];
  const trend   = insight.trend ?? "neutral";
  const TrendIcon = TREND_ICON[trend];

  return (
    <Card className={`p-4 border ${styles.border}`}>
      <div className="flex items-start justify-between gap-3">
        {/* Left */}
        <div className="flex-1 min-w-0">
          <p className="text-white/40 text-xs font-medium mb-1">
            {insight.title}
          </p>
          <p className={`text-xl font-semibold tracking-tight ${styles.text}`}>
            {insight.value}
          </p>
          <p className="text-white/30 text-xs mt-1.5 leading-relaxed">
            {insight.description}
          </p>
        </div>

        {/* Icon */}
        <div
          className={`
            w-8 h-8 rounded-lg ${styles.bg}
            flex items-center justify-center shrink-0
          `}
        >
          <TrendIcon size={15} className={styles.text} strokeWidth={2} />
        </div>
      </div>
    </Card>
  );
}