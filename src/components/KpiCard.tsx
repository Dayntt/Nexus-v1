import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "../utils/classNames";

type KpiCardProps = {
  label: string;
  value: string;
  subtitle: string;
  trend?: string;
  icon: LucideIcon;
  tone?: "blue" | "green" | "yellow" | "red";
};

const toneMap = {
  blue: "border-blue-400/20 bg-blue-500/10 text-blue-200",
  green: "border-emerald-400/20 bg-emerald-500/10 text-emerald-200",
  yellow: "border-amber-400/20 bg-amber-500/10 text-amber-100",
  red: "border-red-400/20 bg-red-500/10 text-red-200",
};

export function KpiCard({
  label,
  value,
  subtitle,
  trend,
  icon: Icon,
  tone = "blue",
}: KpiCardProps) {
  return (
    <article className="group rounded-xl border border-app-border bg-app-panel p-5 shadow-soft transition duration-200 hover:-translate-y-0.5 hover:border-blue-400/30">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="truncate text-sm text-slate-400">{label}</p>
          <p className="mt-3 text-3xl font-semibold tracking-normal text-white">
            {value}
          </p>
        </div>
        <div
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-xl border",
            toneMap[tone],
          )}
        >
          <Icon className="size-5" />
        </div>
      </div>
      <div className="mt-4 flex min-h-6 flex-wrap items-center gap-2">
        <p className="text-sm text-slate-400">{subtitle}</p>
        {trend ? (
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-2 py-1 text-xs font-medium text-emerald-200">
            <ArrowUpRight className="size-3" />
            {trend}
          </span>
        ) : null}
      </div>
    </article>
  );
}
