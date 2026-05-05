import type { ReactNode } from "react";
import type { Level, OpportunityStatus, Priority, ReviewState } from "../types";
import { levelLabels, priorityLabels, statusLabels } from "../data/mockData";
import { cn } from "../utils/classNames";

type BadgeProps = {
  children: ReactNode;
  tone?: "blue" | "green" | "yellow" | "red" | "violet" | "slate";
  className?: string;
};

const toneMap = {
  blue: "border-blue-400/30 bg-blue-500/10 text-blue-200",
  green: "border-emerald-400/30 bg-emerald-500/10 text-emerald-200",
  yellow: "border-amber-300/30 bg-amber-400/10 text-amber-100",
  red: "border-red-400/30 bg-red-500/10 text-red-200",
  violet: "border-violet-400/30 bg-violet-500/10 text-violet-200",
  slate: "border-slate-600 bg-slate-800/70 text-slate-300",
};

export function Badge({ children, tone = "slate", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex min-h-6 items-center rounded-full border px-2.5 py-1 text-xs font-medium leading-none",
        toneMap[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function PriorityBadge({ priority }: { priority: Priority }) {
  const tone =
    priority === "critical" ? "red" : priority === "high" ? "yellow" : "blue";

  return <Badge tone={tone}>{priorityLabels[priority]}</Badge>;
}

export function StatusBadge({ status }: { status: OpportunityStatus }) {
  const tone =
    status === "validado"
      ? "green"
      : status === "ejecucion"
        ? "violet"
        : status === "presentacion"
          ? "yellow"
          : "blue";

  return <Badge tone={tone}>{statusLabels[status]}</Badge>;
}

export function LevelBadge({
  label,
  value,
}: {
  label: string;
  value: Level;
}) {
  const tone = value === "alto" ? "red" : value === "medio" ? "yellow" : "green";

  return (
    <Badge tone={tone} className="gap-1">
      <span className="text-slate-400">{label}</span>
      {levelLabels[value]}
    </Badge>
  );
}

export function ReviewBadge({ state }: { state: ReviewState }) {
  const tone =
    state === "Discutido" ? "green" : state === "Pendiente" ? "yellow" : "blue";

  return <Badge tone={tone}>{state}</Badge>;
}
