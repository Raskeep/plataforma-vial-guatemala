import type { LicenseType, UserProfile } from './auth';

export type ExerciseType = 'CLOZE' | 'ARTICLE_MATCH' | 'MYTH_BUSTER' | 'SCENARIO';

export interface LearnModuleNode {
  id: string;
  orderIndex: number;
  slug: string;
  title: string;
  description: string;
  iconName: string;
  targetLicenses: string[];
  isRecommendedForLicense: boolean;
  articleCount: number;
  totalExercises: number;
  masteredCount: number;
  progressPercent: number;
  dueReviewCount: number;
}

export interface LearnTreeResponse {
  targetLicense: LicenseType;
  totalDueReviews: number;
  modules: LearnModuleNode[];
}

export interface ExerciseOption {
  id: string;
  text: string;
}

export interface SessionExercise {
  id: string;
  type: ExerciseType;
  questionText: string;
  options: ExerciseOption[];
  difficulty: number;
  imageUrl?: string | null;
  articleReference: string;
}

export interface LearnSessionResponse {
  mode: 'module' | 'reinforce' | 'review';
  module: {
    id: string;
    title: string;
    orderIndex: number;
  };
  exercises: SessionExercise[];
}

export interface CompleteSessionResponse {
  passed: boolean;
  correctCount: number;
  total: number;
  advanced: boolean;
}

export interface AnswerResponse {
  isCorrect: boolean;
  correctOptionId: string;
  explanation: string;
  articleReference: string;
  updatedProfile: UserProfile;
}

