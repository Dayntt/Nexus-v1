export type ViewId = "overview" | "flight-operations" | "technology";

export type DomainId = Exclude<ViewId, "overview">;

export type OpportunityStatus =
  | "brainstorming"
  | "presentacion"
  | "validado"
  | "ejecucion";

export type Priority = "critical" | "high" | "medium";

export type Level = "alto" | "medio" | "bajo";

export type ReviewState = "Discutido" | "Pendiente" | "En seguimiento";

export type Opportunity = {
  id: string;
  title: string;
  description: string;
  status: OpportunityStatus;
  impact: Level;
  effort: Level;
  owner: string;
  ownerRole: string;
  ownerInitials: string;
  reviewState: ReviewState;
};

export type KR = {
  id: string;
  title: string;
  description: string;
  progress: number;
  priority: Priority;
  opportunities: Opportunity[];
};

export type Domain = {
  id: DomainId;
  title: string;
  subtitle: string;
  accent: string;
  krs: KR[];
};

export type NewOpportunityInput = {
  domainId: DomainId;
  krId: string;
  title: string;
  description: string;
  status: OpportunityStatus;
  impact: Level;
  effort: Level;
  owner: string;
};
