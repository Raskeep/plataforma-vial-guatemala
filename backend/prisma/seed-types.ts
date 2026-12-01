import type { ExerciseType } from '@prisma/client';

export interface SeedArticle {
  sourceCode: 'DEC-132-96' | 'AG-273-98' | 'MUN-GUA';
  articleNumber: string;
  title: string;
  fullText: string;
  plainSummary: string;
  fineAmountGtq: string | null;
  applicableLicenses: string[];
  keywords: string[];
  isExamRelevant: boolean;
  moduleSlugs: string[];
}

export interface SeedExercise {
  slug: string;
  moduleSlug: string;
  articleSourceCode: 'DEC-132-96' | 'AG-273-98' | 'MUN-GUA';
  articleNumber: string;
  type: ExerciseType;
  questionText: string;
  options: { id: string; text: string }[];
  correctOptionId: string;
  explanation: string;
  applicableLicenses: string[];
  difficulty: number;
  imageUrl?: string | null;
  questionVariants?: string[];
  distractorPool?: { id: string; text: string }[];
}
