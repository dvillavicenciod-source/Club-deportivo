import { ArrowRight, GitBranch } from 'lucide-react';
import { LIFECYCLE_STAGES, MODULE_BY_ID } from '../data/modules';
import type { ContractRecord, LifecycleStage } from '../types/clm';
import { ModuleIcon } from './BscCrest';

interface WorkflowsViewProps {
  contracts: ContractRecord[];
  onSelectContract: (contract: ContractRecord) => void;
  onAdvanceStage: (contractId: string, nextStage: LifecycleStage) => void;
}

const STAGE_ORDER: LifecycleStage[] = [
  'intake',
  'legal_review',
  'approval',
  'signature',
  'active',
  'expiring',
];

export function WorkflowsView({
  contracts,
  onSelectContract,
  onAdvanceStage,
}: WorkflowsViewProps) {
  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl border border-zinc-200/90 p-5 md:p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">
            <GitBranch className="w-4 h-4 text-[#0F1013]" />
            Motor de Flujo CLM (estilo Ironclad)
          </div>
          <h1 className="font-display text-xl md:text-2xl font-extrabold text-zinc-900">
            Tablero de Ciclo de Vida Contractual
          </h1>
          <p className="text-sm text-zinc-500 mt-0.5">
            Visualiza y avanza cada contrato desde su ingreso hasta firma, vigencia y renovación.
          </p>
        </div>
      </div>

      {/* Horizontal Kanban Pipeline */}
      <div className="overflow-x-auto pb-4">
        <div className="grid grid-cols-6 gap-4 min-w-[1180px]">
          {STAGE_ORDER.map((stageId, stageIdx) => {
            const meta = LIFECYCLE_STAGES.find((s) => s.id === stageId)!;
            const items = contracts.filter((c) => c.stage === stageId);
            const nextStageId = STAGE_ORDER[stageIdx + 1];

            return (
              <div
                key={stageId}
                className="bg-zinc-100/80 rounded-2xl p-3 border border-zinc-200/80 flex flex-col min-h-[460px]"
              >
                <div className="flex items-center justify-between px-1 pb-3 mb-3 border-b border-zinc-200">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${meta.dotClass}`} />
                    <h3 className="font-display font-bold text-xs uppercase tracking-wide text-zinc-900">
                      {meta.shortLabel}
                    </h3>
                  </div>
                  <span className="font-mono-code text-xs font-bold px-2 py-0.5 rounded-full bg-white text-zinc-800 border border-zinc-200">
                    {items.length}
                  </span>
                </div>

                <div className="space-y-2.5 flex-1">
                  {items.length === 0 ? (
                    <div className="text-center py-8 text-xs text-zinc-400">
                      Sin contratos en esta etapa
                    </div>
                  ) : (
                    items.map((c) => {
                      const mod = MODULE_BY_ID[c.category];
                      return (
                        <div
                          key={c.id}
                          className="bg-white rounded-xl p-3 border border-zinc-200 shadow-2xs hover:border-[#0F1013] transition space-y-2.5"
                        >
                          <div
                            onClick={() => onSelectContract(c)}
                            className="cursor-pointer space-y-1.5"
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span className="font-mono-code text-[10px] font-semibold text-zinc-400">
                                {c.id}
                              </span>
                              <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-md bg-zinc-100 text-zinc-700">
                                <ModuleIcon category={c.category} className="w-3 h-3" />
                                {mod.shortName}
                              </span>
                            </div>
                            <p className="text-xs font-bold text-zinc-900 line-clamp-2 leading-snug">
                              {c.title}
                            </p>
                            <p className="text-[11px] text-zinc-500 truncate">{c.counterparty}</p>
                          </div>

                          <div className="pt-2 border-t border-zinc-100 flex items-center justify-between">
                            <span className="text-[10px] font-mono-code text-zinc-500">
                              Vence {c.endDate}
                            </span>
                            {nextStageId && (
                              <button
                                type="button"
                                onClick={() => onAdvanceStage(c.id, nextStageId)}
                                className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-md bg-[#0F1013] hover:bg-[#FFED00] text-[#FFED00] hover:text-[#0F1013] transition cursor-pointer"
                                title="Avanzar a la siguiente etapa"
                              >
                                Avanzar <ArrowRight className="w-3 h-3" />
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })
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
