import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  DollarSign,
  FileText,
  Sparkles,
  UploadCloud,
} from 'lucide-react';
import { CONTRACT_MODULES, LIFECYCLE_STAGES, STAGE_BY_ID } from '../data/modules';
import type { ContractCategoryId, ContractRecord } from '../types/clm';
import { ModuleIcon } from './BscCrest';
import type { ActiveView } from './Sidebar';

interface DashboardViewProps {
  contracts: ContractRecord[];
  onSelectView: (view: ActiveView) => void;
  onSelectContract: (contract: ContractRecord) => void;
  onOpenUploader: () => void;
}

function formatUsd(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

function daysUntil(dateStr: string): number {
  const target = new Date(dateStr);
  return Math.ceil((target.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
}

export function DashboardView({
  contracts,
  onSelectView,
  onSelectContract,
  onOpenUploader,
}: DashboardViewProps) {
  const activeContracts = contracts.filter((c) => c.stage === 'active');
  const pendingContracts = contracts.filter((c) =>
    ['intake', 'legal_review', 'approval', 'signature'].includes(c.stage)
  );
  const expiringSoon = contracts.filter((c) => {
    const d = daysUntil(c.endDate);
    return c.stage === 'expiring' || (d >= 0 && d <= 60 && c.stage !== 'archived');
  });

  const totalValue = contracts.reduce((acc, c) => acc + (c.amountUsd ?? 0), 0);

  const countByCategory = contracts.reduce((acc, c) => {
    acc[c.category] = (acc[c.category] ?? 0) + 1;
    return acc;
  }, {} as Record<ContractCategoryId, number>);

  const valueByCategory = contracts.reduce((acc, c) => {
    acc[c.category] = (acc[c.category] ?? 0) + (c.amountUsd ?? 0);
    return acc;
  }, {} as Record<ContractCategoryId, number>);

  return (
    <div className="space-y-6">
      {/* BSC Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-[#0F1013] text-white p-6 md:p-7 border border-black/10 shadow-sm">
        <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-[#FFED00]/15 to-transparent pointer-events-none" />
        <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFED00]/15 border border-[#FFED00]/30 text-[#FFED00] text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              CLM Inteligente • Inspirado en Ironclad & Identidad BSC
            </div>
            <h1 className="font-display text-2xl md:text-3xl font-extrabold tracking-tight text-white">
              Centro de Control Contractual — Barcelona S.C.
            </h1>
            <p className="text-sm text-zinc-300 leading-relaxed">
              Almacena, clasifica automáticamente y gestiona el ciclo de vida completo de los{' '}
              <span className="text-[#FFED00] font-semibold">7 módulos legales del club</span>:
              Jugadores, Auspicios, Administradores, Créditos, Licencias, Acuerdos de Pagos y Proveedores.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenUploader}
              className="inline-flex items-center gap-2 bg-[#FFED00] hover:bg-[#f2de00] text-[#0F1013] font-display font-extrabold text-xs uppercase tracking-wider px-5 py-3.5 rounded-xl shadow-md transition cursor-pointer"
            >
              <UploadCloud className="w-4 h-4 stroke-[2.5]" />
              Subir y Clasificar Contrato
            </button>
            <button
              type="button"
              onClick={() => onSelectView('workflows')}
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white font-semibold text-xs px-4 py-3.5 rounded-xl border border-white/15 transition cursor-pointer"
            >
              Ver Flujos Activos
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 border border-zinc-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Total Contratos
            </span>
            <span className="w-9 h-9 rounded-lg bg-zinc-900 text-[#FFED00] flex items-center justify-center">
              <FileText className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="font-display text-3xl font-extrabold text-zinc-900">
              {contracts.length}
            </span>
            <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
              {activeContracts.length} vigentes
            </span>
          </div>
        </div>

        <div className="bg-white rounded-xl p-5 border border-zinc-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Valor Contractual
            </span>
            <span className="w-9 h-9 rounded-lg bg-[#FFED00] text-[#0F1013] flex items-center justify-center">
              <DollarSign className="w-4 h-4 stroke-[2.5]" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="font-display text-2xl font-extrabold text-zinc-900">
              {formatUsd(totalValue)}
            </span>
            <span className="text-xs text-zinc-500">USD total</span>
          </div>
        </div>

        <div className="bg-white rounded-xl p-5 border border-zinc-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              En Flujo / Revisión
            </span>
            <span className="w-9 h-9 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="font-display text-3xl font-extrabold text-zinc-900">
              {pendingContracts.length}
            </span>
            <span className="text-xs text-amber-800 font-medium">Requieren gestión</span>
          </div>
        </div>

        <div className="bg-white rounded-xl p-5 border border-zinc-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Alertas de Vencimiento
            </span>
            <span className="w-9 h-9 rounded-lg bg-[#D91E2A]/10 text-[#D91E2A] flex items-center justify-center">
              <AlertTriangle className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="font-display text-3xl font-extrabold text-[#D91E2A]">
              {expiringSoon.length}
            </span>
            <span className="text-xs text-zinc-500">Próximos 60 días</span>
          </div>
        </div>
      </div>

      {/* 7 Modules Grid */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="font-display text-lg font-extrabold text-zinc-900">
              Módulos Contractuales del Club (7)
            </h2>
            <p className="text-xs text-zinc-500">
              Haz clic en cualquier módulo para revisar sus contratos, checklist jurídico y vencimientos.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectView('all')}
            className="text-xs font-semibold text-zinc-800 hover:text-black underline underline-offset-4 cursor-pointer"
          >
            Ver repositorio completo →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {CONTRACT_MODULES.map((mod) => {
            const count = countByCategory[mod.id] ?? 0;
            const modValue = valueByCategory[mod.id] ?? 0;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onSelectView(mod.id)}
                className="text-left bg-white hover:bg-zinc-50 rounded-xl p-4 border border-zinc-200/90 hover:border-[#0F1013] transition group shadow-xs cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-flex items-center gap-2">
                      <span className="w-8 h-8 rounded-lg bg-[#0F1013] text-[#FFED00] flex items-center justify-center group-hover:bg-[#FFED00] group-hover:text-[#0F1013] transition">
                        <ModuleIcon category={mod.id} className="w-4 h-4" />
                      </span>
                      <span className="text-[11px] font-mono-code font-semibold text-zinc-400">
                        MÓDULO 0{mod.number}
                      </span>
                    </span>
                    <span className="font-mono-code text-xs font-bold px-2.5 py-0.5 rounded-full bg-zinc-100 text-zinc-900">
                      {count}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-sm text-zinc-900 mb-1">
                    {mod.shortName}
                  </h3>
                  <p className="text-xs text-zinc-500 line-clamp-2 leading-relaxed">
                    {mod.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-100 flex items-center justify-between text-xs">
                  <span className="font-mono-code font-semibold text-zinc-700">
                    {formatUsd(modValue)}
                  </span>
                  <span className="font-semibold text-zinc-900 group-hover:translate-x-0.5 transition inline-flex items-center gap-1">
                    Abrir <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Row: Lifecycle Funnel + Expiring Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Lifecycle Funnel */}
        <div className="lg:col-span-6 bg-white rounded-xl border border-zinc-200/80 p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-display font-bold text-base text-zinc-900">
                Ciclo de Vida Contractual
              </h3>
              <p className="text-xs text-zinc-500">Distribución por etapa de flujo CLM</p>
            </div>
            <CheckCircle2 className="w-4 h-4 text-zinc-400" />
          </div>
          <div className="space-y-3">
            {LIFECYCLE_STAGES.map((stage) => {
              const count = contracts.filter((c) => c.stage === stage.id).length;
              const pct = contracts.length > 0 ? Math.round((count / contracts.length) * 100) : 0;
              return (
                <div key={stage.id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-zinc-800 flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${stage.dotClass}`} />
                      {stage.label}
                    </span>
                    <span className="font-mono-code text-zinc-600">
                      {count} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-zinc-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#0F1013] transition-all duration-300"
                      style={{ width: `${Math.max(pct, count > 0 ? 6 : 0)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Urgent Expirations & Pending Reviews */}
        <div className="lg:col-span-6 bg-white rounded-xl border border-zinc-200/80 p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-display font-bold text-base text-zinc-900">
                Atención Prioritaria
              </h3>
              <p className="text-xs text-zinc-500">
                Contratos pendientes de aprobación, firma o próximos a vencer
              </p>
            </div>
            <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#FFED00] text-[#0F1013]">
              Acción Legal
            </span>
          </div>

          <div className="space-y-2.5">
            {contracts
              .filter(
                (c) =>
                  c.stage !== 'active' &&
                  c.stage !== 'archived' ||
                  daysUntil(c.endDate) <= 60
              )
              .slice(0, 5)
              .map((c) => {
                const stageMeta = STAGE_BY_ID[c.stage];
                const days = daysUntil(c.endDate);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => onSelectContract(c)}
                    className="w-full text-left p-3 rounded-xl border border-zinc-200 hover:border-zinc-900 hover:bg-zinc-50 transition flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="font-mono-code text-[11px] font-semibold text-zinc-500">
                          {c.id}
                        </span>
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${stageMeta.pillClass}`}
                        >
                          {stageMeta.shortLabel}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-zinc-900 truncate">{c.title}</p>
                      <p className="text-xs text-zinc-500 truncate">{c.counterparty}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p
                        className={`text-xs font-mono-code font-bold ${
                          days <= 45 ? 'text-[#D91E2A]' : 'text-zinc-700'
                        }`}
                      >
                        {days >= 0 ? `${days}d` : 'Vencido'}
                      </p>
                      <p className="text-[11px] text-zinc-400">vence {c.endDate}</p>
                    </div>
                  </button>
                );
              })}
          </div>
        </div>
      </div>
    </div>
  );
}
