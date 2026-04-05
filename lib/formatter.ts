// Indian Rupee format — ₹1,20,000
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
};

// "2025-03-15" → "15 Mar 2025"
export const formatDate = (dateStr: string): string => {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// +23% ya -12% — color ke saath display ke liye
export const formatPercent = (value: number): string => {
  return `${value >= 0 ? "+" : ""}${value}%`;
};