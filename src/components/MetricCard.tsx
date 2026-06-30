import { MetricCard as MetricCardType } from "@/lib/types";

const toneStyles: Record<MetricCardType["tone"], string> = {
  green: "border-emerald-200 bg-emerald-50 text-emerald-700",
  amber: "border-amber-200 bg-amber-50 text-amber-700",
  red: "border-red-200 bg-red-50 text-red-700",
  neutral: "border-line bg-white text-ink"
};

export function MetricCard({ metric }: { metric: MetricCardType }) {
  return (
    <div className={`rounded-lg border p-5 shadow-panel ${toneStyles[metric.tone]}`}>
      <p className="text-sm font-semibold opacity-80">{metric.label}</p>
      <p className="mt-2 text-3xl font-bold">{metric.value}</p>
      <p className="mt-2 text-sm opacity-80">{metric.helper}</p>
    </div>
  );
}
