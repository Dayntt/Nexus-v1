import {
  BarChart3,
  Cpu,
  Plane,
  Plus,
  Settings,
  Sparkles,
} from "lucide-react";
import type { ComponentType, ReactNode } from "react";
import { useDashboardStore } from "../store/dashboardStore";
import type { ViewId } from "../types";
import { cn } from "../utils/classNames";

const navigation: Array<{
  id: ViewId;
  label: string;
  icon: ComponentType<{ className?: string }>;
  section: "main" | "domains";
}> = [
  { id: "overview", label: "Overview", icon: BarChart3, section: "main" },
  {
    id: "flight-operations",
    label: "Flight Operations",
    icon: Plane,
    section: "domains",
  },
  { id: "technology", label: "Tecnologia", icon: Cpu, section: "domains" },
];

export function Sidebar() {
  const activeView = useDashboardStore((state) => state.activeView);
  const setActiveView = useDashboardStore((state) => state.setActiveView);
  const setNewOpportunityOpen = useDashboardStore(
    (state) => state.setNewOpportunityOpen,
  );

  return (
    <aside className="flex min-h-full w-full flex-col border-b border-app-border bg-app-bg/[0.92] p-4 backdrop-blur-xl lg:fixed lg:inset-y-0 lg:left-0 lg:w-72 lg:border-b-0 lg:border-r">
      <div className="flex items-center gap-3 px-1 py-2">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/15 text-blue-200 shadow-soft">
          <Sparkles className="size-5" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold uppercase tracking-[0.22em] text-blue-200">
            LATAM
          </p>
          <h1 className="truncate text-lg font-semibold text-white">
            LATAM Proactive
          </h1>
        </div>
      </div>

      <nav className="mt-8 flex-1 space-y-7">
        <NavSection>
          {navigation
            .filter((item) => item.section === "main")
            .map((item) => (
              <SidebarItem
                key={item.id}
                item={item}
                isActive={activeView === item.id}
                onClick={() => setActiveView(item.id)}
              />
            ))}
        </NavSection>

        <NavSection title="Dominios">
          {navigation
            .filter((item) => item.section === "domains")
            .map((item) => (
              <SidebarItem
                key={item.id}
                item={item}
                isActive={activeView === item.id}
                onClick={() => setActiveView(item.id)}
              />
            ))}
        </NavSection>

        <NavSection title="Herramientas">
          <button
            className="focus-ring flex w-full items-center gap-3 rounded-xl border border-transparent px-3 py-2.5 text-left text-sm text-slate-300 transition hover:border-app-border hover:bg-white/[0.04] hover:text-white"
            onClick={() => setNewOpportunityOpen(true)}
          >
            <Plus className="size-4 text-blue-300" />
            <span className="min-w-0 truncate">Nueva Oportunidad</span>
          </button>
          <button className="focus-ring flex w-full items-center gap-3 rounded-xl border border-transparent px-3 py-2.5 text-left text-sm text-slate-300 transition hover:border-app-border hover:bg-white/[0.04] hover:text-white">
            <Settings className="size-4 text-slate-400" />
            <span className="min-w-0 truncate">Configuracion</span>
          </button>
        </NavSection>
      </nav>

      <div className="mt-8 rounded-xl border border-app-border bg-app-panel/80 p-3 shadow-soft">
        <div className="flex items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-emerald-400 text-sm font-bold text-slate-950">
            AR
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">
              Ana Rodriguez
            </p>
            <p className="truncate text-xs text-slate-400">Strategy Lead</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

function NavSection({
  title,
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      {title ? (
        <p className="px-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
          {title}
        </p>
      ) : null}
      <div className="space-y-1">{children}</div>
    </div>
  );
}

function SidebarItem({
  item,
  isActive,
  onClick,
}: {
  item: (typeof navigation)[number];
  isActive: boolean;
  onClick: () => void;
}) {
  const Icon = item.icon;

  return (
    <button
      className={cn(
        "focus-ring flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left text-sm transition",
        isActive
          ? "border-blue-400/30 bg-blue-500/[0.12] text-blue-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
          : "border-transparent text-slate-300 hover:border-app-border hover:bg-white/[0.04] hover:text-white",
      )}
      onClick={onClick}
    >
      <Icon className={cn("size-4", isActive ? "text-blue-300" : "text-slate-400")} />
      <span className="min-w-0 truncate">{item.label}</span>
    </button>
  );
}
