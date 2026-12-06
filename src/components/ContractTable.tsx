import { useMemo, useState } from 'react';
import {
  AlertCircle,
  ChevronRight,
  Filter,
  Search,
  Sparkles,
  UploadCloud,
} from 'lucide-react';
import { LIFECYCLE_STAGES, MODULE_BY_ID, STAGE_BY_ID } from '../data/modules';
import type { ContractRecord, LifecycleStage, RiskLevel } from '../types/clm';
import { ModuleIcon } from './BscCrest';

interface ContractTableProps {
  title: string;
  subtitle: string;
  contracts: ContractRecord[];
  showCategoryColumn?: boolean;
  onSelectContract: (contract: ContractRecord) => void;
  onOpenUploader: () => void;
}

function formatUsd(val: number | null): string {
  if (val === null) return 'Por definir';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(val);
}

const RISK_STYLES: Record<RiskLevel, string> = {
  bajo: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  medio: 'bg-amber-50 text-amber-900 border-amber-200',
  alto: 'bg-red-50 text-[#D91E2A] border-red-200 font-semibold',
};

export function ContractTable({
  title,
  subtitle,
  contracts,
  showCategoryColumn = true,
  onSelectContract,
  onOpenUploader,
}: ContractTableProps) {
  const [search, setSearch] = useState('');
  const [stageFilter, setStageFilter] = useState<LifecycleStage | 'all'>('all');
  const [riskFilter, setRiskFilter] = useState<RiskLevel | 'all'>('all');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return contracts.filter((c) => {
      if (stageFilter !== 'all' && c.stage !== stageFilter) return false;
      if (riskFilter !== 'all' && c.riskLevel !== riskFilter) return false;
      if (!q) return true;
      return (
        c.title.toLowerCase().includes(q) ||
        c.counterparty.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q) ||
        c.fileName.toLowerCase().includes(q) ||
        c.rawText.toLowerCase().includes(q)
      );
    });
  }, [contracts, search, stageFilter, riskFilter]);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-zinc-200/90 p-5 md:p-6 shadow-xs flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="font-display text-xl md:text-2xl font-extrabold text-zinc-900">
            {title}
          </h1>
          <p className="text-sm text-zinc-500 mt-1">{subtitle}</p>
        </div>
        <button
          type="button"
          onClick={onOpenUploader}
          className="inline-flex items-center gap-2 bg-[#0F1013] hover:bg-zinc-800 text-[#FFED00] font-display font-bold text-xs uppercase tracking-wider px-4 py-3 rounded-xl transition cursor-pointer shrink-0"
        >
          <UploadCloud className="w-4 h-4" />
          Subir Contrato
        </button>
      </div>

      {/* Filters Toolbar */}
      <div className="bg-white rounded-xl border border-zinc-200/90 p-3.5 shadow-xs flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por código BSC, contraparte, título o texto interno del contrato..."
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-zinc-50 border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFED00] focus:border-[#0F1013]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex items-center gap-1.5 text-xs text-zinc-500 px-1">
            <Filter className="w-3.5 h-3.5" />
            Filtros:
          </div>

          <select
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value as LifecycleStage | 'all')}
            className="text-xs font-medium bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#FFED00]"
          >
            <option value="all">Todas las etapas</option>
            {LIFECYCLE_STAGES.map((st) => (
              <option key={st.id} value={st.id}>
                {st.label}
              </option>
            ))}
          </select>

          <select
            value={riskFilter}
            onChange={(e) => setRiskFilter(e.target.value as RiskLevel | 'all')}
            className="text-xs font-medium bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#FFED00]"
          >
            <option value="all">Todo riesgo</option>
            <option value="bajo">Riesgo Bajo</option>
            <option value="medio">Riesgo Medio</option>
            <option value="alto">Riesgo Alto</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-zinc-200/90 shadow-xs overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-zinc-100 text-zinc-500 flex items-center justify-center mx-auto">
              <AlertCircle className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-base text-zinc-900">
              No se encontraron contratos
            </h3>
            <p className="text-xs text-zinc-500 max-w-md mx-auto">
              Ajusta los filtros de búsqueda o sube un nuevo documento para que el sistema lo clasifique automáticamente en este módulo.
            </p>
            <button
              type="button"
              onClick={onOpenUploader}
              className="inline-flex items-center gap-2 bg-[#FFED00] hover:bg-[#f2de00] text-[#0F1013] font-bold text-xs px-4 py-2.5 rounded-lg transition cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Subir y Clasificar Contrato
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-zinc-50 border-b border-zinc-200 text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                  <th className="py-3.5 px-4">ID / Contrato</th>
                  {showCategoryColumn && <th className="py-3.5 px-4">Módulo</th>}
                  <th className="py-3.5 px-4">Contraparte</th>
                  <th className="py-3.5 px-4">Etapa CLM</th>
                  <th className="py-3.5 px-4">Monto USD</th>
                  <th className="py-3.5 px-4">Vencimiento</th>
                  <th className="py-3.5 px-4">Riesgo</th>
                  <th className="py-3.5 px-4 text-right">Detalle</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 text-sm">
                {filtered.map((c) => {
                  const mod = MODULE_BY_ID[c.category];
                  const stage = STAGE_BY_ID[c.stage];
                  return (
                    <tr
                      key={c.id}
                      onClick={() => onSelectContract(c)}
                      className="hover:bg-yellow-50/40 transition cursor-pointer group"
                    >
                      <td className="py-3.5 px-4 max-w-xs">
                        <div className="font-mono-code text-[11px] text-zinc-400 font-semibold">
                          {c.id}
                        </div>
                        <div className="font-semibold text-zinc-900 group-hover:text-black line-clamp-1">
                          {c.title}
                        </div>
                        <div className="text-[11px] text-zinc-400 truncate">{c.fileName}</div>
                      </td>

                      {showCategoryColumn && (
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-100 text-zinc-800 text-xs font-semibold">
                            <ModuleIcon category={c.category} className="w-3.5 h-3.5" />
                            {mod.shortName}
                          </span>
                        </td>
                      )}

                      <td className="py-3.5 px-4 text-zinc-700 font-medium max-w-[200px] truncate">
                        {c.counterparty}
                      </td>

                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border ${stage.pillClass}`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${stage.dotClass}`} />
                          {stage.shortLabel}
                        </span>
                      </td>

                      <td className="py-3.5 px-4 font-mono-code text-xs font-semibold text-zinc-800 whitespace-nowrap">
                        {formatUsd(c.amountUsd)}
                      </td>

                      <td className="py-3.5 px-4 font-mono-code text-xs text-zinc-600 whitespace-nowrap">
                        {c.endDate}
                      </td>

                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span
                          className={`inline-block text-[11px] px-2.5 py-0.5 rounded-full border capitalize ${
                            RISK_STYLES[c.riskLevel]
                          }`}
                        >
                          {c.riskLevel}
                        </span>
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-zinc-100 group-hover:bg-[#FFED00] text-zinc-600 group-hover:text-[#0F1013] transition">
                          <ChevronRight className="w-4 h-4" />
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
