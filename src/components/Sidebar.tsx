import {
  Download,
  FolderKanban,
  GitBranch,
  LayoutDashboard,
  Plus,
  RotateCcw,
} from 'lucide-react';
import { CONTRACT_MODULES } from '../data/modules';
import type { ContractCategoryId } from '../types/clm';
import { BscCrest, ModuleIcon } from './BscCrest';

export type ActiveView = 'dashboard' | 'all' | 'workflows' | ContractCategoryId;

interface SidebarProps {
  activeView: ActiveView;
  onSelectView: (view: ActiveView) => void;
  countsByCategory: Record<ContractCategoryId, number>;
  totalCount: number;
  pendingWorkflowCount: number;
  onOpenUploader: () => void;
  onExportBackup: () => void;
  onResetDemo: () => void;
}

export function Sidebar({
  activeView,
  onSelectView,
  countsByCategory,
  totalCount,
  pendingWorkflowCount,
  onOpenUploader,
  onExportBackup,
  onResetDemo,
}: SidebarProps) {
  return (
    <aside className="w-72 shrink-0 bg-[#0F1013] text-white flex flex-col border-r border-white/10 min-h-screen select-none">
      {/* Tricolor top accent bar inspired by BSC */}
      <div className="h-1.5 w-full flex">
        <div className="flex-1 bg-[#FFED00]" />
        <div className="w-10 bg-[#D91E2A]" />
        <div className="w-6 bg-[#1F2229]" />
      </div>

      {/* Club Branding */}
      <div className="px-5 py-5 border-b border-white/10 flex items-center gap-3.5">
        <BscCrest className="w-11 h-11 shrink-0" />
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="font-display font-extrabold tracking-wide text-sm text-[#FFED00] uppercase">
              Barcelona S.C.
            </span>
          </div>
          <p className="text-xs font-semibold text-white/90 truncate">LegalTech CLM</p>
          <p className="text-[11px] text-zinc-400 truncate">Dirección Jurídica • Ecuador</p>
        </div>
      </div>

      {/* Primary CTA */}
      <div className="px-4 pt-4 pb-2">
        <button
          type="button"
          onClick={onOpenUploader}
          className="w-full flex items-center justify-center gap-2 bg-[#FFED00] hover:bg-[#f2de00] active:scale-[0.99] text-[#0F1013] font-display font-extrabold text-xs uppercase tracking-wider py-3 px-4 rounded-xl shadow-lg shadow-yellow-500/10 transition cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[2.75]" />
          Subir y Clasificar Contrato
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-6">
        {/* General Workspace */}
        <div>
          <p className="px-3 mb-2 text-[10px] font-bold uppercase tracking-widest text-zinc-500">
            Espacio Legal
          </p>
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => onSelectView('dashboard')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition cursor-pointer ${
                activeView === 'dashboard'
                  ? 'bg-white/10 text-[#FFED00] border-l-2 border-[#FFED00]'
                  : 'text-zinc-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <LayoutDashboard className="w-4 h-4" />
                Panel Ejecutivo
              </span>
            </button>

            <button
              type="button"
              onClick={() => onSelectView('all')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition cursor-pointer ${
                activeView === 'all'
                  ? 'bg-white/10 text-[#FFED00] border-l-2 border-[#FFED00]'
                  : 'text-zinc-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <FolderKanban className="w-4 h-4" />
                Repositorio Global
              </span>
              <span className="text-[11px] font-mono-code px-2 py-0.5 rounded-full bg-white/10 text-zinc-200">
                {totalCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onSelectView('workflows')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition cursor-pointer ${
                activeView === 'workflows'
                  ? 'bg-white/10 text-[#FFED00] border-l-2 border-[#FFED00]'
                  : 'text-zinc-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <GitBranch className="w-4 h-4" />
                Flujos de Aprobación
              </span>
              {pendingWorkflowCount > 0 && (
                <span className="text-[11px] font-mono-code px-2 py-0.5 rounded-full bg-[#D91E2A] text-white font-semibold">
                  {pendingWorkflowCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* 7 Contract Modules */}
        <div>
          <div className="px-3 mb-2 flex items-center justify-between">
            <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
              Módulos de Contratos
            </p>
            <span className="text-[10px] font-mono-code text-zinc-500">7 áreas</span>
          </div>
          <div className="space-y-1">
            {CONTRACT_MODULES.map((mod) => {
              const active = activeView === mod.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => onSelectView(mod.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition cursor-pointer group ${
                    active
                      ? 'bg-[#FFED00] text-[#0F1013] font-bold shadow-sm'
                      : 'text-zinc-300 hover:bg-white/5 hover:text-white font-medium'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 ${
                        active
                          ? 'bg-[#0F1013] text-[#FFED00]'
                          : 'bg-white/5 text-zinc-400 group-hover:text-[#FFED00]'
                      }`}
                    >
                      <ModuleIcon category={mod.id} className="w-3.5 h-3.5" />
                    </span>
                    <span className="truncate">
                      {mod.number}. {mod.shortName}
                    </span>
                  </span>
                  <span
                    className={`text-[11px] font-mono-code px-2 py-0.5 rounded-full ${
                      active
                        ? 'bg-[#0F1013]/15 text-[#0F1013] font-bold'
                        : 'bg-white/10 text-zinc-300'
                    }`}
                  >
                    {countsByCategory[mod.id] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Local persistence footer */}
      <div className="p-4 border-t border-white/10 space-y-2 bg-[#0B0C0E]">
        <p className="text-[11px] text-zinc-400 leading-relaxed">
          Modo Local React • Almacenamiento persistente en navegador
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onExportBackup}
            className="flex-1 flex items-center justify-center gap-1.5 text-xs font-medium py-2 px-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-200 transition cursor-pointer"
            title="Exportar repositorio en formato JSON"
          >
            <Download className="w-3.5 h-3.5" />
            Respaldo
          </button>
          <button
            type="button"
            onClick={onResetDemo}
            className="flex-1 flex items-center justify-center gap-1.5 text-xs font-medium py-2 px-2.5 rounded-lg bg-white/5 hover:bg-red-950/60 hover:text-red-300 text-zinc-300 transition cursor-pointer"
            title="Restaurar contratos de ejemplo iniciales"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Restaurar
          </button>
        </div>
      </div>
    </aside>
  );
}
