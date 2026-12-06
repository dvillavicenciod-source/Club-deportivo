import { useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  FileUp,
  Loader2,
  Sparkles,
  Wand2,
  X,
} from 'lucide-react';
import { CONTRACT_MODULES, LIFECYCLE_STAGES, MODULE_BY_ID } from '../data/modules';
import { SAMPLE_UPLOAD_TEMPLATES } from '../data/sampleContracts';
import type {
  ClassificationResult,
  ContractCategoryId,
  ContractRecord,
  LifecycleStage,
} from '../types/clm';
import { classifyContract } from '../utils/classifier';
import { parseContractFile } from '../utils/fileParser';
import { ModuleIcon } from './BscCrest';

interface ContractUploaderModalProps {
  isOpen: boolean;
  onClose: () => void;
  existingContracts: ContractRecord[];
  onSaveContract: (record: ContractRecord) => void;
}

const CATEGORY_CODE: Record<ContractCategoryId, string> = {
  jugadores: 'JUG',
  auspicios: 'AUS',
  administradores: 'ADM',
  creditos: 'CRE',
  licencias: 'LIC',
  acuerdos_pagos: 'PAG',
  proveedores: 'PRV',
};

export function ContractUploaderModal({
  isOpen,
  onClose,
  existingContracts,
  onSaveContract,
}: ContractUploaderModalProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isParsing, setIsParsing] = useState(false);
  const [parseWarning, setParseWarning] = useState<string | null>(null);

  const [fileName, setFileName] = useState('');
  const [fileType, setFileType] = useState('text/plain');
  const [fileSize, setFileSize] = useState(0);
  const [rawText, setRawText] = useState('');

  const [analysis, setAnalysis] = useState<ClassificationResult | null>(null);

  // Editable form state populated by classifier
  const [selectedCategory, setSelectedCategory] = useState<ContractCategoryId>('jugadores');
  const [title, setTitle] = useState('');
  const [counterparty, setCounterparty] = useState('');
  const [amountInput, setAmountInput] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [stage, setStage] = useState<LifecycleStage>('legal_review');
  const [owner, setOwner] = useState('Abg. Sofía Cevallos');

  if (!isOpen) return null;

  const runAnalysis = (text: string, name: string) => {
    const result = classifyContract(text, name);
    setAnalysis(result);
    setSelectedCategory(result.predictedCategory);
    setTitle(result.extracted.suggestedTitle);
    setCounterparty(result.extracted.counterparty);
    setAmountInput(result.extracted.amountUsd !== null ? String(result.extracted.amountUsd) : '');
    setStartDate(result.extracted.startDate);
    setEndDate(result.extracted.endDate);
  };

  const handleFile = async (file: File) => {
    setIsParsing(true);
    setParseWarning(null);
    const parsed = await parseContractFile(file);
    setFileName(parsed.fileName);
    setFileType(parsed.fileType);
    setFileSize(parsed.fileSize);
    setRawText(parsed.text);
    if (parsed.warning) setParseWarning(parsed.warning);
    runAnalysis(parsed.text, parsed.fileName);
    setIsParsing(false);
  };

  const handleLoadSample = (idx: number) => {
    const sample = SAMPLE_UPLOAD_TEMPLATES[idx];
    if (!sample) return;
    setParseWarning(null);
    setFileName(sample.fileName);
    setFileType('text/plain');
    setFileSize(new Blob([sample.text]).size);
    setRawText(sample.text);
    runAnalysis(sample.text, sample.fileName);
  };

  const handleReanalyzeText = () => {
    const effectiveName = fileName || 'Contrato_Subido_BSC.txt';
    setFileName(effectiveName);
    setFileSize(new Blob([rawText]).size);
    runAnalysis(rawText, effectiveName);
  };

  const handleSave = () => {
    if (!analysis) return;
    const modMeta = MODULE_BY_ID[selectedCategory];
    const existingInCat = existingContracts.filter((c) => c.category === selectedCategory).length;
    const seq = String(existingInCat + 1).padStart(3, '0');
    const year = new Date().getFullYear();
    const id = `BSC-${CATEGORY_CODE[selectedCategory]}-${year}-${seq}`;

    const parsedAmount = amountInput.trim() ? Number(amountInput) : null;
    const cleanAmount = parsedAmount !== null && !Number.isNaN(parsedAmount) ? parsedAmount : null;
    const nowIso = new Date().toISOString();
    const nowLabel = nowIso.slice(0, 16).replace('T', ' ');

    const topScoreObj = analysis.scores.find((s) => s.category === selectedCategory);

    const record: ContractRecord = {
      id,
      title: title.trim() || `${modMeta.shortName} — ${counterparty || 'Nuevo Contrato'}`,
      category: selectedCategory,
      stage,
      counterparty: counterparty.trim() || 'Contraparte por definir',
      amountUsd: cleanAmount,
      startDate: startDate || nowIso.slice(0, 10),
      endDate: endDate || nowIso.slice(0, 10),
      fileName: fileName || `${id}.txt`,
      fileType,
      fileSize,
      rawText,
      summary: analysis.extracted.summary,
      riskLevel: analysis.extracted.riskLevel,
      riskFlags: analysis.extracted.riskFlags,
      classificationConfidence: analysis.confidence,
      matchedKeywords: topScoreObj?.matchedKeywords ?? [],
      checklist: modMeta.defaultChecklist.map((label, i) => ({
        id: `${id}-chk-${i + 1}`,
        label,
        checked: false,
      })),
      auditLog: [
        {
          id: `${id}-log-1`,
          timestamp: nowLabel,
          actor: owner,
          action:
            selectedCategory === analysis.predictedCategory
              ? `Clasificado automáticamente en ${modMeta.name} (${analysis.confidence}% confianza)`
              : `Clasificado manualmente en ${modMeta.name} (sugerencia previa: ${
                  MODULE_BY_ID[analysis.predictedCategory].shortName
                })`,
        },
      ],
      owner,
      createdAt: nowIso,
      updatedAt: nowIso,
    };

    onSaveContract(record);
    // Reset & close
    setAnalysis(null);
    setRawText('');
    setFileName('');
    setParseWarning(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl w-full max-w-4xl shadow-2xl border border-zinc-200 overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="bg-[#0F1013] text-white px-6 py-4 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-[#FFED00] text-[#0F1013] flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </span>
            <div>
              <h2 className="font-display font-extrabold text-base tracking-tight">
                Ingreso Inteligente y Clasificador de Contratos
              </h2>
              <p className="text-xs text-zinc-400">
                Sube un archivo (.PDF, .DOCX, .TXT) o pega el texto; el motor determinará el módulo BSC automáticamente.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-zinc-300 hover:text-white transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Dropzone + Sample Quick Loaders */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 space-y-3">
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragging(false);
                  const dropped = e.dataTransfer.files?.[0];
                  if (dropped) void handleFile(dropped);
                }}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-6 text-center transition cursor-pointer ${
                  isDragging
                    ? 'border-[#0F1013] bg-yellow-50'
                    : 'border-zinc-300 hover:border-[#0F1013] bg-zinc-50/70'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.docx,.txt,.md,.rtf,.csv"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) void handleFile(f);
                  }}
                />
                {isParsing ? (
                  <div className="flex flex-col items-center gap-2 py-2">
                    <Loader2 className="w-8 h-8 animate-spin text-[#0F1013]" />
                    <p className="text-sm font-semibold text-zinc-800">
                      Extrayendo texto y clasificando contrato...
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-11 h-11 rounded-xl bg-[#FFED00] text-[#0F1013] flex items-center justify-center shadow-xs">
                      <FileUp className="w-5 h-5" />
                    </div>
                    <p className="text-sm font-bold text-zinc-900">
                      {fileName ? `Archivo cargado: ${fileName}` : 'Arrastra tu contrato aquí o haz clic para seleccionar'}
                    </p>
                    <p className="text-xs text-zinc-500">
                      Soporta archivos locales <span className="font-semibold">PDF, DOCX, TXT, MD y RTF</span>
                    </p>
                  </div>
                )}
              </div>

              {parseWarning && (
                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
                  <span>{parseWarning}</span>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-zinc-600">
                    Texto extraído o pegado manualmente
                  </label>
                  <button
                    type="button"
                    onClick={handleReanalyzeText}
                    disabled={!rawText.trim()}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-lg bg-zinc-900 text-[#FFED00] disabled:opacity-40 cursor-pointer"
                  >
                    <Wand2 className="w-3.5 h-3.5" />
                    Analizar y Clasificar
                  </button>
                </div>
                <textarea
                  value={rawText}
                  onChange={(e) => setRawText(e.target.value)}
                  rows={5}
                  placeholder="También puedes pegar aquí el texto de un contrato (ej. cláusulas de jugador, auspicio, crédito, licencia, acuerdo de pago, administrador o proveedor) y hacer clic en 'Analizar y Clasificar'..."
                  className="w-full text-xs font-mono-code bg-zinc-50 border border-zinc-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#FFED00]"
                />
              </div>
            </div>

            {/* Quick Sample Templates */}
            <div className="lg:col-span-5 bg-zinc-50 rounded-xl border border-zinc-200 p-4 flex flex-col justify-between">
              <div>
                <p className="text-xs font-display font-bold uppercase tracking-wider text-zinc-900 mb-1">
                  Probar clasificador al instante
                </p>
                <p className="text-xs text-zinc-500 mb-3">
                  Carga un contrato modelo de Barcelona S.C. para comprobar cómo el motor detecta su categoría:
                </p>
                <div className="space-y-1.5">
                  {SAMPLE_UPLOAD_TEMPLATES.map((tpl, idx) => (
                    <button
                      key={tpl.fileName}
                      type="button"
                      onClick={() => handleLoadSample(idx)}
                      className="w-full text-left px-3 py-2 rounded-lg bg-white hover:bg-[#FFED00]/30 border border-zinc-200 hover:border-[#0F1013] text-xs font-medium text-zinc-800 flex items-center justify-between transition cursor-pointer"
                    >
                      <span className="flex items-center gap-2 truncate">
                        <ModuleIcon category={tpl.expectedCategory} className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{tpl.label}</span>
                      </span>
                      <span className="text-[10px] font-mono-code text-zinc-400 shrink-0 ml-2">
                        Cargar
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Classification & Metadata Form */}
          {analysis && (
            <div className="border-t border-zinc-200 pt-5 space-y-5">
              {/* Prediction Banner */}
              <div className="rounded-xl bg-[#0F1013] text-white p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <span className="w-10 h-10 rounded-xl bg-[#FFED00] text-[#0F1013] flex items-center justify-center shrink-0">
                    <ModuleIcon category={analysis.predictedCategory} className="w-5 h-5" />
                  </span>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[11px] uppercase tracking-wider font-bold text-[#FFED00]">
                        Módulo Detectado Automáticamente
                      </span>
                      <span className="text-[11px] font-mono-code bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-500/30">
                        {analysis.confidence}% confianza
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-extrabold text-white mt-0.5">
                      {MODULE_BY_ID[analysis.predictedCategory].number}.{' '}
                      {MODULE_BY_ID[analysis.predictedCategory].name}
                    </h3>
                    {analysis.scores[0]?.matchedKeywords.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {analysis.scores[0].matchedKeywords.slice(0, 6).map((kw) => (
                          <span
                            key={kw}
                            className="text-[10px] font-mono-code px-2 py-0.5 rounded-md bg-white/10 text-zinc-200"
                          >
                            #{kw}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Top 3 probability bars */}
                <div className="w-full md:w-64 space-y-1.5 shrink-0 bg-white/5 rounded-lg p-3">
                  <p className="text-[10px] uppercase tracking-wider text-zinc-400 font-semibold">
                    Distribución por tipo
                  </p>
                  {analysis.scores.slice(0, 3).map((s) => (
                    <div key={s.category} className="space-y-0.5">
                      <div className="flex justify-between text-[11px]">
                        <span className="text-zinc-200">{MODULE_BY_ID[s.category].shortName}</span>
                        <span className="font-mono-code text-[#FFED00]">{s.percentage}%</span>
                      </div>
                      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#FFED00] rounded-full"
                          style={{ width: `${s.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Risk alerts if any */}
              {analysis.extracted.riskFlags.length > 0 && (
                <div className="rounded-xl bg-red-50 border border-red-200 p-3.5 flex items-start gap-3">
                  <AlertTriangle className="w-4 h-4 text-[#D91E2A] shrink-0 mt-0.5" />
                  <div className="text-xs text-red-950 space-y-1">
                    <p className="font-bold">
                      Alertas jurídicas detectadas (Riesgo {analysis.extracted.riskLevel.toUpperCase()}):
                    </p>
                    <ul className="list-disc pl-4 space-y-0.5">
                      {analysis.extracted.riskFlags.map((flag) => (
                        <li key={flag}>{flag}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Confirm & Adjust Metadata */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1">
                    Módulo destino (puedes confirmar o ajustar)
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value as ContractCategoryId)}
                    className="w-full text-sm font-semibold bg-zinc-50 border border-zinc-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#FFED00]"
                  >
                    {CONTRACT_MODULES.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.number}. {m.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1">
                    Título del contrato
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full text-sm bg-zinc-50 border border-zinc-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#FFED00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1">
                    Contraparte detectada
                  </label>
                  <input
                    type="text"
                    value={counterparty}
                    onChange={(e) => setCounterparty(e.target.value)}
                    className="w-full text-sm bg-zinc-50 border border-zinc-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#FFED00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1">
                    Monto referencial (USD)
                  </label>
                  <input
                    type="number"
                    value={amountInput}
                    onChange={(e) => setAmountInput(e.target.value)}
                    placeholder="Ej. 150000"
                    className="w-full text-sm font-mono-code bg-zinc-50 border border-zinc-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#FFED00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1">
                    Fecha de inicio
                  </label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full text-sm font-mono-code bg-zinc-50 border border-zinc-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#FFED00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1">
                    Fecha de vencimiento
                  </label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full text-sm font-mono-code bg-zinc-50 border border-zinc-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#FFED00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1">
                    Etapa inicial en el ciclo de vida
                  </label>
                  <select
                    value={stage}
                    onChange={(e) => setStage(e.target.value as LifecycleStage)}
                    className="w-full text-sm bg-zinc-50 border border-zinc-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#FFED00]"
                  >
                    {LIFECYCLE_STAGES.map((st) => (
                      <option key={st.id} value={st.id}>
                        {st.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1">
                    Abogado responsable BSC
                  </label>
                  <input
                    type="text"
                    value={owner}
                    onChange={(e) => setOwner(e.target.value)}
                    className="w-full text-sm bg-zinc-50 border border-zinc-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#FFED00]"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-zinc-50 border-t border-zinc-200 flex items-center justify-between">
          <span className="text-xs text-zinc-500">
            El contrato se guardará organizado en el módulo seleccionado.
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-zinc-700 hover:bg-zinc-200 transition cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="button"
              disabled={!analysis}
              onClick={handleSave}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-display font-extrabold uppercase tracking-wider bg-[#FFED00] hover:bg-[#f2de00] text-[#0F1013] disabled:opacity-40 transition cursor-pointer shadow-xs"
            >
              <CheckCircle2 className="w-4 h-4" />
              Guardar en Módulo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
