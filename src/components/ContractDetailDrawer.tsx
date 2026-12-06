import { useState } from 'react';
import {
  AlertTriangle,
  Calendar,
  CheckSquare,
  Download,
  FileText,
  History,
  Send,
  Square,
  Trash2,
  User,
  X,
} from 'lucide-react';
import {
  CONTRACT_MODULES,
  LIFECYCLE_STAGES,
  MODULE_BY_ID,
  STAGE_BY_ID,
} from '../data/modules';
import type { ContractCategoryId, ContractRecord, LifecycleStage } from '../types/clm';
import { ModuleIcon } from './BscCrest';

interface ContractDetailDrawerProps {
  contract: ContractRecord | null;
  onClose: () => void;
  onChangeStage: (contractId: string, stage: LifecycleStage) => void;
  onChangeCategory: (contractId: string, category: ContractCategoryId) => void;
  onToggleChecklist: (contractId: string, itemId: string) => void;
  onAddNote: (contractId: string, note: string) => void;
  onDeleteContract: (contractId: string) => void;
}

export function ContractDetailDrawer({
  contract,
  onClose,
  onChangeStage,
  onChangeCategory,
  onToggleChecklist,
  onAddNote,
  onDeleteContract,
}: ContractDetailDrawerProps) {
  const [activeTab, setActiveTab] = useState<'summary' | 'document' | 'audit'>('summary');
  const [noteInput, setNoteInput] = useState('');

  if (!contract) return null;

  const mod = MODULE_BY_ID[contract.category];
  const stage = STAGE_BY_ID[contract.stage];
  const completedChecklist = contract.checklist.filter((i) => i.checked).length;

  const handleDownloadTxt = () => {
    const blob = new Blob(
      [
        `BARCELONA SPORTING CLUB — REPOSITORIO CLM\n` +
          `ID: ${contract.id}\n` +
          `Módulo: ${mod.name}\n` +
          `Título: ${contract.title}\n` +
          `Contraparte: ${contract.counterparty}\n` +
          `Vigencia: ${contract.startDate} al ${contract.endDate}\n` +
          `====================================================\n\n` +
          (contract.rawText || contract.summary),
      ],
      { type: 'text/plain;charset=utf-8' }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${contract.id}_${contract.fileName.replace(/\.[^.]+$/, '')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const submitNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteInput.trim()) return;
    onAddNote(contract.id, noteInput.trim());
    setNoteInput('');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs">
      <div className="w-full max-w-2xl bg-white h-full shadow-2xl flex flex-col border-l border-zinc-200 animate-in slide-in-from-right duration-200">
        {/* Top Header */}
        <div className="bg-[#0F1013] text-white px-6 py-4 border-b border-white/10">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-mono-code text-xs font-bold text-[#FFED00]">
                  {contract.id}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/10 text-zinc-200">
                  <ModuleIcon category={contract.category} className="w-3 h-3" />
                  {mod.shortName}
                </span>
                <span
                  className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${stage.pillClass}`}
                >
                  {stage.shortLabel}
                </span>
              </div>
              <h2 className="font-display text-lg font-extrabold text-white leading-snug">
                {contract.title}
              </h2>
              <p className="text-xs text-zinc-400">
                Contraparte: <span className="text-zinc-200 font-medium">{contract.counterparty}</span>
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-zinc-300 hover:text-white transition cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Lifecycle Stepper */}
        <div className="bg-zinc-50 border-b border-zinc-200 px-6 py-3 overflow-x-auto">
          <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-2">
            Etapa del Ciclo de Vida (clic para actualizar)
          </p>
          <div className="flex items-center gap-1.5 min-w-max">
            {LIFECYCLE_STAGES.map((st) => {
              const active = st.id === contract.stage;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => onChangeStage(contract.id, st.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition cursor-pointer border ${
                    active
                      ? 'bg-[#FFED00] text-[#0F1013] border-[#0F1013] shadow-2xs'
                      : 'bg-white text-zinc-600 border-zinc-200 hover:border-zinc-400'
                  }`}
                >
                  {st.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sub-navigation Tabs */}
        <div className="px-6 border-b border-zinc-200 flex items-center gap-6 bg-white">
          <button
            type="button"
            onClick={() => setActiveTab('summary')}
            className={`py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition cursor-pointer ${
              activeTab === 'summary'
                ? 'border-[#0F1013] text-[#0F1013]'
                : 'border-transparent text-zinc-400 hover:text-zinc-700'
            }`}
          >
            Resumen y Checklist
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('document')}
            className={`py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'document'
                ? 'border-[#0F1013] text-[#0F1013]'
                : 'border-transparent text-zinc-400 hover:text-zinc-700'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            Texto del Contrato
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('audit')}
            className={`py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'audit'
                ? 'border-[#0F1013] text-[#0F1013]'
                : 'border-transparent text-zinc-400 hover:text-zinc-700'
            }`}
          >
            <History className="w-3.5 h-3.5" />
            Bitácora ({contract.auditLog.length})
          </button>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeTab === 'summary' && (
            <>
              {/* Key Metadata Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                    Monto Contractual
                  </span>
                  <p className="font-mono-code font-bold text-sm text-zinc-900 mt-1">
                    {contract.amountUsd !== null
                      ? `USD ${contract.amountUsd.toLocaleString('en-US')}`
                      : 'Por definir'}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> Vigencia
                  </span>
                  <p className="font-mono-code font-semibold text-xs text-zinc-900 mt-1">
                    {contract.startDate} → {contract.endDate}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200 col-span-2 sm:col-span-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1">
                    <User className="w-3 h-3" /> Responsable
                  </span>
                  <p className="font-semibold text-xs text-zinc-900 mt-1 truncate">
                    {contract.owner}
                  </p>
                </div>
              </div>

              {/* Classification & Reassign */}
              <div className="p-4 rounded-xl border border-zinc-200 bg-white space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold text-zinc-900">
                      Clasificación del Módulo ({contract.classificationConfidence}% confianza)
                    </p>
                    <p className="text-xs text-zinc-500">{contract.summary}</p>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 pt-2 border-t border-zinc-100">
                  <label className="text-xs font-semibold text-zinc-600 shrink-0">
                    Reasignar módulo:
                  </label>
                  <select
                    value={contract.category}
                    onChange={(e) =>
                      onChangeCategory(contract.id, e.target.value as ContractCategoryId)
                    }
                    className="text-xs font-semibold bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#FFED00]"
                  >
                    {CONTRACT_MODULES.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.number}. {m.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Risk Flags */}
              {contract.riskFlags.length > 0 && (
                <div className="p-4 rounded-xl bg-red-50 border border-red-200 space-y-1.5">
                  <p className="text-xs font-bold text-[#D91E2A] flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4" />
                    Alertas y Cláusulas Sensibles ({contract.riskLevel.toUpperCase()})
                  </p>
                  <ul className="list-disc pl-5 text-xs text-red-950 space-y-0.5">
                    {contract.riskFlags.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Module-Specific Legal Checklist */}
              <div className="p-4 rounded-xl border border-zinc-200 bg-white space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-display font-bold text-sm text-zinc-900">
                      Checklist Jurídico — {mod.shortName}
                    </h3>
                    <p className="text-xs text-zinc-500">
                      Controles obligatorios antes de firma o renovación
                    </p>
                  </div>
                  <span className="font-mono-code text-xs font-bold px-2.5 py-1 rounded-full bg-zinc-100 text-zinc-800">
                    {completedChecklist}/{contract.checklist.length}
                  </span>
                </div>

                <div className="space-y-2">
                  {contract.checklist.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onToggleChecklist(contract.id, item.id)}
                      className={`w-full text-left p-2.5 rounded-lg border flex items-center gap-2.5 text-xs transition cursor-pointer ${
                        item.checked
                          ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                          : 'bg-zinc-50 border-zinc-200 text-zinc-800 hover:border-zinc-400'
                      }`}
                    >
                      {item.checked ? (
                        <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0" />
                      ) : (
                        <Square className="w-4 h-4 text-zinc-400 shrink-0" />
                      )}
                      <span className={item.checked ? 'line-through opacity-80' : 'font-medium'}>
                        {item.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeTab === 'document' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between bg-zinc-50 border border-zinc-200 rounded-xl p-3.5">
                <div className="min-w-0">
                  <p className="text-xs font-bold text-zinc-900 truncate">{contract.fileName}</p>
                  <p className="text-[11px] text-zinc-500">
                    Tamaño: {(contract.fileSize / 1024).toFixed(1)} KB
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleDownloadTxt}
                  className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-lg bg-[#0F1013] text-[#FFED00] hover:bg-zinc-800 transition cursor-pointer shrink-0"
                >
                  <Download className="w-3.5 h-3.5" />
                  Descargar copia
                </button>
              </div>

              <div className="bg-zinc-900 text-zinc-100 rounded-xl p-4 font-mono-code text-xs leading-relaxed whitespace-pre-wrap border border-zinc-800 max-h-[460px] overflow-y-auto">
                {contract.rawText || contract.summary}
              </div>
            </div>
          )}

          {activeTab === 'audit' && (
            <div className="space-y-5">
              <form onSubmit={submitNote} className="flex gap-2">
                <input
                  type="text"
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  placeholder="Agregar observación jurídica o comentario de aprobación..."
                  className="flex-1 text-xs bg-zinc-50 border border-zinc-300 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#FFED00]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0F1013] text-[#FFED00] text-xs font-bold hover:bg-zinc-800 transition cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  Registrar
                </button>
              </form>

              <div className="space-y-3">
                {contract.auditLog.map((entry) => (
                  <div
                    key={entry.id}
                    className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200 space-y-1"
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-bold text-zinc-900">{entry.actor}</span>
                      <span className="font-mono-code text-zinc-400">{entry.timestamp}</span>
                    </div>
                    <p className="text-xs text-zinc-700">{entry.action}</p>
                    {entry.note && <p className="text-xs text-zinc-500 italic">{entry.note}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-zinc-50 border-t border-zinc-200 flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              onDeleteContract(contract.id);
              onClose();
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D91E2A] hover:underline cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Eliminar del repositorio
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-zinc-900 text-white text-xs font-bold hover:bg-zinc-800 transition cursor-pointer"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
