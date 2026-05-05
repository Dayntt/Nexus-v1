import { statusLabels, statusTone } from "../data/mockData";
import type { OpportunityStatus } from "../types";

type PipelineItem = {
  status: OpportunityStatus;
  count: number;
  percentage: number;
};

const statusOrder: OpportunityStatus[] = [
  "brainstorming",
  "presentacion",
  "validado",
  "ejecucion",
];

export function PipelineProgress({ items }: { items: PipelineItem[] }) {
  const map = new Map(items.map((item) => [item.status, item]));

  return (
    <section className="rounded-xl border border-app-border bg-app-panel p-5 shadow-soft">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-blue-200">Pipeline por Estado</p>
          <h2 className="mt-1 text-xl font-semibold text-white">
            Movimiento de oportunidades
          </h2>
        </div>
        <p className="text-sm text-slate-400">Actualizado en tiempo real</p>
      </div>

      <div className="mt-6 space-y-5">
        {statusOrder.map((status) => {
          const item = map.get(status) ?? {
            status,
            count: 0,
            percentage: 0,
          };

          return (
            <div key={status} className="space-y-2">
              <div className="flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-white">
                    {statusLabels[status]}
                  </p>
                  <p className="text-xs text-slate-500">{item.count} oportunidades</p>
                </div>
                <p className="text-sm font-semibold text-slate-200">
                  {item.percentage}%
                </p>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-slate-800">
                <div
                  className={`${statusTone[status]} h-full rounded-full transition-all duration-500`}
                  style={{ width: `${item.percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
