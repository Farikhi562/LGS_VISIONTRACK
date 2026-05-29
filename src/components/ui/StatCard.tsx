import clsx from "clsx";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string | number;
  sub?: string;
  icon: LucideIcon;
  trend?: "up" | "down" | "neutral";
  accent?: boolean;
}

export default function StatCard({
  label,
  value,
  sub,
  icon: Icon,
  trend,
  accent = false,
}: StatCardProps) {
  return (
    <div
      className={clsx(
        "card p-4 relative overflow-hidden transition-all hover:border-[var(--accent)]/30",
        accent && "border-[var(--accent)]/30 bg-[var(--accent-dim)]"
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-slate-500 font-mono uppercase tracking-wider mb-1">
            {label}
          </p>
          <p
            className={clsx(
              "text-2xl font-bold font-mono",
              accent ? "text-[var(--accent)]" : "text-white"
            )}
          >
            {value}
          </p>
          {sub && <p className="text-xs text-slate-500 mt-1 font-mono">{sub}</p>}
        </div>
        <div
          className={clsx(
            "w-9 h-9 rounded-lg flex items-center justify-center",
            accent
              ? "bg-[var(--accent)]/20 text-[var(--accent)]"
              : "bg-[var(--navy-800)] text-slate-400"
          )}
        >
          <Icon size={18} />
        </div>
      </div>

      {trend && (
        <div className="mt-3 flex items-center gap-1">
          <span
            className={clsx(
              "text-xs font-mono",
              trend === "up" && "text-emerald-400",
              trend === "down" && "text-red-400",
              trend === "neutral" && "text-slate-500"
            )}
          >
            {trend === "up" ? "↑" : trend === "down" ? "↓" : "→"} vs kemarin
          </span>
        </div>
      )}

      {/* Subtle corner decoration */}
      <div className="absolute -bottom-3 -right-3 w-16 h-16 rounded-full bg-[var(--accent)]/5 pointer-events-none" />
    </div>
  );
}
