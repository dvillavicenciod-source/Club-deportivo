import type { ContractCategoryId, ContractRecord } from '../types/clm';

export const INITIAL_CONTRACTS: ContractRecord[] = [
  {
    id: 'BSC-JUG-2026-001',
    title: 'Contrato Deportivo Primer Equipo — Joao Rojas (Renovación)',
    category: 'jugadores',
    stage: 'active',
    counterparty: 'Joao Joshimar Rojas López',
    amountUsd: 480000,
    startDate: '2026-01-10',
    endDate: '2027-12-31',
    fileName: 'Contrato_Deportivo_Joao_Rojas_2026.pdf',
    fileType: 'application/pdf',
    fileSize: 412800,
    rawText:
      'CONTRATO DE TRABAJO DEPORTIVO DE FUTBOLISTA PROFESIONAL. Entre Barcelona Sporting Club y EL JUGADOR: Joao Joshimar Rojas López. El futbolista prestará sus servicios profesionales en el Primer Equipo disputando LigaPro y torneos CONMEBOL. Remuneración anual USD 480,000.00 más prima por goles y clasificación. Cláusula de rescisión unilateral fijada en USD 3,500,000.00 ante FEF y FIFA. Incluye cesión de derechos de imagen institucional.',
    summary:
      'Contrato deportivo de futbolista profesional para el Primer Equipo con vigencia hasta diciembre 2027, cláusula de rescisión y cesión de derechos de imagen.',
    riskLevel: 'bajo',
    riskFlags: ['Cláusula arbitral / jurisdicción especial (TAS/Centro de Arbitraje)'],
    classificationConfidence: 98,
    matchedKeywords: ['futbolista', 'primer equipo', 'ligapro', 'clausula de rescision', 'fef', 'fifa', 'derechos de imagen'],
    checklist: [
      { id: 'c1', label: 'Validar registro habilitante en FEF y LigaPro', checked: true },
      { id: 'c2', label: 'Verificar cláusula de rescisión y derechos económicos', checked: true },
      { id: 'c3', label: 'Revisar cobertura médica, seguros y exámenes físicos', checked: true },
      { id: 'c4', label: 'Confirmar cesión de derechos de imagen institucional', checked: true },
    ],
    auditLog: [
      {
        id: 'a1',
        timestamp: '2026-01-08 10:15',
        actor: 'Abg. Sofía Cevallos (Legal BSC)',
        action: 'Clasificado automáticamente en módulo Jugadores (98%)',
      },
      {
        id: 'a2',
        timestamp: '2026-01-10 16:40',
        actor: 'Presidencia & Secretaría General',
        action: 'Contrato firmado e inscrito en LigaPro / FEF',
      },
    ],
    owner: 'Abg. Sofía Cevallos',
    createdAt: '2026-01-08T10:15:00.000Z',
    updatedAt: '2026-01-10T16:40:00.000Z',
  },
  {
    id: 'BSC-JUG-2026-002',
    title: 'Préstamo Temporal con Opción de Compra — Delantero Sub-23',
    category: 'jugadores',
    stage: 'legal_review',
    counterparty: 'Mateo Andrés Vintimilla Paredes',
    amountUsd: 165000,
    startDate: '2026-07-01',
    endDate: '2027-01-15',
    fileName: 'Cesion_Temporal_Mateo_Vintimilla.docx',
    fileType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    fileSize: 189400,
    rawText:
      'CONVENIO DE CESIÓN TEMPORAL DE DERECHOS DEPORTIVOS. EL JUGADOR: Mateo Andrés Vintimilla Paredes. Préstamo deportivo por seis meses con opción de compra del 60% de derechos económicos ante FEF y LigaPro. Salario mensual deportivo más bono por partidos oficiales jugados.',
    summary:
      'Cesión temporal de futbolista profesional por 6 meses con opción de compra de derechos económicos.',
    riskLevel: 'alto',
    riskFlags: ['Vigencia próxima a vencer (≤ 60 días)', 'Incluye penalidades o rescisión unilateral'],
    classificationConfidence: 96,
    matchedKeywords: ['cesion temporal', 'derechos deportivos', 'derechos economicos', 'prestamo deportivo', 'ligapro'],
    checklist: [
      { id: 'c1', label: 'Validar registro habilitante en FEF y LigaPro', checked: true },
      { id: 'c2', label: 'Verificar cláusula de rescisión y derechos económicos', checked: true },
      { id: 'c3', label: 'Revisar cobertura médica, seguros y exámenes físicos', checked: false },
      { id: 'c4', label: 'Confirmar cesión de derechos de imagen institucional', checked: false },
    ],
    auditLog: [
      {
        id: 'a1',
        timestamp: '2026-11-20 09:20',
        actor: 'Abg. Carlos Mendoza (Legal Deportivo)',
        action: 'Ingreso a revisión legal para ejecución de opción de compra',
      },
    ],
    owner: 'Abg. Carlos Mendoza',
    createdAt: '2026-11-20T09:20:00.000Z',
    updatedAt: '2026-11-20T09:20:00.000Z',
  },
  {
    id: 'BSC-AUS-2026-001',
    title: 'Auspicio Principal Camiseta Oficial — Pilsener / Cervecería Nacional',
    category: 'auspicios',
    stage: 'active',
    counterparty: 'Cervecería Nacional CN S.A.',
    amountUsd: 1450000,
    startDate: '2026-01-01',
    endDate: '2028-12-31',
    fileName: 'Auspicio_Main_Sponsor_Pilsener_BSC.pdf',
    fileType: 'application/pdf',
    fileSize: 824100,
    rawText:
      'CONTRATO DE AUSPICIO Y PATROCINIO COMERCIAL. Entre Barcelona Sporting Club y EL AUSPICIANTE: Cervecería Nacional CN S.A. Contraprestación publicitaria por presencia de marca en pecho de camiseta oficial, pantallas LED y vallas publicitarias del Estadio Monumental Banco Pichincha. Exclusividad de categoría bebidas cerveceras.',
    summary:
      'Main Sponsor en camiseta oficial y activos digitales/estadio con exclusividad de categoría hasta 2028.',
    riskLevel: 'medio',
    riskFlags: ['Establece obligación de exclusividad'],
    classificationConfidence: 99,
    matchedKeywords: ['auspicio', 'patrocinio', 'auspiciante', 'camiseta oficial', 'vallas publicitarias', 'pantallas led', 'exclusividad de categoria'],
    checklist: [
      { id: 'c1', label: 'Confirmar exclusividad de categoría comercial', checked: true },
      { id: 'c2', label: 'Validar ubicaciones en indumentaria y Estadio Monumental', checked: true },
      { id: 'c3', label: 'Revisar cronograma de desembolsos y canjes', checked: true },
      { id: 'c4', label: 'Aprobar uso de escudo y manual de marca BSC', checked: true },
    ],
    auditLog: [
      {
        id: 'a1',
        timestamp: '2026-01-02 11:00',
        actor: 'Dirección Comercial & Legal',
        action: 'Aprobado y vigente para temporadas 2026-2028',
      },
    ],
    owner: 'Abg. Sofía Cevallos',
    createdAt: '2026-01-02T11:00:00.000Z',
    updatedAt: '2026-01-02T11:00:00.000Z',
  },
  {
    id: 'BSC-ADM-2026-001',
    title: 'Contrato de Gestión Ejecutiva — Gerencia General BSC',
    category: 'administradores',
    stage: 'active',
    counterparty: 'Ec. Gabriel Alejandro Noboa Icaza',
    amountUsd: 132000,
    startDate: '2026-02-01',
    endDate: '2027-12-31',
    fileName: 'Mandato_Gerencia_General_BSC_2026.pdf',
    fileType: 'application/pdf',
    fileSize: 274000,
    rawText:
      'CONTRATO DE ADMINISTRADOR Y MANDATO EJECUTIVO. EL ADMINISTRADOR: Ec. Gabriel Alejandro Noboa Icaza asumirá el cargo directivo de Gerente General conforme al Estatuto del Club y resolución de Junta Directiva. Facultades de administración operativa, representación legal conjunta y rendición de cuentas mensual.',
    summary:
      'Mandato directivo de Gerencia General aprobado por el Directorio con límites de firma y confidencialidad.',
    riskLevel: 'bajo',
    riskFlags: [],
    classificationConfidence: 97,
    matchedKeywords: ['administrador', 'gerente general', 'mandato', 'cargo directivo', 'junta directiva', 'estatuto del club'],
    checklist: [
      { id: 'c1', label: 'Verificar aprobación del Directorio / Asamblea', checked: true },
      { id: 'c2', label: 'Delimitar alcance de facultades y límites de firma', checked: true },
      { id: 'c3', label: 'Incluir cláusula de confidencialidad y no competencia', checked: true },
      { id: 'c4', label: 'Revisar régimen laboral o de mandato civil', checked: true },
    ],
    auditLog: [
      {
        id: 'a1',
        timestamp: '2026-02-01 15:30',
        actor: 'Secretaría General BSC',
        action: 'Acta de Directorio adjunta y contrato vigente',
      },
    ],
    owner: 'Abg. Roberto Alcívar',
    createdAt: '2026-02-01T15:30:00.000Z',
    updatedAt: '2026-02-01T15:30:00.000Z',
  },
  {
    id: 'BSC-CRE-2026-001',
    title: 'Línea de Crédito Capital de Trabajo — Banco Pichincha',
    category: 'creditos',
    stage: 'approval',
    counterparty: 'Banco Pichincha C.A.',
    amountUsd: 1200000,
    startDate: '2026-06-15',
    endDate: '2028-06-15',
    fileName: 'Linea_Credito_Banco_Pichincha_BSC.pdf',
    fileType: 'application/pdf',
    fileSize: 540200,
    rawText:
      'CONTRATO DE LÍNEA DE CRÉDITO Y FIDEICOMISO DE GARANTÍA. Entidad financiera: Banco Pichincha C.A. Monto de desembolso USD 1,200,000.00 con tasa de interés nominal del 9.25% anual según tabla de amortización a 24 meses. Respaldado mediante pagaré a la orden y cesión de flujos de taquilla.',
    summary:
      'Línea de crédito institucional a 24 meses al 9.25% anual con tabla de amortización y fideicomiso de flujos.',
    riskLevel: 'medio',
    riskFlags: ['Prevé intereses moratorios por retraso', 'Incluye penalidades o rescisión unilateral'],
    classificationConfidence: 98,
    matchedKeywords: ['linea de credito', 'entidad financiera', 'tasa de interes', 'tabla de amortizacion', 'pagare', 'fideicomiso de garantia'],
    checklist: [
      { id: 'c1', label: 'Validar tasa de interés efectiva y comisiones', checked: true },
      { id: 'c2', label: 'Revisar garantías reales, flujos cedidos o fideicomisos', checked: true },
      { id: 'c3', label: 'Confirmar autorización financiera y estatutaria', checked: false },
      { id: 'c4', label: 'Verificar cláusulas de aceleración y prepago', checked: true },
    ],
    auditLog: [
      {
        id: 'a1',
        timestamp: '2026-11-28 14:10',
        actor: 'Comisión Financiera BSC',
        action: 'Pendiente autorización final de Directorio para firma',
      },
    ],
    owner: 'Abg. Sofía Cevallos',
    createdAt: '2026-11-28T14:10:00.000Z',
    updatedAt: '2026-11-28T14:10:00.000Z',
  },
  {
    id: 'BSC-LIC-2026-001',
    title: 'Licencia de Marca y Merchandising Oficial — Marathon Sports',
    category: 'licencias',
    stage: 'active',
    counterparty: 'Marathon Sports Ecuador S.A.',
    amountUsd: 620000,
    startDate: '2026-01-01',
    endDate: '2027-01-30',
    fileName: 'Licencia_Marca_Merchandising_Marathon.pdf',
    fileType: 'application/pdf',
    fileSize: 388900,
    rawText:
      'CONTRATO DE LICENCIA DE USO DE MARCA REGISTRADA Y MERCHANDISING. EL LICENCIANTE: Barcelona Sporting Club. EL LICENCIATARIO: Marathon Sports Ecuador S.A. Explotación de marca y signos distintivos inscritos ante SENADI para fabricación y venta de productos oficiales con regalías del 14% sobre ventas netas.',
    summary:
      'Licencia de propiedad intelectual y merchandising oficial con regalías del 14% y control de marca ante SENADI.',
    riskLevel: 'alto',
    riskFlags: ['Vigencia próxima a vencer (≤ 60 días)', 'Establece obligación de exclusividad'],
    classificationConfidence: 97,
    matchedKeywords: ['licencia de uso', 'marca registrada', 'merchandising', 'licenciante', 'licenciatario', 'senadi', 'regalias'],
    checklist: [
      { id: 'c1', label: 'Verificar registro marcario vigente en SENADI', checked: true },
      { id: 'c2', label: 'Establecer regalías mínimas garantizadas y auditoría', checked: true },
      { id: 'c3', label: 'Definir territorio, canales y control de calidad', checked: true },
      { id: 'c4', label: 'Revisar cláusula de propiedad de desarrollos o datos', checked: true },
    ],
    auditLog: [
      {
        id: 'a1',
        timestamp: '2026-12-01 09:00',
        actor: 'Alerta Automática CLM',
        action: 'Marcado en seguimiento de renovación (vence en menos de 60 días)',
      },
    ],
    owner: 'Abg. Roberto Alcívar',
    createdAt: '2026-01-05T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z',
  },
  {
    id: 'BSC-PAG-2026-001',
    title: 'Convenio de Pago y Acta Transaccional — Ex Asesoría Deportiva',
    category: 'acuerdos_pagos',
    stage: 'signature',
    counterparty: 'Grupo Deportivo Guayas S.A.',
    amountUsd: 94500,
    startDate: '2026-12-01',
    endDate: '2027-09-30',
    fileName: 'Acta_Transaccional_Acuerdo_Pago_Guayas.docx',
    fileType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    fileSize: 152300,
    rawText:
      'ACTA TRANSACCIONAL Y CONVENIO DE PAGO. Reconocimiento de deuda y plan de pagos por saldo adeudado de USD 94,500.00 en 10 cuotas mensuales iguales. La acreedora declara desistimiento expreso de reclamos administrativos ante FEF y otorga finiquito condicionado al cumplimiento del cronograma de pagos.',
    summary:
      'Convenio de pago en 10 cuotas mensuales con desistimiento de acciones y acta transaccional lista para firma.',
    riskLevel: 'medio',
    riskFlags: ['Prevé intereses moratorios por retraso'],
    classificationConfidence: 99,
    matchedKeywords: ['acta transaccional', 'convenio de pago', 'reconocimiento de deuda', 'plan de pagos', 'saldo adeudado', 'cuotas mensuales', 'finiquito'],
    checklist: [
      { id: 'c1', label: 'Conciliar saldo total adeudado con Contabilidad', checked: true },
      { id: 'c2', label: 'Verificar fechas de cuotas y períodos de gracia', checked: true },
      { id: 'c3', label: 'Incluir cláusula de desistimiento de acciones / reclamos', checked: true },
      { id: 'c4', label: 'Confirmar firma de acta transaccional o finiquito', checked: false },
    ],
    auditLog: [
      {
        id: 'a1',
        timestamp: '2026-12-03 17:20',
        actor: 'Abg. Sofía Cevallos',
        action: 'Enviado a firma de representante legal y contraparte',
      },
    ],
    owner: 'Abg. Sofía Cevallos',
    createdAt: '2026-12-02T11:30:00.000Z',
    updatedAt: '2026-12-03T17:20:00.000Z',
  },
  {
    id: 'BSC-PRV-2026-001',
    title: 'Mantenimiento Integral Césped e Iluminación — Estadio Monumental',
    category: 'proveedores',
    stage: 'active',
    counterparty: 'AgroTurf & Ingeniería Deportiva Ecuador Cía. Ltda.',
    amountUsd: 118000,
    startDate: '2026-03-01',
    endDate: '2027-02-28',
    fileName: 'Contrato_Proveedor_Mantenimiento_Estadio.pdf',
    fileType: 'application/pdf',
    fileSize: 305100,
    rawText:
      'CONTRATO DE PRESTACIÓN DE SERVICIOS Y PROVISIÓN DE INSUMOS. EL PROVEEDOR: AgroTurf & Ingeniería Deportiva Ecuador Cía. Ltda. Mantenimiento especializado del césped híbrido e iluminación LED del Estadio Monumental Banco Pichincha, sujeto a niveles de servicio (SLA), facturación mensual y retención en la fuente.',
    summary:
      'Servicio técnico especializado para césped e iluminación del Estadio Monumental con acuerdos SLA y retenciones.',
    riskLevel: 'bajo',
    riskFlags: [],
    classificationConfidence: 97,
    matchedKeywords: ['el proveedor', 'prestacion de servicios', 'mantenimiento', 'cesped', 'iluminacion', 'sla', 'retencion en la fuente'],
    checklist: [
      { id: 'c1', label: 'Verificar RUC activo y cumplimiento tributario (SRI)', checked: true },
      { id: 'c2', label: 'Definir niveles de servicio (SLA) y penalidades', checked: true },
      { id: 'c3', label: 'Confirmar pólizas de responsabilidad civil o fiel cumplimiento', checked: true },
      { id: 'c4', label: 'Validar forma de pago contra entrega o factura', checked: true },
    ],
    auditLog: [
      {
        id: 'a1',
        timestamp: '2026-03-01 08:45',
        actor: 'Operaciones Estadio Monumental',
        action: 'Servicio activo en ejecución mensual',
      },
    ],
    owner: 'Abg. Carlos Mendoza',
    createdAt: '2026-02-25T08:45:00.000Z',
    updatedAt: '2026-03-01T08:45:00.000Z',
  },
];

export const SAMPLE_UPLOAD_TEMPLATES: Array<{
  label: string;
  expectedCategory: ContractCategoryId;
  fileName: string;
  text: string;
}> = [
  {
    label: 'Ejemplo: Fichaje de Jugador',
    expectedCategory: 'jugadores',
    fileName: 'Contrato_Futbolista_Segundo_Castillo_Jr.txt',
    text: `CONTRATO DE TRABAJO DEPORTIVO DE FUTBOLISTA PROFESIONAL

En Guayaquil, a los 10 de enero de 2026, comparecen por una parte Barcelona Sporting Club y por otra parte EL JUGADOR: Matías Alejandro Suárez Cevallos.
PRIMERA.- OBJETO: El futbolista profesional se obliga a prestar sus servicios deportivos exclusivos para el Primer Equipo en los torneos oficiales de LigaPro, Copa Ecuador y CONMEBOL, bajo las normas de la Federación Ecuatoriana de Fútbol (FEF) y FIFA.
SEGUNDA.- REMUNERACIÓN: Se fija un salario mensual deportivo equivalente a USD 240,000.00 anuales, más prima de fichaje y bono por goles anotados.
TERCERA.- DERECHOS DE IMAGEN Y RESCISIÓN: El jugador cede sus derechos de imagen institucional al club. Se establece una cláusula de rescisión anticipada de USD 2,000,000.00.
CUARTA.- VIGENCIA: Del 10 de enero de 2026 al 31 de diciembre de 2027.`,
  },
  {
    label: 'Ejemplo: Auspicio de Marca',
    expectedCategory: 'auspicios',
    fileName: 'Convenio_Auspicio_Banco_Guayaquil_2026.txt',
    text: `CONTRATO DE AUSPICIO Y PATROCINIO PUBLICITARIO

Entre Barcelona Sporting Club y EL AUSPICIANTE: Corporación Comercial del Pacífico S.A.
PRIMERA.- OBJETO: El patrocinador adquiere el derecho de presencia de marca como Sponsor Oficial en la manga izquierda de la camiseta oficial del primer equipo, vallas publicitarias y pantallas LED del Estadio Monumental Banco Pichincha.
SEGUNDA.- CONTRAPRESTACIÓN PUBLICITARIA: El auspiciante pagará al club la suma de USD 520,000.00 anuales por concepto de activación de marca y espacios publicitarios, manteniendo exclusividad de categoría financiera.
TERCERA.- PLAZO: Vigente desde el 01/02/2026 hasta el 31/01/2028.`,
  },
  {
    label: 'Ejemplo: Acuerdo de Pago',
    expectedCategory: 'acuerdos_pagos',
    fileName: 'Acuerdo_Pago_Finiquito_Deuda_2026.txt',
    text: `ACTA TRANSACCIONAL Y ACUERDO DE PAGO DE OBLIGACIÓN VENCIDA

Comparecen Barcelona Sporting Club y LA CONTRAPARTE: Representaciones Deportivas del Litoral Ltda.
PRIMERA.- RECONOCIMIENTO DE DEUDA: Las partes concilian un saldo adeudado de USD 78,400.00 correspondiente a obligaciones vencidas.
SEGUNDA.- PLAN DE PAGOS: El club cancelará el valor mediante un cronograma de pagos de 8 cuotas mensuales iguales, sin recargos adicionales salvo interés moratorio por retraso injustificado.
TERCERA.- DESISTIMIENTO Y FINIQUITO: Con la suscripción de este convenio de pago, la acreedora otorga amplio finiquito y desiste de todo reclamo administrativo. Vigencia del 15/12/2026 al 15/08/2027.`,
  },
  {
    label: 'Ejemplo: Crédito Bancario',
    expectedCategory: 'creditos',
    fileName: 'Pagare_Linea_Credito_Produbanco.txt',
    text: `CONTRATO DE LÍNEA DE CRÉDITO COMERCIAL Y TABLA DE AMORTIZACIÓN

Entidad Financiera: Banco de la Producción S.A. Produbanco.
Monto del desembolso: USD 850,000.00 respaldado mediante pagaré y fideicomiso de garantía.
Tasa de interés nominal del 8.90% anual pagadera conforme a tabla de amortización de 36 meses.
En caso de vencimiento anticipado o mora bancaria, se aplicará el interés moratorio legal vigente. Vigencia del 01/03/2026 al 01/03/2029.`,
  },
  {
    label: 'Ejemplo: Licencia de Software / Marca',
    expectedCategory: 'licencias',
    fileName: 'Contrato_Licencia_SaaS_Analytics_BSC.txt',
    text: `CONTRATO DE LICENCIA DE USO DE SOFTWARE Y PROPIEDAD INTELECTUAL

EL LICENCIANTE: SportTech Analytics Inc.
EL LICENCIATARIO: Barcelona Sporting Club.
Se otorga una licencia de uso no exclusiva de la plataforma SaaS de análisis táctico y gestión de signos distintivos. Las partes reconocen los derechos de autor y registro ante SENADI. Valor de suscripción anual y regalías tecnológicas de USD 42,000.00. Vigencia del 01/04/2026 al 31/03/2027.`,
  },
  {
    label: 'Ejemplo: Administrador / Directivo',
    expectedCategory: 'administradores',
    fileName: 'Contrato_Director_Deportivo_BSC.txt',
    text: `CONTRATO DE GESTIÓN ADMINISTRATIVA Y MANDATO DIRECTIVO

EL ADMINISTRADOR: Ing. Luis Fernando Gómez Estrada, designado como Director Deportivo conforme al Estatuto del Club y resolución de Junta Directiva.
Tendrá facultades de administración deportiva, coordinación con gerencia general y rendición de cuentas trimestral al Directorio. Honorarios directivos anuales de USD 108,000.00. Vigencia del 15/01/2026 al 31/12/2027.`,
  },
  {
    label: 'Ejemplo: Proveedor de Servicios',
    expectedCategory: 'proveedores',
    fileName: 'Contrato_Proveedor_Seguridad_Monumental.txt',
    text: `CONTRATO DE PRESTACIÓN DE SERVICIOS DE SEGURIDAD PRIVADA

EL PROVEEDOR: Centinela Segura del Ecuador S.A., con RUC activo.
Objeto: Provisión de personal y equipamiento de control de accesos y seguridad privada para los partidos en el Estadio Monumental, sujeto a niveles de servicio (SLA) y orden de compra mensual.
Monto anual estimado USD 195,000.00, sujeto a retención en la fuente contra factura comercial. Vigencia del 01/02/2026 al 31/01/2027.`,
  },
];
