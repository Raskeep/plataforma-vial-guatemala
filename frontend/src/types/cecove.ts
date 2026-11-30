import type { LicenseType } from './auth';
import type { ExerciseOption, ExerciseType } from './learn';

export type OfficialSessionStatus =
  | 'PENDING'
  | 'IN_PROGRESS'
  | 'COMPLETED'
  | 'EXPIRED'
  | 'CANCELLED';

export interface CecoveKpis {
  totalEvaluated: number;
  passedCount: number;
  passRatePercent: number;
  totalProctoringAlerts: number;
  activePinsCount: number;
}

export interface CecoveSessionItem {
  id: string;
  pinCode: string;
  candidateCui: string;
  candidateName: string;
  receiptNumber: string;
  licenseType: LicenseType;
  status: OfficialSessionStatus;
  tabSwitchCount: number;
  certificateFolio: string | null;
  auditHash: string | null;
  expiresAt: string;
  createdAt: string;
  examinerName: string;
  attempt: {
    scorePercent: number;
    passed: boolean;
    durationSeconds: number;
    completedAt: string | null;
  } | null;
}

export interface CecoveSessionsResponse {
  kpis: CecoveKpis;
  sessions: CecoveSessionItem[];
}

export interface ProctorAlertItem {
  timestamp: string;
  eventType: string;
  details: string;
}

export interface CecoveAuditDetail {
  id: string;
  pinCode: string;
  candidateCui: string;
  candidateName: string;
  receiptNumber: string;
  licenseType: LicenseType;
  status: OfficialSessionStatus;
  proctoringAlerts: ProctorAlertItem[];
  tabSwitchCount: number;
  certificateFolio: string | null;
  auditHash: string | null;
  expiresAt: string;
  createdAt: string;
  tenant: { name: string; code: string };
  examiner: { fullName: string; email: string };
  attempt: {
    totalQuestions: number;
    correctAnswers: number;
    scorePercent: number;
    passed: boolean;
    durationSeconds: number;
    startedAt: string;
    completedAt: string | null;
  } | null;
}

export interface OfficialExamQuestion {
  id: string;
  type: ExerciseType;
  questionText: string;
  options: ExerciseOption[];
  imageUrl?: string | null;
  articleReference: string;
}

export interface OfficialExamAccessResponse {
  sessionId: string;
  pinCode: string;
  candidateName: string;
  candidateCui: string;
  receiptNumber: string;
  licenseType: LicenseType;
  tenantName: string;
  timeLimitSeconds: number;
  totalQuestions: number;
  tabSwitchCount: number;
  questions: OfficialExamQuestion[];
}

export interface OfficialExamSubmitResponse {
  pinCode: string;
  candidateName: string;
  candidateCui: string;
  licenseType: LicenseType;
  tenantName: string;
  totalQuestions: number;
  correctAnswers: number;
  scorePercent: number;
  passed: boolean;
  durationSeconds: number;
  tabSwitchCount: number;
  certificateFolio: string | null;
  auditHash: string;
  completedAt: string;
}

export interface PublicVerifyResponse {
  status: 'VALID' | 'NOT_FOUND';
  certificateFolio?: string;
  candidateName?: string;
  maskedCui?: string;
  licenseType?: LicenseType;
  scorePercent?: number;
  issuedAt?: string;
  tenantName?: string;
  tenantCode?: string;
  auditHash?: string;
}

