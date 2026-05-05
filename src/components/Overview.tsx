import { Activity, Gauge, ListChecks, Target } from "lucide-react";
import { KpiCard } from "./KpiCard";
import { OpportunityCard } from "./OpportunityCard";
import { PipelineProgress } from "./PipelineProgress";
import { statusLabels } from "../data/mockData";
import {
  getAllKrs,
  getAllOpportunities,
  useDashboardStore,
} from "../store/dashboardStore";
import type { OpportunityStatus } from "../types";

const statusOrder: OpportunityStatus[] = [
  "brainstorming",
  "presentacion",
  "validado",
  "ejecucion",
];

export function Overview() {
  const domains = useDashboardStore((state) => state.domains);
  const searchQuery = useDashboardStore((state) => state.searchQuery);
  const setActiveView = useDashboardStore((state) => state.setActiveView);
  const allKrs = getAllKrs(domains);
  const allOpportunities = getAllOpportunities(domains);
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredOpportunities = allOpportunities.filter((opportunity) => {
    if (!normalizedQuery) {
      return true;
    }

    return [
      opportunity.title,
      opportunity.description,
      opportunity.owner,
      opportunity.krTitle,
      opportunity.domainTitle,
      statusLabels[opportunity.status],
    ]
      .join(" ")
      .toLowerCase()
      .includes(normalizedQuery);
  });

  const total = allOpportunities.length || 1;
  const validatedOrRunning = allOpportunities.filter(
    (opportunity) =>
      opportunity.status === "validado" || opportunity.status === "ejecucion",
  ).length;
  const validatedPercent = Math.round((validatedOrRunning / total) * 100);
  const averageProgress = Math.round(
    allKrs.reduce((sum, kr) => sum + kr.progress, 0) / allKrs.length,
  );
  const pipelineItems = statusOrder.map((status) => {
    const count = allOpportunities.filter(
      (opportunity) => opportunity.status === status,
    ).length;

    return {
      status,
      count,
      percentage: Math.round((count / total) * 100),
    };
  });

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label="KRs Activos"
          value={String(allKrs.length)}
          subtitle="Objetivos en seguimiento"
          icon={Target}
          tone="blue"
        />
        <KpiCard
          label="Oportunidades"
          value={String(allOpportunities.length)}
          subtitle="Total en pipeline"
          trend="+12%"
          icon={ListChecks}
          tone="green"
        />
        <KpiCard
          label="Validadas / En Ejecucion"
          value={`${validatedPercent}%`}
          subtitle={`${validatedOrRunning} oportunidades avanzadas`}
          icon={Activity}
          tone="yellow"
        />
        <KpiCard
          label="Progreso Promedio"
          value={`${averageProgress}%`}
          subtitle="Promedio de KRs"
          trend="+6%"
          icon={Gauge}
          tone="green"
        />
      </section>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_400px]">
        <PipelineProgress items={pipelineItems} />

        <section className="rounded-xl border border-app-border bg-app-panel p-5 shadow-soft">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-blue-200">
                Dominios activos
              </p>
              <h2 className="mt-1 text-xl font-semibold text-white">
                Foco estrategico
              </h2>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            {domains.map((domain) => {
              const domainOpportunities = domain.krs.flatMap(
                (kr) => kr.opportunities,
              );
              const avg = Math.round(
                domain.krs.reduce((sum, kr) => sum + kr.progress, 0) /
                  domain.krs.length,
              );

              return (
                <button
                  key={domain.id}
                  className="focus-ring w-full rounded-xl border border-app-border bg-app-panelSoft p-4 text-left transition hover:border-blue-400/40"
                  onClick={() => setActiveView(domain.id)}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-white">
                        {domain.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {domainOpportunities.length} oportunidades
                      </p>
                    </div>
                    <span className="text-sm font-semibold text-blue-200">
                      {avg}%
                    </span>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-blue-500"
                      style={{ width: `${avg}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      <section className="rounded-xl border border-app-border bg-app-panel/70 p-5 shadow-soft">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-blue-200">
              Oportunidades destacadas
            </p>
            <h2 className="mt-1 text-xl font-semibold text-white">
              Pipeline ejecutivo
            </h2>
          </div>
          <p className="text-sm text-slate-400">
            {filteredOpportunities.length} resultados
          </p>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
          {filteredOpportunities.slice(0, 6).map((opportunity) => (
            <OpportunityCard key={opportunity.id} opportunity={opportunity} />
          ))}
        </div>
      </section>
    </div>
  );
}
