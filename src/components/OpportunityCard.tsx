import { CircleDot, UserRound } from "lucide-react";
import { LevelBadge, ReviewBadge, StatusBadge } from "./Badge";
import type { Opportunity, DomainId } from "../types";

type DecoratedOpportunity = Opportunity & {
  krTitle?: string;
  domainTitle?: string;
  domainId?: DomainId;
};

export function OpportunityCard({
  opportunity,
}: {
  opportunity: DecoratedOpportunity;
}) {
  return (
    <article className="rounded-xl border border-app-border bg-app-panel p-4 shadow-soft transition duration-200 hover:-translate-y-0.5 hover:border-blue-400/30">
      <div className="flex flex-wrap items-center gap-2">
        <StatusBadge status={opportunity.status} />
        <ReviewBadge state={opportunity.reviewState} />
      </div>

      <div className="mt-4">
        <h3 className="text-base font-semibold leading-6 text-white">
          {opportunity.title}
        </h3>
        <p className="mt-2 text-sm leading-6 text-slate-400">
          {opportunity.description}
        </p>
      </div>

      {opportunity.krTitle ? (
        <div className="mt-4 flex items-start gap-2 rounded-xl border border-app-border bg-app-panelSoft/70 p-3">
          <CircleDot className="mt-0.5 size-4 shrink-0 text-blue-300" />
          <div className="min-w-0">
            <p className="truncate text-xs font-medium text-slate-300">
              {opportunity.krTitle}
            </p>
            {opportunity.domainTitle ? (
              <p className="truncate text-xs text-slate-500">
                {opportunity.domainTitle}
              </p>
            ) : null}
          </div>
        </div>
      ) : null}

      <div className="mt-4 flex flex-wrap gap-2">
        <LevelBadge label="Impacto" value={opportunity.impact} />
        <LevelBadge label="Esfuerzo" value={opportunity.effort} />
      </div>

      <div className="mt-5 flex items-center gap-3 border-t border-app-border pt-4">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-full border border-blue-400/20 bg-blue-500/15 text-xs font-bold text-blue-100">
          {opportunity.ownerInitials || <UserRound className="size-4" />}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-white">
            {opportunity.owner}
          </p>
          <p className="truncate text-xs text-slate-500">{opportunity.ownerRole}</p>
        </div>
      </div>
    </article>
  );
}
