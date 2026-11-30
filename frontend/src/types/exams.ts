import type { LicenseType, UserProfile } from './auth';
import type { ExerciseOption, ExerciseType } from './learn';

export type ExamMode = 'PRACTICE' | 'TIMED_SIMULATION';

export interface ExamCategoryOverview {
  licenseType: LicenseType;
  availableQuestions: number;
  attemptsCount: number;
  bestScorePercent: number | null;
  hasPassed: boolean;
}

export interface ExamsOverviewResponse {
  targetLicense: LicenseType;
  categories: ExamCategoryOverview[];
}

export interface ExamQuestion {
  id: string;
  type: ExerciseType;
  questionText: string;
  options: ExerciseOption[];
  imageUrl?: string | null;
  articleReference: string;
  correctOptionId?: string;
  explanation?: string;
}

export interface StartExamResponse {
  attemptId: string;
  licenseType: LicenseType;
  mode: ExamMode;
  timeLimitSeconds: number | null;
  totalQuestions: number;
  questions: ExamQuestion[];
}

export interface ExamModuleBreakdown {
  moduleId: string;
  orderIndex: number;
  title: string;
  totalQuestions: number;
  correctAnswers: number;
  accuracyPercent: number;
}

export interface ExamDetailItem {
  exerciseId: string;
  questionText: string;
  selectedOptionId: string | null;
  selectedOptionText: string | null;
  correctOptionId: string;
  correctOptionText: string;
  isCorrect: boolean;
  explanation: string;
  articleReference: string;
  moduleTitle: string;
}

export interface SubmitExamResponse {
  attemptId: string;
  licenseType: LicenseType;
  mode: ExamMode;
  totalQuestions: number;
  correctAnswers: number;
  scorePercent: number;
  passed: boolean;
  durationSeconds: number;
  xpEarned: number;
  updatedProfile: UserProfile;
  moduleBreakdown: ExamModuleBreakdown[];
  details: ExamDetailItem[];
}

export interface ExamHistoryItem {
  id: string;
  licenseType: LicenseType;
  mode: ExamMode | 'OFFICIAL_CECOVE';
  totalQuestions: number;
  correctAnswers: number;
  scorePercent: number;
  passed: boolean;
  durationSeconds: number;
  completedAt: string;
}

export interface ExamsHistoryResponse {
  attempts: ExamHistoryItem[];
}

