import { MousePointer2, Target } from "lucide-react";
import { PriorityBadge } from "./Badge";
import type { KR } from "../types";
import { cn } from "../utils/classNames";

type KRCardProps = {
  kr: KR;
  isSelected: boolean;
  onClick: () => void;
};

export function KRCard({ kr, isSelected, onClick }: KRCardProps) {
  return (
    <button
      className={cn(
        "focus-ring group flex min-h-[260px] w-full flex-col rounded-xl border bg-app-panel p-5 text-left shadow-soft transition duration-200 hover:-translate-y-0.5",
        isSelected
          ? "border-blue-400/60 ring-1 ring-blue-400/40"
          : "border-app-border hover:border-blue-400/30",
      )}
      onClick={onClick}
    >
      <div className="flex items-start justify-between gap-3">
        <PriorityBadge priority={kr.priority} />
        <div className="flex size-9 items-center justify-center rounded-xl border border-app-border bg-app-panelSoft text-slate-400 transition group-hover:text-blue-200">
          {isSelected ? <MousePointer2 className="size-4" /> : <Target className="size-4" />}
        </div>
      </div>

      <div className="mt-5 flex-1">
        <h3 className="text-lg font-semibold leading-6 text-white">{kr.title}</h3>
        <p className="mt-3 text-sm leading-6 text-slate-400">{kr.description}</p>
      </div>

      <div className="mt-6 space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-400">Progreso</span>
          <span className="font-semibold text-white">{kr.progress}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-blue-500 transition-all duration-500"
            style={{ width: `${kr.progress}%` }}
          />
        </div>
        <p className="text-sm text-slate-400">
          <span className="font-semibold text-slate-200">
            {kr.opportunities.length}
          </span>{" "}
          oportunidades alineadas
        </p>
      </div>
    </button>
  );
}
