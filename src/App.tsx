import { DomainView } from "./components/DomainView";
import { NewOpportunityModal } from "./components/NewOpportunityModal";
import { Overview } from "./components/Overview";
import { Sidebar } from "./components/Sidebar";
import { TopBar } from "./components/TopBar";
import { useDashboardStore } from "./store/dashboardStore";

export default function App() {
  const activeView = useDashboardStore((state) => state.activeView);

  return (
    <div className="min-h-screen bg-transparent text-slate-100">
      <Sidebar />
      <div className="lg:pl-72">
        <TopBar />
        <main className="mx-auto w-full max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8">
          {activeView === "overview" ? (
            <Overview />
          ) : (
            <DomainView domainId={activeView} />
          )}
        </main>
      </div>
      <NewOpportunityModal />
    </div>
  );
}
