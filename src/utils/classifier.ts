import type {
  CategoryScore,
  ClassificationResult,
  ContractCategoryId,
  ExtractedMetadata,
  RiskLevel,
} from '../types/clm';

interface WeightedKeyword {
  term: string;
  weight: number;
}

const CATEGORY_RULES: Record<ContractCategoryId, WeightedKeyword[]> = {
  jugadores: [
    { term: 'futbolista', weight: 14 },
    { term: 'jugador profesional', weight: 15 },
    { term: 'el jugador', weight: 10 },
    { term: 'derechos deportivos', weight: 14 },
    { term: 'derechos economicos', weight: 13 },
    { term: 'clausula de rescision', weight: 14 },
    { term: 'ligapro', weight: 12 },
    { term: 'liga pro', weight: 12 },
    { term: 'federacion ecuatoriana de futbol', weight: 13 },
    { term: 'fef', weight: 9 },
    { term: 'fifa', weight: 8 },
    { term: 'cesion temporal', weight: 12 },
    { term: 'prestamo deportivo', weight: 12 },
    { term: 'transferencia de jugador', weight: 14 },
    { term: 'pase internacional', weight: 13 },
    { term: 'prima de fichaje', weight: 13 },
    { term: 'bono por goles', weight: 12 },
    { term: 'derechos de imagen', weight: 7 },
    { term: 'primer equipo', weight: 10 },
    { term: 'entrenamientos', weight: 7 },
    { term: 'cuerpo tecnico', weight: 6 },
    { term: 'contrato de trabajo deportivo', weight: 16 },
    { term: 'jugador', weight: 6 },
    { term: 'partidos oficiales', weight: 8 },
    { term: 'convocatoria', weight: 7 },
  ],
  auspicios: [
    { term: 'auspicio', weight: 15 },
    { term: 'auspiciante', weight: 15 },
    { term: 'patrocinio', weight: 15 },
    { term: 'patrocinador', weight: 14 },
    { term: 'sponsor', weight: 13 },
    { term: 'camiseta oficial', weight: 13 },
    { term: 'indumentaria oficial', weight: 11 },
    { term: 'vallas publicitarias', weight: 12 },
    { term: 'pantallas led', weight: 11 },
    { term: 'estadio monumental', weight: 7 },
    { term: 'activacion de marca', weight: 12 },
    { term: 'contraprestacion publicitaria', weight: 14 },
    { term: 'espacio publicitario', weight: 12 },
    { term: 'exclusividad de categoria', weight: 13 },
    { term: 'naming rights', weight: 13 },
    { term: 'palco', weight: 6 },
    { term: 'presencia de marca', weight: 11 },
    { term: 'redes sociales del club', weight: 8 },
    { term: 'main sponsor', weight: 14 },
    { term: 'publicidad', weight: 6 },
  ],
  administradores: [
    { term: 'administrador', weight: 14 },
    { term: 'gerente general', weight: 15 },
    { term: 'director deportivo', weight: 14 },
    { term: 'director ejecutivo', weight: 14 },
    { term: 'representante legal', weight: 9 },
    { term: 'mandato', weight: 12 },
    { term: 'poder especial', weight: 12 },
    { term: 'cargo directivo', weight: 14 },
    { term: 'gestion administrativa', weight: 12 },
    { term: 'directorio', weight: 8 },
    { term: 'junta directiva', weight: 10 },
    { term: 'estatuto del club', weight: 10 },
    { term: 'remuneracion directiva', weight: 13 },
    { term: 'honorarios directivos', weight: 13 },
    { term: 'facultades de administracion', weight: 14 },
    { term: 'rendicion de cuentas', weight: 9 },
    { term: 'gerencia', weight: 8 },
    { term: 'secretario general', weight: 12 },
    { term: 'funciones directivas', weight: 13 },
  ],
  creditos: [
    { term: 'linea de credito', weight: 16 },
    { term: 'contrato de credito', weight: 16 },
    { term: 'prestamo bancario', weight: 15 },
    { term: 'mutuo', weight: 13 },
    { term: 'tasa de interes', weight: 14 },
    { term: 'interes nominal', weight: 13 },
    { term: 'interes moratorio', weight: 12 },
    { term: 'tabla de amortizacion', weight: 15 },
    { term: 'amortizacion', weight: 11 },
    { term: 'pagare', weight: 13 },
    { term: 'desembolso', weight: 9 },
    { term: 'entidad financiera', weight: 13 },
    { term: 'banco', weight: 8 },
    { term: 'fideicomiso de garantia', weight: 14 },
    { term: 'garantia hipotecaria', weight: 13 },
    { term: 'prenda comercial', weight: 12 },
    { term: 'credito', weight: 10 },
    { term: 'capital e intereses', weight: 13 },
    { term: 'vencimiento anticipado', weight: 10 },
    { term: 'acreedor financiero', weight: 13 },
  ],
  licencias: [
    { term: 'licencia de uso', weight: 15 },
    { term: 'contrato de licencia', weight: 16 },
    { term: 'licenciatario', weight: 15 },
    { term: 'licenciante', weight: 15 },
    { term: 'propiedad intelectual', weight: 14 },
    { term: 'senadi', weight: 14 },
    { term: 'marca registrada', weight: 13 },
    { term: 'regalias', weight: 13 },
    { term: 'royalties', weight: 13 },
    { term: 'merchandising', weight: 13 },
    { term: 'productos oficiales', weight: 11 },
    { term: 'licencia de software', weight: 15 },
    { term: 'saas', weight: 12 },
    { term: 'derechos de autor', weight: 12 },
    { term: 'explotacion de marca', weight: 13 },
    { term: 'licencia', weight: 9 },
    { term: 'signos distintivos', weight: 12 },
    { term: 'codigo fuente', weight: 11 },
    { term: 'suscripcion anual', weight: 9 },
  ],
  acuerdos_pagos: [
    { term: 'acuerdo de pago', weight: 16 },
    { term: 'acuerdo de pagos', weight: 16 },
    { term: 'convenio de pago', weight: 16 },
    { term: 'plan de pagos', weight: 15 },
    { term: 'reconocimiento de deuda', weight: 15 },
    { term: 'obligacion vencida', weight: 13 },
    { term: 'acta transaccional', weight: 14 },
    { term: 'refinanciamiento', weight: 13 },
    { term: 'cronograma de pagos', weight: 13 },
    { term: 'cuotas mensuales', weight: 11 },
    { term: 'saldo adeudado', weight: 14 },
    { term: 'dacion en pago', weight: 14 },
    { term: 'finiquito', weight: 12 },
    { term: 'liquidacion de haberes', weight: 13 },
    { term: 'desistimiento', weight: 10 },
    { term: 'condonacion', weight: 12 },
    { term: 'valores pendientes', weight: 11 },
    { term: 'pago diferido', weight: 13 },
    { term: 'acreencia', weight: 11 },
  ],
  proveedores: [
    { term: 'el proveedor', weight: 15 },
    { term: 'contrato de provision', weight: 15 },
    { term: 'suministro', weight: 13 },
    { term: 'prestacion de servicios', weight: 12 },
    { term: 'orden de compra', weight: 13 },
    { term: 'mantenimiento', weight: 12 },
    { term: 'nivel de servicio', weight: 13 },
    { term: 'sla', weight: 11 },
    { term: 'seguridad privada', weight: 12 },
    { term: 'catering', weight: 11 },
    { term: 'logistica', weight: 10 },
    { term: 'transporte', weight: 9 },
    { term: 'insumos', weight: 11 },
    { term: 'equipamiento', weight: 10 },
    { term: 'cesped', weight: 12 },
    { term: 'iluminacion', weight: 10 },
    { term: 'retencion en la fuente', weight: 10 },
    { term: 'factura comercial', weight: 10 },
    { term: 'proveedor', weight: 11 },
    { term: 'entrega de bienes', weight: 12 },
  ],
};

function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function extractAmountUsd(text: string): number | null {
  const patterns = [
    /(?:USD|US\$|\$)\s*([0-9]{1,3}(?:[.,][0-9]{3})*(?:[.,][0-9]{2})?|[0-9]+(?:[.,][0-9]{2})?)/gi,
    /([0-9]{1,3}(?:[.,][0-9]{3})*(?:[.,][0-9]{2})?)\s*(?:dolares|dólares|usd)/gi,
  ];

  const found: number[] = [];
  for (const regex of patterns) {
    let match: RegExpExecArray | null;
    while ((match = regex.exec(text)) !== null) {
      let raw = match[1];
      if (!raw) continue;
      // Handle Ecuadorian/US comma & dot formats cleanly
      if (raw.includes(',') && raw.includes('.')) {
        if (raw.lastIndexOf(',') > raw.lastIndexOf('.')) {
          raw = raw.replace(/\./g, '').replace(',', '.');
        } else {
          raw = raw.replace(/,/g, '');
        }
      } else if (raw.includes(',')) {
        const parts = raw.split(',');
        if (parts[parts.length - 1].length === 2) {
          raw = raw.replace(',', '.');
        } else {
          raw = raw.replace(/,/g, '');
        }
      } else if (raw.includes('.')) {
        const parts = raw.split('.');
        if (parts[parts.length - 1].length === 3) {
          raw = raw.replace(/\./g, '');
        }
      }
      const num = parseFloat(raw);
      if (!Number.isNaN(num) && num >= 50 && num <= 50000000) {
        found.push(num);
      }
    }
  }

  if (found.length === 0) return null;
  // Prefer the largest contractual principal amount
  return Math.max(...found);
}

const MONTHS_ES: Record<string, string> = {
  enero: '01',
  febrero: '02',
  marzo: '03',
  abril: '04',
  mayo: '05',
  junio: '06',
  julio: '07',
  agosto: '08',
  septiembre: '09',
  setiembre: '09',
  octubre: '10',
  noviembre: '11',
  diciembre: '12',
};

function extractDates(text: string): { startDate: string; endDate: string } {
  const dates: string[] = [];

  // ISO yyyy-mm-dd
  const isoRegex = /\b(20[2-3][0-9])-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])\b/g;
  let m: RegExpExecArray | null;
  while ((m = isoRegex.exec(text)) !== null) {
    dates.push(`${m[1]}-${m[2]}-${m[3]}`);
  }

  // DD/MM/YYYY or DD-MM-YYYY
  const dmyRegex = /\b(0?[1-9]|[12][0-9]|3[01])[\/\-](0?[1-9]|1[0-2])[\/\-](20[2-3][0-9])\b/g;
  while ((m = dmyRegex.exec(text)) !== null) {
    const dd = m[1].padStart(2, '0');
    const mm = m[2].padStart(2, '0');
    dates.push(`${m[3]}-${mm}-${dd}`);
  }

  // "15 de enero de 2026"
  const textDateRegex =
    /\b([0-9]{1,2})\s+de\s+(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|setiembre|octubre|noviembre|diciembre)\s+(?:de|del)\s+(20[2-3][0-9])\b/gi;
  while ((m = textDateRegex.exec(text)) !== null) {
    const dd = m[1].padStart(2, '0');
    const mm = MONTHS_ES[m[2].toLowerCase()] || '01';
    dates.push(`${m[3]}-${mm}-${dd}`);
  }

  const uniqueSorted = Array.from(new Set(dates)).sort();
  const today = new Date().toISOString().slice(0, 10);

  if (uniqueSorted.length >= 2) {
    return {
      startDate: uniqueSorted[0],
      endDate: uniqueSorted[uniqueSorted.length - 1],
    };
  }
  if (uniqueSorted.length === 1) {
    const d = new Date(uniqueSorted[0]);
    d.setFullYear(d.getFullYear() + 1);
    return {
      startDate: uniqueSorted[0],
      endDate: d.toISOString().slice(0, 10),
    };
  }

  const nextYear = new Date();
  nextYear.setFullYear(nextYear.getFullYear() + 1);
  return {
    startDate: today,
    endDate: nextYear.toISOString().slice(0, 10),
  };
}

function extractCounterparty(text: string, fileName: string): string {
  const patterns = [
    /(?:EL JUGADOR|EL FUTBOLISTA|EL AUSPICIADO|EL AUSPICIANTE|EL PATROCINADOR|EL PROVEEDOR|EL CONTRATISTA|EL LICENCIATARIO|EL LICENCIANTE|EL ADMINISTRADOR|EL ACREEDOR|ENTIDAD FINANCIERA|LA CONTRAPARTE|RAZ[ÓO]N SOCIAL)\s*[:\-]\s*([^\n\r,;]{3,90})/i,
    /entre\s+(?:Barcelona\s+Sporting\s+Club|BARCELONA\s+S\.?C\.?)[^.\n]{0,80}?\s+y\s+(?:por\s+otra\s+parte\s+)?([A-ZÁÉÍÓÚÑ][A-Za-zÁÉÍÓÚÑáéíóúñ0-9.\s&-]{3,80}?)(?:,|\s+con\s+RUC|\s+con\s+c[ée]dula|\s+representad)/i,
    /(?:denominado\s+en\s+adelante\s+["“]?EL\s+[A-ZÁÉÍÓÚÑ]+["”]?[^,\n]{0,30}|suscrito\s+con)\s+([A-ZÁÉÍÓÚÑ][A-Za-zÁÉÍÓÚÑáéíóúñ0-9.\s&-]{3,75})/,
  ];

  for (const regex of patterns) {
    const match = text.match(regex);
    if (match && match[1]) {
      const cleaned = match[1]
        .replace(/["“”]/g, '')
        .replace(/\.\s*$/, '')
        .replace(/\s+/g, ' ')
        .trim();
      if (cleaned.length >= 3 && !/barcelona sporting club/i.test(cleaned)) {
        return cleaned;
      }
    }
  }

  // Fallback from filename
  const cleanFile = fileName
    .replace(/\.[^.]+$/, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\b(contrato|acuerdo|convenio|bsc|barcelona|sc)\b/gi, '')
    .trim();
  return cleanFile ? cleanFile.slice(0, 60) : 'Contraparte por definir';
}

function assessRisks(normalizedText: string, endDate: string, amountUsd: number | null): {
  riskLevel: RiskLevel;
  riskFlags: string[];
} {
  const flags: string[] = [];

  if (/renovacion automatica|prorroga automatica/.test(normalizedText)) {
    flags.push('Contiene cláusula de renovación automática');
  }
  if (/multa|penalidad|clausula penal|rescision unilateral/.test(normalizedText)) {
    flags.push('Incluye penalidades o rescisión unilateral');
  }
  if (/exclusividad/.test(normalizedText)) {
    flags.push('Establece obligación de exclusividad');
  }
  if (/interes moratorio|mora/.test(normalizedText)) {
    flags.push('Prevé intereses moratorios por retraso');
  }
  if (/tas|tribunal arbitral|arbitraje/.test(normalizedText)) {
    flags.push('Cláusula arbitral / jurisdicción especial (TAS/Centro de Arbitraje)');
  }
  if (amountUsd === null) {
    flags.push('Monto económico no detectado automáticamente');
  }

  const end = new Date(endDate);
  const diffDays = (end.getTime() - Date.now()) / (1000 * 60 * 60 * 24);
  if (diffDays <= 60) {
    flags.push('Vigencia próxima a vencer (≤ 60 días)');
  }

  let riskLevel: RiskLevel = 'bajo';
  if (flags.length >= 3 || diffDays <= 30) {
    riskLevel = 'alto';
  } else if (flags.length >= 1) {
    riskLevel = 'medio';
  }

  return { riskLevel, riskFlags: flags };
}

function buildSummary(
  category: ContractCategoryId,
  counterparty: string,
  amountUsd: number | null,
  startDate: string,
  endDate: string,
  matchedKeywords: string[]
): string {
  const labels: Record<ContractCategoryId, string> = {
    jugadores: 'Contrato deportivo de jugador',
    auspicios: 'Contrato de auspicio y patrocinio comercial',
    administradores: 'Contrato de gestión administrativa / directiva',
    creditos: 'Operación de crédito o financiamiento institucional',
    licencias: 'Contrato de licencia de marca o propiedad intelectual',
    acuerdos_pagos: 'Acuerdo / convenio de pagos y regularización',
    proveedores: 'Contrato de provisión de bienes o servicios',
  };

  const moneyText = amountUsd
    ? ` por un monto referencial de USD ${amountUsd.toLocaleString('en-US', { minimumFractionDigits: 2 })}`
    : '';
  const kwText = matchedKeywords.length > 0 ? ` Indicadores clave: ${matchedKeywords.slice(0, 4).join(', ')}.` : '';

  return `${labels[category]} suscrito con ${counterparty}${moneyText}, con vigencia del ${startDate} al ${endDate}.${kwText}`;
}

export function classifyContract(rawText: string, fileName = 'documento.txt'): ClassificationResult {
  const combinedSource = `${fileName.replace(/[_.-]/g, ' ')} ${fileName.replace(/[_.-]/g, ' ')} ${rawText}`;
  const normalized = normalizeText(combinedSource);

  const scores: CategoryScore[] = (Object.keys(CATEGORY_RULES) as ContractCategoryId[]).map((category) => {
    let totalScore = 0;
    const matchedKeywords: string[] = [];

    for (const rule of CATEGORY_RULES[category]) {
      const regex = new RegExp(`\\b${escapeRegex(rule.term)}\\b`, 'gi');
      const matches = normalized.match(regex);
      if (matches && matches.length > 0) {
        // Diminishing returns for repeated occurrences
        const occurrences = Math.min(matches.length, 4);
        totalScore += rule.weight * (1 + (occurrences - 1) * 0.35);
        matchedKeywords.push(rule.term);
      }
    }

    return {
      category,
      score: Math.round(totalScore * 10) / 10,
      percentage: 0,
      matchedKeywords,
    };
  });

  scores.sort((a, b) => b.score - a.score);

  const sumScores = scores.reduce((sum, s) => sum + s.score, 0);
  const top = scores[0];
  const second = scores[1];

  // Fallback if document has very little text
  const predictedCategory: ContractCategoryId = top.score > 0 ? top.category : 'proveedores';

  for (const s of scores) {
    s.percentage = sumScores > 0 ? Math.round((s.score / sumScores) * 100) : s.category === predictedCategory ? 100 : 0;
  }

  let confidence = 45;
  if (top.score > 0) {
    const share = top.score / Math.max(sumScores, 1);
    const margin = (top.score - second.score) / Math.max(top.score, 1);
    confidence = Math.min(99, Math.max(52, Math.round(share * 65 + margin * 35)));
  }

  const counterparty = extractCounterparty(rawText, fileName);
  const amountUsd = extractAmountUsd(rawText);
  const { startDate, endDate } = extractDates(rawText);
  const { riskLevel, riskFlags } = assessRisks(normalized, endDate, amountUsd);

  const titlePrefix: Record<ContractCategoryId, string> = {
    jugadores: 'Contrato Deportivo',
    auspicios: 'Auspicio Comercial',
    administradores: 'Contrato Directivo',
    creditos: 'Operación de Crédito',
    licencias: 'Licencia de Uso',
    acuerdos_pagos: 'Acuerdo de Pago',
    proveedores: 'Servicio / Provisión',
  };

  const suggestedTitle = `${titlePrefix[predictedCategory]} — ${counterparty}`;
  const summary = buildSummary(
    predictedCategory,
    counterparty,
    amountUsd,
    startDate,
    endDate,
    top.matchedKeywords
  );

  const extracted: ExtractedMetadata = {
    counterparty,
    amountUsd,
    startDate,
    endDate,
    riskLevel,
    riskFlags,
    summary,
    suggestedTitle,
  };

  return {
    predictedCategory,
    confidence,
    scores,
    extracted,
  };
}
