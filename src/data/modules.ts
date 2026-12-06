import type { ContractCategoryId, ContractModuleMeta, LifecycleStage } from '../types/clm';

export const CONTRACT_MODULES: ContractModuleMeta[] = [
  {
    id: 'jugadores',
    number: 1,
    name: 'Contratos de Jugadores',
    shortName: 'Jugadores',
    description:
      'Contratos laborales deportivos, préstamos/cesiones, renovaciones, primas por objetivos, derechos de imagen y cláusulas FEF / FIFA / LigaPro.',
    accentColor: '#FFED00',
    badgeBg: 'bg-amber-100',
    badgeText: 'text-amber-900',
    defaultChecklist: [
      'Validar registro habilitante en FEF y LigaPro',
      'Verificar cláusula de rescisión y derechos económicos',
      'Revisar cobertura médica, seguros y exámenes físicos',
      'Confirmar cesión de derechos de imagen institucional',
    ],
    typicalClauses: ['Cláusula de rescisión', 'Derechos de imagen', 'Primas deportivas', 'Jurisdicción FIFA/TAS'],
  },
  {
    id: 'auspicios',
    number: 2,
    name: 'Contratos de Auspicios',
    shortName: 'Auspicios',
    description:
      'Patrocinios principales y secundarios, presencia en camiseta oficial, vallas LED en Estadio Monumental y activaciones de marca.',
    accentColor: '#111111',
    badgeBg: 'bg-yellow-100',
    badgeText: 'text-yellow-950',
    defaultChecklist: [
      'Confirmar exclusividad de categoría comercial',
      'Validar ubicaciones en indumentaria y Estadio Monumental',
      'Revisar cronograma de desembolsos y canjes',
      'Aprobar uso de escudo y manual de marca BSC',
    ],
    typicalClauses: ['Exclusividad de rubro', 'Activos publicitarios', 'Bonos por campeonatos', 'Uso de marca'],
  },
  {
    id: 'administradores',
    number: 3,
    name: 'Contratos de Administradores',
    shortName: 'Administradores',
    description:
      'Gerencia general, dirección deportiva, mandatos ejecutivos, poderes especiales y contratos de gestión directiva del club.',
    accentColor: '#374151',
    badgeBg: 'bg-slate-200',
    badgeText: 'text-slate-900',
    defaultChecklist: [
      'Verificar aprobación del Directorio / Asamblea',
      'Delimitar alcance de facultades y límites de firma',
      'Incluir cláusula de confidencialidad y no competencia',
      'Revisar régimen laboral o de mandato civil',
    ],
    typicalClauses: ['Alcance de mandato', 'Confidencialidad', 'Límites de contratación', 'Rendición de cuentas'],
  },
  {
    id: 'creditos',
    number: 4,
    name: 'Contratos de Créditos',
    shortName: 'Créditos',
    description:
      'Líneas de crédito bancario, préstamos institucionales, pagarés, fideicomisos de garantía y tablas de amortización.',
    accentColor: '#D91E2A',
    badgeBg: 'bg-red-100',
    badgeText: 'text-red-900',
    defaultChecklist: [
      'Validar tasa de interés efectiva y comisiones',
      'Revisar garantías reales, flujos cedidos o fideicomisos',
      'Confirmar autorización financiera y estatutaria',
      'Verificar cláusulas de aceleración y prepago',
    ],
    typicalClauses: ['Tasa de interés', 'Tabla de amortización', 'Garantías / Fideicomiso', 'Vencimiento anticipado'],
  },
  {
    id: 'licencias',
    number: 5,
    name: 'Contratos de Licencias',
    shortName: 'Licencias',
    description:
      'Licenciamiento de marca BSC y merchandising oficial, licencias de software SaaS, propiedad intelectual (SENADI) y derechos digitales.',
    accentColor: '#2563EB',
    badgeBg: 'bg-blue-100',
    badgeText: 'text-blue-900',
    defaultChecklist: [
      'Verificar registro marcario vigente en SENADI',
      'Establecer regalías mínimas garantizadas y auditoría',
      'Definir territorio, canales y control de calidad',
      'Revisar cláusula de propiedad de desarrollos o datos',
    ],
    typicalClauses: ['Regalías / Royalties', 'Territorio autorizado', 'Propiedad intelectual', 'Control de calidad'],
  },
  {
    id: 'acuerdos_pagos',
    number: 6,
    name: 'Acuerdos de Pagos',
    shortName: 'Acuerdos de Pagos',
    description:
      'Convenios de pago, refinanciamiento de pasivos, actas transaccionales, planes de cuotas y finiquitos con pagos diferidos.',
    accentColor: '#059669',
    badgeBg: 'bg-emerald-100',
    badgeText: 'text-emerald-900',
    defaultChecklist: [
      'Conciliar saldo total adeudado con Contabilidad',
      'Verificar fechas de cuotas y períodos de gracia',
      'Incluir cláusula de desistimiento de acciones / reclamos',
      'Confirmar firma de acta transaccional o finiquito',
    ],
    typicalClauses: ['Reconocimiento de deuda', 'Cronograma de cuotas', 'Condonación parcial', 'Renuncia a reclamos'],
  },
  {
    id: 'proveedores',
    number: 7,
    name: 'Contratos de Proveedores',
    shortName: 'Proveedores',
    description:
      'Suministro de bienes, mantenimiento del Estadio Monumental, seguridad, logística, servicios médicos y tecnología.',
    accentColor: '#7C3AED',
    badgeBg: 'bg-violet-100',
    badgeText: 'text-violet-900',
    defaultChecklist: [
      'Verificar RUC activo y cumplimiento tributario (SRI)',
      'Definir niveles de servicio (SLA) y penalidades',
      'Confirmar pólizas de responsabilidad civil o fiel cumplimiento',
      'Validar forma de pago contra entrega o factura',
    ],
    typicalClauses: ['Alcance de servicios', 'Niveles SLA', 'Retenciones tributarias', 'Multas por incumplimiento'],
  },
];

export const MODULE_BY_ID: Record<ContractCategoryId, ContractModuleMeta> = CONTRACT_MODULES.reduce(
  (acc, mod) => {
    acc[mod.id] = mod;
    return acc;
  },
  {} as Record<ContractCategoryId, ContractModuleMeta>
);

export interface LifecycleStageMeta {
  id: LifecycleStage;
  label: string;
  shortLabel: string;
  description: string;
  pillClass: string;
  dotClass: string;
}

export const LIFECYCLE_STAGES: LifecycleStageMeta[] = [
  {
    id: 'intake',
    label: 'Ingreso / Borrador',
    shortLabel: 'Ingreso',
    description: 'Documento cargado y clasificado en repositorio',
    pillClass: 'bg-zinc-100 text-zinc-800 border-zinc-300',
    dotClass: 'bg-zinc-500',
  },
  {
    id: 'legal_review',
    label: 'Revisión Legal',
    shortLabel: 'Rev. Legal',
    description: 'Análisis de cláusulas, riesgos y checklist jurídico BSC',
    pillClass: 'bg-amber-100 text-amber-900 border-amber-300',
    dotClass: 'bg-amber-500',
  },
  {
    id: 'approval',
    label: 'Aprobación Financiera / Directorio',
    shortLabel: 'Aprobación',
    description: 'Visto bueno presupuestario y autorización directiva',
    pillClass: 'bg-blue-100 text-blue-900 border-blue-300',
    dotClass: 'bg-blue-600',
  },
  {
    id: 'signature',
    label: 'En Firma',
    shortLabel: 'En Firma',
    description: 'Listo para suscripción de representantes legales y contraparte',
    pillClass: 'bg-purple-100 text-purple-900 border-purple-300',
    dotClass: 'bg-purple-600',
  },
  {
    id: 'active',
    label: 'Vigente',
    shortLabel: 'Vigente',
    description: 'Contrato ejecutado y activo en cumplimiento',
    pillClass: 'bg-emerald-100 text-emerald-900 border-emerald-300',
    dotClass: 'bg-emerald-600',
  },
  {
    id: 'expiring',
    label: 'Por Vencer / Renovación',
    shortLabel: 'Por Vencer',
    description: 'Requiere decisión de renovación o terminación',
    pillClass: 'bg-red-100 text-red-900 border-red-300',
    dotClass: 'bg-red-600',
  },
  {
    id: 'archived',
    label: 'Finalizado / Archivado',
    shortLabel: 'Archivado',
    description: 'Histórico cerrado y resguardado',
    pillClass: 'bg-neutral-200 text-neutral-700 border-neutral-300',
    dotClass: 'bg-neutral-500',
  },
];

export const STAGE_BY_ID: Record<LifecycleStage, LifecycleStageMeta> = LIFECYCLE_STAGES.reduce(
  (acc, s) => {
    acc[s.id] = s;
    return acc;
  },
  {} as Record<LifecycleStage, LifecycleStageMeta>
);
