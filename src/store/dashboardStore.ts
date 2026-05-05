import { create } from "zustand";
import { domains as initialDomains } from "../data/mockData";
import type {
  Domain,
  DomainId,
  NewOpportunityInput,
  Opportunity,
  ViewId,
} from "../types";

type DashboardState = {
  domains: Domain[];
  activeView: ViewId;
  selectedKrId: string | null;
  searchQuery: string;
  isNewOpportunityOpen: boolean;
  setActiveView: (view: ViewId) => void;
  setSelectedKrId: (krId: string | null) => void;
  setSearchQuery: (query: string) => void;
  setNewOpportunityOpen: (isOpen: boolean) => void;
  addOpportunity: (input: NewOpportunityInput) => void;
};

const cloneInitialDomains = () => structuredClone(initialDomains);

export const useDashboardStore = create<DashboardState>((set) => ({
  domains: cloneInitialDomains(),
  activeView: "overview",
  selectedKrId: null,
  searchQuery: "",
  isNewOpportunityOpen: false,
  setActiveView: (view) =>
    set({
      activeView: view,
      selectedKrId: null,
    }),
  setSelectedKrId: (krId) =>
    set((state) => ({
      selectedKrId: state.selectedKrId === krId ? null : krId,
    })),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setNewOpportunityOpen: (isOpen) => set({ isNewOpportunityOpen: isOpen }),
  addOpportunity: (input) =>
    set((state) => {
      const nextOpportunity: Opportunity = {
        id: `opp-${Date.now()}`,
        title: input.title,
        description: input.description,
        status: input.status,
        impact: input.impact,
        effort: input.effort,
        owner: input.owner,
        ownerRole: "Pipeline Owner",
        ownerInitials: getInitials(input.owner),
        reviewState: "Pendiente",
      };

      return {
        domains: state.domains.map((domain) => {
          if (domain.id !== input.domainId) {
            return domain;
          }

          return {
            ...domain,
            krs: domain.krs.map((kr) => {
              if (kr.id !== input.krId) {
                return kr;
              }

              return {
                ...kr,
                opportunities: [nextOpportunity, ...kr.opportunities],
              };
            }),
          };
        }),
        activeView: input.domainId,
        selectedKrId: input.krId,
        isNewOpportunityOpen: false,
      };
    }),
}));

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function getAllKrs(domains: Domain[]) {
  return domains.flatMap((domain) =>
    domain.krs.map((kr) => ({
      ...kr,
      domainId: domain.id as DomainId,
      domainTitle: domain.title,
    })),
  );
}

export function getAllOpportunities(domains: Domain[]) {
  return domains.flatMap((domain) =>
    domain.krs.flatMap((kr) =>
      kr.opportunities.map((opportunity) => ({
        ...opportunity,
        krId: kr.id,
        krTitle: kr.title,
        domainId: domain.id as DomainId,
        domainTitle: domain.title,
      })),
    ),
  );
}
