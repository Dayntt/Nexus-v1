import { Bell, Filter, Plus, Search } from "lucide-react";
import { useDashboardStore } from "../store/dashboardStore";

export function TopBar() {
  const searchQuery = useDashboardStore((state) => state.searchQuery);
  const setSearchQuery = useDashboardStore((state) => state.setSearchQuery);
  const setNewOpportunityOpen = useDashboardStore(
    (state) => state.setNewOpportunityOpen,
  );

  return (
    <header className="sticky top-0 z-20 border-b border-app-border bg-app-bg/[0.78] px-4 py-3 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <label className="focus-within:ring-blue-400/70 flex min-h-11 flex-1 items-center gap-3 rounded-xl border border-app-border bg-app-panel px-3 text-slate-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition focus-within:ring-2">
          <Search className="size-4 shrink-0 text-slate-500" />
          <input
            className="h-10 min-w-0 flex-1 border-0 bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
            placeholder="Buscar oportunidades..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
          />
        </label>

        <div className="flex items-center gap-2">
          <button
            className="focus-ring flex size-11 items-center justify-center rounded-xl border border-app-border bg-app-panel text-slate-300 transition hover:border-blue-400/40 hover:text-white"
            title="Filtros"
          >
            <Filter className="size-4" />
          </button>
          <button
            className="focus-ring relative flex size-11 items-center justify-center rounded-xl border border-app-border bg-app-panel text-slate-300 transition hover:border-blue-400/40 hover:text-white"
            title="Notificaciones"
          >
            <Bell className="size-4" />
            <span className="absolute right-2 top-2 size-2.5 rounded-full bg-red-500 ring-2 ring-app-panel" />
          </button>
          <button
            className="focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-blue-500 px-4 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(59,130,246,0.28)] transition hover:bg-blue-400"
            onClick={() => setNewOpportunityOpen(true)}
          >
            <Plus className="size-4" />
            <span className="whitespace-nowrap">Nueva Oportunidad</span>
          </button>
        </div>
      </div>
    </header>
  );
}
