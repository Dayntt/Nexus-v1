import { X } from "lucide-react";
import { useMemo, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { statusLabels } from "../data/mockData";
import { useDashboardStore } from "../store/dashboardStore";
import type { DomainId, Level, OpportunityStatus } from "../types";

const statuses = Object.entries(statusLabels) as Array<
  [OpportunityStatus, string]
>;
const levels: Level[] = ["alto", "medio", "bajo"];

export function NewOpportunityModal() {
  const domains = useDashboardStore((state) => state.domains);
  const activeView = useDashboardStore((state) => state.activeView);
  const isOpen = useDashboardStore((state) => state.isNewOpportunityOpen);
  const setOpen = useDashboardStore((state) => state.setNewOpportunityOpen);
  const addOpportunity = useDashboardStore((state) => state.addOpportunity);
  const defaultDomain = activeView === "overview" ? domains[0]?.id : activeView;
  const [domainId, setDomainId] = useState<DomainId>(defaultDomain as DomainId);
  const currentDomain = useMemo(
    () => domains.find((domain) => domain.id === domainId) ?? domains[0],
    [domains, domainId],
  );
  const [krId, setKrId] = useState(currentDomain?.krs[0]?.id ?? "");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<OpportunityStatus>("brainstorming");
  const [impact, setImpact] = useState<Level>("alto");
  const [effort, setEffort] = useState<Level>("medio");
  const [owner, setOwner] = useState("Ana Rodriguez");

  if (!isOpen || !currentDomain) {
    return null;
  }

  const selectedKrId = currentDomain.krs.some((kr) => kr.id === krId)
    ? krId
    : currentDomain.krs[0].id;

  function handleDomainChange(nextDomainId: DomainId) {
    const nextDomain = domains.find((domain) => domain.id === nextDomainId);
    setDomainId(nextDomainId);
    setKrId(nextDomain?.krs[0]?.id ?? "");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim() || !description.trim() || !owner.trim()) {
      return;
    }

    addOpportunity({
      domainId,
      krId: selectedKrId,
      title: title.trim(),
      description: description.trim(),
      status,
      impact,
      effort,
      owner: owner.trim(),
    });

    setTitle("");
    setDescription("");
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div className="w-full max-w-2xl rounded-xl border border-app-border bg-app-panel shadow-soft">
        <div className="flex items-start justify-between gap-4 border-b border-app-border p-5">
          <div>
            <p className="text-sm font-medium text-blue-200">Pipeline</p>
            <h2 className="mt-1 text-xl font-semibold text-white">
              Nueva Oportunidad
            </h2>
          </div>
          <button
            className="focus-ring flex size-10 items-center justify-center rounded-xl border border-app-border text-slate-300 transition hover:border-blue-400/40 hover:text-white"
            onClick={() => setOpen(false)}
            title="Cerrar"
          >
            <X className="size-4" />
          </button>
        </div>

        <form className="space-y-4 p-5" onSubmit={handleSubmit}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Dominio">
              <select
                className="field"
                value={domainId}
                onChange={(event) =>
                  handleDomainChange(event.target.value as DomainId)
                }
              >
                {domains.map((domain) => (
                  <option key={domain.id} value={domain.id}>
                    {domain.title}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="KR">
              <select
                className="field"
                value={selectedKrId}
                onChange={(event) => setKrId(event.target.value)}
              >
                {currentDomain.krs.map((kr) => (
                  <option key={kr.id} value={kr.id}>
                    {kr.title}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <Field label="Titulo">
            <input
              className="field"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Ej: Modelo predictivo de recuperacion"
            />
          </Field>

          <Field label="Descripcion">
            <textarea
              className="field min-h-24 resize-none"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Describe el alcance y el beneficio esperado"
            />
          </Field>

          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Estado">
              <select
                className="field"
                value={status}
                onChange={(event) =>
                  setStatus(event.target.value as OpportunityStatus)
                }
              >
                {statuses.map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Impacto">
              <select
                className="field"
                value={impact}
                onChange={(event) => setImpact(event.target.value as Level)}
              >
                {levels.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Esfuerzo">
              <select
                className="field"
                value={effort}
                onChange={(event) => setEffort(event.target.value as Level)}
              >
                {levels.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <Field label="Responsable">
            <input
              className="field"
              value={owner}
              onChange={(event) => setOwner(event.target.value)}
              placeholder="Nombre del responsable"
            />
          </Field>

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              className="focus-ring min-h-11 rounded-xl border border-app-border px-4 text-sm font-medium text-slate-300 transition hover:border-blue-400/40 hover:text-white"
              onClick={() => setOpen(false)}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="focus-ring min-h-11 rounded-xl bg-blue-500 px-4 text-sm font-semibold text-white transition hover:bg-blue-400 disabled:cursor-not-allowed disabled:opacity-50"
              disabled={!title.trim() || !description.trim() || !owner.trim()}
            >
              Crear Oportunidad
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-300">
        {label}
      </span>
      {children}
    </label>
  );
}
