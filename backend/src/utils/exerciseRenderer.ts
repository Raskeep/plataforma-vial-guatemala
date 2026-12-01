export interface ExerciseOption {
  id: string;
  text: string;
}

export interface RenderableExercise {
  id: string;
  type: string;
  questionText: string;
  options: unknown;
  correctOptionId: string;
  difficulty: number;
  imageUrl: string | null;
  questionVariants?: unknown;
  distractorPool?: unknown;
  article: {
    articleNumber: string;
    title?: string;
    source: { code: string; name?: string };
  };
}

export function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function getSourceShortLabel(code: string): string {
  if (code === 'DEC-132-96') return 'Ley 132-96';
  if (code === 'AG-273-98') return 'Reglamento 273-98';
  if (code === 'MUN-GUA') return 'EMETRA Guatemala';
  return code;
}

/**
 * Instancia dinámicamente un ejercicio eligiendo una variante de enunciado
 * y rotando 3 distractores del pool cuando está disponible.
 */
export function renderDynamicExercise(ex: RenderableExercise) {
  const rawVariants = Array.isArray(ex.questionVariants)
    ? (ex.questionVariants as unknown[]).filter(
        (v): v is string => typeof v === 'string' && v.trim().length > 0,
      )
    : [];

  const validVariants =
    ex.type === 'CLOZE'
      ? rawVariants.filter((v) => v.includes('___'))
      : rawVariants;

  const promptCandidates = [ex.questionText, ...validVariants];
  const chosenQuestion =
    promptCandidates[Math.floor(Math.random() * promptCandidates.length)] ?? ex.questionText;

  const baseOptions = Array.isArray(ex.options)
    ? (ex.options as unknown as ExerciseOption[])
    : [];

  const pool = Array.isArray(ex.distractorPool)
    ? (ex.distractorPool as unknown as ExerciseOption[]).filter(
        (d) => d && typeof d.id === 'string' && typeof d.text === 'string',
      )
    : [];

  const correctOption = baseOptions.find((o) => o.id === ex.correctOptionId);

  let finalOptions: ExerciseOption[];
  if (correctOption && pool.length >= 3) {
    const filteredPool = pool.filter(
      (d) => d.id !== correctOption.id && d.text.trim() !== correctOption.text.trim(),
    );
    if (filteredPool.length >= 3) {
      const pickedDistractors = shuffleArray(filteredPool).slice(0, 3);
      finalOptions = shuffleArray([correctOption, ...pickedDistractors]);
    } else {
      finalOptions = shuffleArray(baseOptions);
    }
  } else {
    finalOptions = shuffleArray(baseOptions);
  }

  return {
    id: ex.id,
    type: ex.type,
    questionText: chosenQuestion,
    options: finalOptions,
    difficulty: ex.difficulty,
    imageUrl: ex.imageUrl,
    articleReference: `${getSourceShortLabel(ex.article.source.code)} · Art. ${ex.article.articleNumber}`,
  };
}

/**
 * Selecciona hasta `limit` ejercicios priorizando diversidad temática (máximo 1 por articleId).
 * Solo repite articleId si no hay suficientes artículos distintos disponibles.
 */
export function selectDiverseByArticle<T extends { articleId: string }>(
  candidates: T[],
  limit: number,
  usedArticleIds: Set<string> = new Set(),
): T[] {
  const picked: T[] = [];
  const pickedIds = new Set<number>();

  for (let i = 0; i < candidates.length && picked.length < limit; i += 1) {
    const item = candidates[i];
    if (!usedArticleIds.has(item.articleId)) {
      usedArticleIds.add(item.articleId);
      picked.push(item);
      pickedIds.add(i);
    }
  }

  if (picked.length < limit) {
    for (let i = 0; i < candidates.length && picked.length < limit; i += 1) {
      if (!pickedIds.has(i)) {
        picked.push(candidates[i]);
      }
    }
  }

  return picked;
}
