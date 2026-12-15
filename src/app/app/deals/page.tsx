"use client";

import { useState } from "react";
import { Calendar, DollarSign } from "lucide-react";
import {
  DEAL_STAGES,
  DEMO_DEALS,
  type DealRecord,
} from "@/data/crm-dashboard-data";
import { PageHeader } from "@/components/crm/PageHeader";

export default function DealsPage() {
  const [deals, setDeals] = useState<DealRecord[]>(DEMO_DEALS);

  function moveDeal(id: string, nextStage: DealRecord["stage"]) {
    setDeals((prev) =>
      prev.map((d) => (d.id === id ? { ...d, stage: nextStage } : d))
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Deals & Sales Pipeline"
        description="Kanban board across deal stages. Use the stage selector on any card to move deals locally."
      />

      {/* Horizontal Kanban Wrapper */}
      <div className="overflow-x-auto pb-4">
        <div className="grid min-w-[920px] grid-cols-5 gap-4">
          {DEAL_STAGES.map((stage) => {
            const stageDeals = deals.filter((d) => d.stage === stage);
            const totalValue = stageDeals.reduce((sum, d) => sum + d.value, 0);

            return (
              <div
                key={stage}
                className="flex flex-col rounded-xl border border-slate-200 bg-slate-100/70 p-3"
              >
                <div className="flex items-center justify-between border-b border-slate-200/80 pb-2.5">
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                      {stage}
                    </h2>
                    <p className="mt-0.5 text-[11px] font-medium text-slate-500">
                      ${totalValue.toLocaleString()}
                    </p>
                  </div>
                  <span className="rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-slate-700 shadow-2xs">
                    {stageDeals.length}
                  </span>
                </div>

                <div className="mt-3 space-y-3">
                  {stageDeals.map((deal) => (
                    <div
                      key={deal.id}
                      className="rounded-lg border border-slate-200 bg-white p-3.5 shadow-2xs"
                    >
                      <p className="text-sm font-semibold text-slate-900">
                        {deal.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">{deal.company}</p>

                      <div className="mt-3 flex items-center justify-between text-xs text-slate-700">
                        <span className="inline-flex items-center gap-1 font-semibold text-slate-900">
                          <DollarSign className="h-3.5 w-3.5 text-emerald-600" />
                          {deal.value.toLocaleString()}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                          <Calendar className="h-3 w-3" />
                          {deal.closingDate}
                        </span>
                      </div>

                      <div className="mt-3 border-t border-slate-100 pt-2.5">
                        <label className="block text-[10px] font-medium text-slate-400">
                          Stage
                          <select
                            value={deal.stage}
                            onChange={(e) =>
                              moveDeal(deal.id, e.target.value as DealRecord["stage"])
                            }
                            aria-label={`Change stage for ${deal.title}`}
                            className="mt-1 w-full rounded border border-slate-200 bg-slate-50 px-2 py-1 text-xs text-slate-700"
                          >
                            {DEAL_STAGES.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </label>
                      </div>
                    </div>
                  ))}
                  {stageDeals.length === 0 && (
                    <p className="rounded-lg border border-dashed border-slate-300 p-4 text-center text-xs text-slate-400">
                      No deals in {stage}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
