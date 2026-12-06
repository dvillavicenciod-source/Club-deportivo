export type ContractCategoryId =
  | 'jugadores'
  | 'auspicios'
  | 'administradores'
  | 'creditos'
  | 'licencias'
  | 'acuerdos_pagos'
  | 'proveedores';

export type LifecycleStage =
  | 'intake'
  | 'legal_review'
  | 'approval'
  | 'signature'
  | 'active'
  | 'expiring'
  | 'archived';

export type RiskLevel = 'bajo' | 'medio' | 'alto';

export interface ChecklistItem {
  id: string;
  label: string;
  checked: boolean;
}

export interface AuditEntry {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  note?: string;
}

export interface ContractModuleMeta {
  id: ContractCategoryId;
  number: number;
  name: string;
  shortName: string;
  description: string;
  accentColor: string;
  badgeBg: string;
  badgeText: string;
  defaultChecklist: string[];
  typicalClauses: string[];
}

export interface CategoryScore {
  category: ContractCategoryId;
  score: number;
  percentage: number;
  matchedKeywords: string[];
}

export interface ExtractedMetadata {
  counterparty: string;
  amountUsd: number | null;
  startDate: string;
  endDate: string;
  riskLevel: RiskLevel;
  riskFlags: string[];
  summary: string;
  suggestedTitle: string;
}

export interface ClassificationResult {
  predictedCategory: ContractCategoryId;
  confidence: number;
  scores: CategoryScore[];
  extracted: ExtractedMetadata;
}

export interface ContractRecord {
  id: string;
  title: string;
  category: ContractCategoryId;
  stage: LifecycleStage;
  counterparty: string;
  amountUsd: number | null;
  startDate: string;
  endDate: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  rawText: string;
  summary: string;
  riskLevel: RiskLevel;
  riskFlags: string[];
  classificationConfidence: number;
  matchedKeywords: string[];
  checklist: ChecklistItem[];
  auditLog: AuditEntry[];
  owner: string;
  createdAt: string;
  updatedAt: string;
}
