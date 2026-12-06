import { useEffect, useMemo, useState } from 'react';
import { Menu, Search, Sparkles, X } from 'lucide-react';
import { MODULE_BY_ID, STAGE_BY_ID } from './data/modules';
import { INITIAL_CONTRACTS } from './data/sampleContracts';
import type { ContractCategoryId, ContractRecord, LifecycleStage } from './types/clm';
import { Sidebar, type ActiveView } from './components/Sidebar';
import { DashboardView } from './components/DashboardView';
import { ContractTable } from './components/ContractTable';
import { WorkflowsView } from './components/WorkflowsView';
import { ContractUploaderModal } from './components/ContractUploaderModal';
import { ContractDetailDrawer } from './components/ContractDetailDrawer';

const STORAGE_KEY = 'bsc_clm_contracts_v1';

function loadInitialContracts(): ContractRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed as ContractRecord[];
      }
    }
  } catch {
    // ignore storage errors
  }
  return INITIAL_CONTRACTS;
}

export function App() {
  const [contracts, setContracts] = useState<ContractRecord[]>(loadInitialContracts);
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');
  const [selectedContractId, setSelectedContractId] = useState<string | null>(null);
  const [isUploaderOpen, setIsUploaderOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(contracts));
    } catch {
      // ignore quota errors
    }
  }, [contracts]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4500);
  };

  const countsByCategory = useMemo(() => {
    return contracts.reduce((acc, c) => {
      acc[c.category] = (acc[c.category] ?? 0) + 1;
      return acc;
    }, {} as Record<ContractCategoryId, number>);
  }, [contracts]);

  const pendingWorkflowCount = useMemo(
    () =>
      contracts.filter((c) =>
        ['intake', 'legal_review', 'approval', 'signature'].includes(c.stage)
      ).length,
    [contracts]
  );

  const selectedContract = useMemo(
    () => contracts.find((c) => c.id === selectedContractId) ?? null,
    [contracts, selectedContractId]
  );

  const handleSaveContract = (newRecord: ContractRecord) => {
    setContracts((prev) => [newRecord, ...prev]);
    setActiveView(newRecord.category);
    setSelectedContractId(newRecord.id);
    const modName = MODULE_BY_ID[newRecord.category].shortName;
    showToast(`Contrato ${newRecord.id} almacenado en módulo "${modName}".`);
  };

  const handleChangeStage = (contractId: string, stage: LifecycleStage) => {
    const nowLabel = new Date().toISOString().slice(0, 16).replace('T', ' ');
    setContracts((prev) =>
      prev.map((c) => {
        if (c.id !== contractId) return c;
        return {
          ...c,
          stage,
          updatedAt: new Date().toISOString(),
          auditLog: [
            {
              id: `log-${Date.now()}`,
              timestamp: nowLabel,
              actor: 'Equipo Legal BSC',
              action: `Etapa actualizada a "${STAGE_BY_ID[stage].label}"`,
            },
            ...c.auditLog,
          ],
        };
      })
    );
    showToast(`Estado actualizado a ${STAGE_BY_ID[stage].shortLabel}.`);
  };

  const handleChangeCategory = (contractId: string, category: ContractCategoryId) => {
    const nowLabel = new Date().toISOString().slice(0, 16).replace('T', ' ');
    const mod = MODULE_BY_ID[category];
    setContracts((prev) =>
      prev.map((c) => {
        if (c.id !== contractId) return c;
        return {
          ...c,
          category,
          checklist: mod.defaultChecklist.map((label, i) => ({
            id: `${c.id}-chk-${Date.now()}-${i}`,
            label,
            checked: false,
          })),
          updatedAt: new Date().toISOString(),
          auditLog: [
            {
              id: `log-${Date.now()}`,
              timestamp: nowLabel,
              actor: 'Equipo Legal BSC',
              action: `Reclasificado manualmente al módulo "${mod.name}"`,
            },
            ...c.auditLog,
          ],
        };
      })
    );
    showToast(`Contrato movido al módulo ${mod.shortName}.`);
  };

  const handleToggleChecklist = (contractId: string, itemId: string) => {
    setContracts((prev) =>
      prev.map((c) => {
        if (c.id !== contractId) return c;
        return {
          ...c,
          checklist: c.checklist.map((item) =>
            item.id === itemId ? { ...item, checked: !item.checked } : item
          ),
        };
      })
    );
  };

  const handleAddNote = (contractId: string, note: string) => {
    const nowLabel = new Date().toISOString().slice(0, 16).replace('T', ' ');
    setContracts((prev) =>
      prev.map((c) => {
        if (c.id !== contractId) return c;
        return {
          ...c,
          auditLog: [
            {
              id: `log-${Date.now()}`,
              timestamp: nowLabel,
              actor: 'Equipo Legal BSC',
              action: 'Observación jurídica registrada',
              note,
            },
            ...c.auditLog,
          ],
        };
      })
    );
  };

  const handleDeleteContract = (contractId: string) => {
    setContracts((prev) => prev.filter((c) => c.id !== contractId));
    showToast(`Contrato ${contractId} eliminado del repositorio.`);
  };

  const handleExportBackup = () => {
    const blob = new Blob([JSON.stringify(contracts, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `BSC_CLM_Respaldo_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Respaldo JSON descargado.');
  };

  const handleResetDemo = () => {
    setContracts(INITIAL_CONTRACTS);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_CONTRACTS));
    setActiveView('dashboard');
    showToast('Repositorio restaurado con los contratos modelo de Barcelona S.C.');
  };

  const renderMainContent = () => {
    if (activeView === 'dashboard') {
      return (
        <DashboardView
          contracts={contracts}
          onSelectView={setActiveView}
          onSelectContract={(c) => setSelectedContractId(c.id)}
          onOpenUploader={() => setIsUploaderOpen(true)}
        />
      );
    }

    if (activeView === 'workflows') {
      return (
        <WorkflowsView
          contracts={contracts}
          onSelectContract={(c) => setSelectedContractId(c.id)}
          onAdvanceStage={handleChangeStage}
        />
      );
    }

    if (activeView === 'all') {
      return (
        <ContractTable
          title="Repositorio Global de Contratos"
          subtitle="Vista consolidada de todos los contratos almacenados en Barcelona Sporting Club."
          contracts={contracts}
          showCategoryColumn
          onSelectContract={(c) => setSelectedContractId(c.id)}
          onOpenUploader={() => setIsUploaderOpen(true)}
        />
      );
    }

    const mod = MODULE_BY_ID[activeView];
    const moduleContracts = contracts.filter((c) => c.category === activeView);

    return (
      <div className="space-y-4">
        <ContractTable
          title={`${mod.number}. ${mod.name}`}
          subtitle={mod.description}
          contracts={moduleContracts}
          showCategoryColumn={false}
          onSelectContract={(c) => setSelectedContractId(c.id)}
          onOpenUploader={() => setIsUploaderOpen(true)}
        />
      </div>
    );
  };

  return (
    <div className="min-h-screen flex bg-[#F5F6F8] text-[#111215]">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar
          activeView={activeView}
          onSelectView={setActiveView}
          countsByCategory={countsByCategory}
          totalCount={contracts.length}
          pendingWorkflowCount={pendingWorkflowCount}
          onOpenUploader={() => setIsUploaderOpen(true)}
          onExportBackup={handleExportBackup}
          onResetDemo={handleResetDemo}
        />
      </div>

      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="relative z-10">
            <Sidebar
              activeView={activeView}
              onSelectView={(v) => {
                setActiveView(v);
                setMobileMenuOpen(false);
              }}
              countsByCategory={countsByCategory}
              totalCount={contracts.length}
              pendingWorkflowCount={pendingWorkflowCount}
              onOpenUploader={() => {
                setMobileMenuOpen(false);
                setIsUploaderOpen(true);
              }}
              onExportBackup={handleExportBackup}
              onResetDemo={handleResetDemo}
            />
          </div>
          <div
            className="flex-1 bg-black/60"
            onClick={() => setMobileMenuOpen(false)}
          />
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white text-black flex items-center justify-center shadow-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Utility Header */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-zinc-200 px-4 md:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-800"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-xs text-zinc-500 truncate">
              <span className="font-display font-extrabold text-[#0F1013] uppercase tracking-wider">
                BSC CLM
              </span>
              <span>/</span>
              <span className="font-semibold text-zinc-800 truncate">
                {activeView === 'dashboard'
                  ? 'Panel Ejecutivo'
                  : activeView === 'all'
                  ? 'Repositorio Global'
                  : activeView === 'workflows'
                  ? 'Flujos de Aprobación'
                  : `${MODULE_BY_ID[activeView].number}. ${MODULE_BY_ID[activeView].name}`}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setActiveView('all')}
              className="hidden sm:inline-flex items-center gap-2 text-xs text-zinc-500 hover:text-zinc-900 bg-zinc-100 hover:bg-zinc-200/70 px-3 py-2 rounded-lg transition cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              Buscar en {contracts.length} contratos
            </button>
            <button
              type="button"
              onClick={() => setIsUploaderOpen(true)}
              className="inline-flex items-center gap-1.5 bg-[#FFED00] hover:bg-[#f2de00] text-[#0F1013] font-display font-extrabold text-xs uppercase tracking-wider px-3.5 py-2 rounded-lg border border-[#0F1013]/15 transition cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Clasificar Contrato
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-8 max-w-[1440px] w-full mx-auto">
          {renderMainContent()}
        </main>
      </div>

      {/* Uploader & Auto-Classifier Modal */}
      <ContractUploaderModal
        isOpen={isUploaderOpen}
        onClose={() => setIsUploaderOpen(false)}
        existingContracts={contracts}
        onSaveContract={handleSaveContract}
      />

      {/* Detail Slide-over Drawer */}
      <ContractDetailDrawer
        contract={selectedContract}
        onClose={() => setSelectedContractId(null)}
        onChangeStage={handleChangeStage}
        onChangeCategory={handleChangeCategory}
        onToggleChecklist={handleToggleChecklist}
        onAddNote={handleAddNote}
        onDeleteContract={handleDeleteContract}
      />

      {/* Toast notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#0F1013] text-white px-4 py-3 rounded-xl shadow-xl border-l-4 border-[#FFED00] text-xs font-semibold flex items-center gap-3">
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            className="text-zinc-400 hover:text-white cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
