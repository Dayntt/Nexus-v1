import { FilterX } from "lucide-react";
import { KRCard } from "./KRCard";
import { OpportunityCard } from "./OpportunityCard";
import { statusLabels } from "../data/mockData";
import { useDashboardStore } from "../store/dashboardStore";
import type { DomainId } from "../types";

export function DomainView({ domainId }: { domainId: DomainId }) {
  const domains = useDashboardStore((state) => state.domains);
  const selectedKrId = useDashboardStore((state) => state.selectedKrId);
  const setSelectedKrId = useDashboardStore((state) => state.setSelectedKrId);
  const searchQuery = useDashboardStore((state) => state.searchQuery);
  const domain = domains.find((item) => item.id === domainId);

  if (!domain) {
    return null;
  }

  const selectedKr = domain.krs.find((kr) => kr.id === selectedKrId);
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const opportunities = domain.krs
    .filter((kr) => !selectedKrId || kr.id === selectedKrId)
    .flatMap((kr) =>
      kr.opportunities.map((opportunity) => ({
        ...opportunity,
        krId: kr.id,
        krTitle: kr.title,
        domainId: domain.id,
        domainTitle: domain.title,
      })),
    )
    .filter((opportunity) => {
      if (!normalizedQuery) {
        return true;
      }

      return [
        opportunity.title,
        opportunity.description,
        opportunity.owner,
        opportunity.krTitle,
        statusLabels[opportunity.status],
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery);
    });

  const avgProgress = Math.round(
    domain.krs.reduce((sum, kr) => sum + kr.progress, 0) / domain.krs.length,
  );

  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-app-border bg-app-panel p-6 shadow-soft">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-200">
              Dominio
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-normal text-white">
              {domain.title}
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-400">
              {domain.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:min-w-[320px]">
            <Metric label="KRs" value={String(domain.krs.length)} />
            <Metric
              label="Progreso"
              value={`${avgProgress}%`}
              accent="text-emerald-200"
            />
          </div>
        </div>
      </section>

      <section>
        <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-blue-200">
              Objetivos Estrategicos
            </p>
            <h2 className="mt-1 text-xl font-semibold text-white">
              Key Results priorizados
            </h2>
          </div>
          {selectedKr ? (
            <button
              className="focus-ring inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-app-border bg-app-panel px-3 text-sm text-slate-300 transition hover:border-blue-400/40 hover:text-white"
              onClick={() => setSelectedKrId(null)}
            >
              <FilterX className="size-4" />
              Limpiar filtro
            </button>
          ) : null}
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {domain.krs.map((kr) => (
            <KRCard
              key={kr.id}
              kr={kr}
              isSelected={selectedKrId === kr.id}
              onClick={() => setSelectedKrId(kr.id)}
            />
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-app-border bg-app-panel/70 p-5 shadow-soft">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-blue-200">
              Panel de Oportunidades
            </p>
            <h2 className="mt-1 text-xl font-semibold text-white">
              {selectedKr ? selectedKr.title : "Todas las oportunidades"}
            </h2>
          </div>
          <p className="text-sm text-slate-400">{opportunities.length} resultados</p>
        </div>

        {opportunities.length ? (
          <div className="mt-5 grid gap-4 lg:grid-cols-2 2xl:grid-cols-3">
            {opportunities.map((opportunity) => (
              <OpportunityCard key={opportunity.id} opportunity={opportunity} />
            ))}
          </div>
        ) : (
          <div className="mt-5 rounded-xl border border-dashed border-app-border bg-app-panelSoft p-8 text-center text-sm text-slate-400">
            No hay oportunidades para la busqueda actual.
          </div>
        )}
      </section>
    </div>
  );
}

function Metric({
  label,
  value,
  accent = "text-blue-200",
}: {
  label: string;
  value: string;
  accent?: string;
}) {
  return (
    <div className="rounded-xl border border-app-border bg-app-panelSoft p-4">
      <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
        {label}
      </p>
      <p className={`mt-2 text-2xl font-semibold ${accent}`}>{value}</p>
    </div>
  );
}
