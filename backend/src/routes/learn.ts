import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { prisma } from '../lib/prisma.js';
import { requireAuth } from '../lib/auth.js';
import {
  getSourceShortLabel,
  renderDynamicExercise,
  selectDiverseByArticle,
} from '../utils/exerciseRenderer.js';

const answerBodySchema = z.object({
  exerciseId: z.string().uuid('Identificador de ejercicio inválido.'),
  selectedOptionId: z.string().min(1, 'Debes seleccionar una opción.'),
  deferMastery: z.boolean().optional().default(false),
  isReinforce: z.boolean().optional().default(false),
});

const completeSessionSchema = z.object({
  moduleId: z.string().uuid('Identificador de módulo inválido.'),
  isReinforce: z.boolean().optional().default(false),
  results: z.array(
    z.object({
      exerciseId: z.string().uuid(),
      isCorrect: z.boolean(),
    }),
  ),
});

const moduleParamsSchema = z.object({
  moduleId: z.string().uuid('Identificador de módulo inválido.'),
});

const sessionQuerySchema = z.object({
  unit: z.coerce.number().int().min(1).optional(),
});

function partitionExercisesIntoUnits<T extends { id: string; difficulty: number }>(
  exercises: T[],
): T[][] {
  if (exercises.length === 0) return [];
  const sorted = [...exercises].sort((a, b) => {
    if (a.difficulty !== b.difficulty) return a.difficulty - b.difficulty;
    return a.id.localeCompare(b.id);
  });

  const total = sorted.length;
  const unitCount = total <= 6 ? 1 : Math.ceil(total / 6);
  const baseSize = Math.floor(total / unitCount);
  const remainder = total % unitCount;

  const chunks: T[][] = [];
  let cursor = 0;
  for (let i = 0; i < unitCount; i += 1) {
    const size = baseSize + (i < remainder ? 1 : 0);
    chunks.push(sorted.slice(cursor, cursor + size));
    cursor += size;
  }
  return chunks;
}

function toDayKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function computeNextStreak(currentStreak: number, lastActivityDate: Date | null, now: Date): number {
  if (!lastActivityDate) return 1;

  const todayKey = toDayKey(now);
  const lastKey = toDayKey(lastActivityDate);
  if (todayKey === lastKey) {
    return Math.max(1, currentStreak);
  }

  const todayMs = Date.parse(`${todayKey}T00:00:00Z`);
  const lastMs = Date.parse(`${lastKey}T00:00:00Z`);
  const diffDays = Math.round((todayMs - lastMs) / 86_400_000);

  return diffDays === 1 ? currentStreak + 1 : 1;
}

export async function learnRoutes(app: FastifyInstance): Promise<void> {
  app.get('/api/learn/tree', { preHandler: [requireAuth] }, async (request, reply) => {
    const profile = await prisma.userProfile.findUnique({
      where: { userId: request.user.sub },
    });

    const targetLicense = profile?.targetLicense ?? 'C';
    const now = new Date();

    const modules = await prisma.learningModule.findMany({
      orderBy: { orderIndex: 'asc' },
      include: {
        _count: {
          select: { moduleArticles: true },
        },
        exercises: {
          where: {
            applicableLicenses: { has: targetLicense },
          },
          include: {
            progress: {
              where: { userId: request.user.sub },
            },
          },
        },
      },
    });

    let totalDueReviews = 0;
    let foundCurrentUnit = false;

    const tree = modules.map((mod) => {
      const totalExercises = mod.exercises.length;
      let masteredCount = 0;
      let dueReviewCount = 0;

      for (const ex of mod.exercises) {
        const prog = ex.progress[0];
        if (prog) {
          if (prog.masteryLevel >= 1) masteredCount += 1;
          if (prog.attempts > 0 && (prog.masteryLevel === 0 || prog.nextReviewAt <= now)) {
            dueReviewCount += 1;
          }
        }
      }

      const chunks = partitionExercisesIntoUnits(mod.exercises);
      const units = chunks.map((chunk, idx) => {
        const unitTotal = chunk.length;
        let unitMastered = 0;
        let unitDue = 0;

        for (const ex of chunk) {
          const prog = ex.progress[0];
          if (prog) {
            if (prog.masteryLevel >= 1) unitMastered += 1;
            if (prog.attempts > 0 && (prog.masteryLevel === 0 || prog.nextReviewAt <= now)) {
              unitDue += 1;
            }
          }
        }

        const isUnitCompleted = unitTotal > 0 && unitMastered >= unitTotal;
        let status: 'completed' | 'current' | 'locked';
        if (isUnitCompleted) {
          status = 'completed';
        } else if (!foundCurrentUnit) {
          status = 'current';
          foundCurrentUnit = true;
        } else {
          status = 'locked';
        }

        const unitIndex = idx + 1;
        const isLast = idx === chunks.length - 1 && chunks.length > 1;

        return {
          unitIndex,
          title: isLast ? 'Repaso del tema' : `Paso ${unitIndex}`,
          totalExercises: unitTotal,
          masteredCount: unitMastered,
          progressPercent: unitTotal > 0 ? Math.round((unitMastered / unitTotal) * 100) : 0,
          dueReviewCount: unitDue,
          status,
        };
      });

      totalDueReviews += dueReviewCount;
      const progressPercent =
        totalExercises > 0 ? Math.round((masteredCount / totalExercises) * 100) : 0;

      return {
        id: mod.id,
        orderIndex: mod.orderIndex,
        slug: mod.slug,
        title: mod.title,
        description: mod.description,
        iconName: mod.iconName,
        targetLicenses: mod.targetLicenses,
        isRecommendedForLicense: mod.targetLicenses.includes(targetLicense),
        articleCount: mod._count.moduleArticles,
        totalExercises,
        masteredCount,
        progressPercent,
        dueReviewCount,
        units,
      };
    });

    return reply.code(200).send({
      targetLicense,
      totalDueReviews,
      modules: tree,
    });
  });

  app.get('/api/learn/session/:moduleId', { preHandler: [requireAuth] }, async (request, reply) => {
    const parsedParams = moduleParamsSchema.safeParse(request.params);
    if (!parsedParams.success) {
      return reply.code(400).send({
        error: 'Parámetro inválido',
        message: parsedParams.error.issues[0]?.message ?? 'Módulo inválido.',
      });
    }

    const { moduleId } = parsedParams.data;
    const parsedQuery = sessionQuerySchema.safeParse(request.query);
    const requestedUnit = parsedQuery.success ? parsedQuery.data.unit : undefined;

    const [mod, profile] = await Promise.all([
      prisma.learningModule.findUnique({ where: { id: moduleId } }),
      prisma.userProfile.findUnique({ where: { userId: request.user.sub } }),
    ]);

    if (!mod) {
      return reply.code(404).send({
        error: 'Módulo no encontrado',
        message: 'El módulo solicitado no existe.',
      });
    }

    const targetLicense = profile?.targetLicense ?? 'C';
    const now = new Date();

    let candidates = await prisma.exercise.findMany({
      where: {
        moduleId,
        applicableLicenses: { has: targetLicense },
      },
      include: {
        article: {
          select: {
            articleNumber: true,
            title: true,
            source: { select: { code: true, name: true } },
          },
        },
        progress: {
          where: { userId: request.user.sub },
        },
      },
    });

    // Fallback: si el módulo no tiene ejercicios para esa licencia, usar todos los del módulo
    if (candidates.length === 0) {
      candidates = await prisma.exercise.findMany({
        where: { moduleId },
        include: {
          article: {
            select: {
              articleNumber: true,
              title: true,
              source: { select: { code: true, name: true } },
            },
          },
          progress: {
            where: { userId: request.user.sub },
          },
        },
      });
    }

    let activePool = candidates;
    if (requestedUnit !== undefined) {
      const chunks = partitionExercisesIntoUnits(candidates);
      const unitChunk = chunks[requestedUnit - 1];
      if (!unitChunk) {
        return reply.code(404).send({
          error: 'Unidad no encontrada',
          message: 'La unidad solicitada no existe en este módulo.',
        });
      }
      activePool = unitChunk;
    }

    const totalApplicable = activePool.length;
    const masteredApplicable = activePool.filter(
      (c) => (c.progress[0]?.masteryLevel ?? 0) >= 1,
    ).length;
    const isCompleted = totalApplicable > 0 && masteredApplicable >= totalApplicable;
    const fourHoursAgo = new Date(now.getTime() - 4 * 60 * 60 * 1000);

    // Evitar repetir ejercicios respondidos correctamente en las últimas 4 horas (si la unidad/módulo no está completo)
    const freshCandidates = isCompleted
      ? activePool
      : activePool.filter((c) => {
          const prog = c.progress[0];
          if (!prog) return true;
          const recentlyCorrect = prog.masteryLevel >= 1 && prog.lastAnsweredAt >= fourHoursAgo;
          return !recentlyCorrect;
        });

    const workingPool =
      requestedUnit !== undefined
        ? freshCandidates.length > 0
          ? freshCandidates
          : activePool
        : freshCandidates.length >= 6
          ? freshCandidates
          : activePool;

    const prioritized = [...workingPool].sort((a, b) => {
      const pa = a.progress[0];
      const pb = b.progress[0];

      const rank = (p?: typeof pa) => {
        if (!p) return 1; // Nunca intentado
        if (p.masteryLevel === 0 || p.nextReviewAt <= now) return 0; // Fallado o vencido
        return 2; // Dominado vigente
      };

      const diff = rank(pa) - rank(pb);
      if (diff !== 0) return diff;
      return Math.random() - 0.5;
    });

    // Si se pide una unidad específica (5-6 preguntas), entregar todos sus ejercicios ordenados; si no, máximo 1 por articleId
    const selected =
      requestedUnit !== undefined
        ? prioritized.slice(0, 6)
        : selectDiverseByArticle(prioritized, 6);

    return reply.code(200).send({
      mode: isCompleted ? 'reinforce' : 'module',
      module: {
        id: mod.id,
        title: requestedUnit !== undefined ? `${mod.title} · Paso ${requestedUnit}` : mod.title,
        orderIndex: mod.orderIndex,
      },
      exercises: selected.map(renderDynamicExercise),
    });
  });

  app.get('/api/learn/review-session', { preHandler: [requireAuth] }, async (request, reply) => {
    const now = new Date();

    const dueProgress = await prisma.userExerciseProgress.findMany({
      where: {
        userId: request.user.sub,
        attempts: { gt: 0 },
        OR: [{ masteryLevel: 0 }, { nextReviewAt: { lte: now } }],
      },
      orderBy: [{ masteryLevel: 'asc' }, { nextReviewAt: 'asc' }],
      take: 6,
      include: {
        exercise: {
          include: {
            article: {
              select: {
                articleNumber: true,
                title: true,
                source: { select: { code: true, name: true } },
              },
            },
          },
        },
      },
    });

    return reply.code(200).send({
      mode: 'review',
      module: {
        id: 'review',
        title: 'Repaso Inteligente',
        orderIndex: 0,
      },
      exercises: dueProgress.map((item) => renderDynamicExercise(item.exercise)),
    });
  });

  app.post('/api/learn/answer', { preHandler: [requireAuth] }, async (request, reply) => {
    const parsed = answerBodySchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({
        error: 'Datos inválidos',
        message: parsed.error.issues[0]?.message ?? 'Verifica la respuesta enviada.',
      });
    }

    const { exerciseId, selectedOptionId, deferMastery, isReinforce } = parsed.data;

    const exercise = await prisma.exercise.findUnique({
      where: { id: exerciseId },
      include: {
        article: {
          select: {
            articleNumber: true,
            title: true,
            source: { select: { code: true, name: true } },
          },
        },
      },
    });

    if (!exercise) {
      return reply.code(404).send({
        error: 'Ejercicio no encontrado',
        message: 'El ejercicio seleccionado no existe.',
      });
    }

    const isCorrect = exercise.correctOptionId === selectedOptionId;
    const now = new Date();

    const result = await prisma.$transaction(async (tx) => {
      const existingProgress = await tx.userExerciseProgress.findUnique({
        where: {
          userId_exerciseId: {
            userId: request.user.sub,
            exerciseId: exercise.id,
          },
        },
      });

      const currentMastery = existingProgress?.masteryLevel ?? 0;
      let nextMastery = currentMastery;
      if (!deferMastery) {
        if (isCorrect) {
          nextMastery = Math.min(3, currentMastery + 1);
        } else {
          // En modo refuerzo nunca retrocede el nivel dominado (>= 1)
          nextMastery = isReinforce ? Math.max(1, currentMastery) : 0;
        }
      }
      const daysToAdd = nextMastery === 1 ? 1 : nextMastery === 2 ? 3 : 7;
      const nextReviewAt = isCorrect
        ? new Date(now.getTime() + daysToAdd * 86_400_000)
        : now;

      await tx.userExerciseProgress.upsert({
        where: {
          userId_exerciseId: {
            userId: request.user.sub,
            exerciseId: exercise.id,
          },
        },
        update: {
          attempts: { increment: 1 },
          correctCount: isCorrect ? { increment: 1 } : undefined,
          masteryLevel: nextMastery,
          nextReviewAt,
          lastAnsweredAt: now,
        },
        create: {
          userId: request.user.sub,
          exerciseId: exercise.id,
          attempts: 1,
          correctCount: isCorrect ? 1 : 0,
          masteryLevel: nextMastery,
          nextReviewAt,
          lastAnsweredAt: now,
        },
      });

      const currentProfile = await tx.userProfile.findUnique({
        where: { userId: request.user.sub },
      });

      const updatedProfile = await tx.userProfile.upsert({
        where: { userId: request.user.sub },
        update: isCorrect
          ? {
              xpPoints: { increment: 10 },
              streakDays: computeNextStreak(
                currentProfile?.streakDays ?? 0,
                currentProfile?.lastActivityDate ?? null,
                now,
              ),
              lastActivityDate: now,
            }
          : {
              hearts: Math.max(0, (currentProfile?.hearts ?? 5) - 1),
            },
        create: {
          userId: request.user.sub,
          xpPoints: isCorrect ? 10 : 0,
          streakDays: isCorrect ? 1 : 0,
          lastActivityDate: isCorrect ? now : null,
          hearts: isCorrect ? 5 : 4,
        },
      });

      return { updatedProfile };
    });

    return reply.code(200).send({
      isCorrect,
      correctOptionId: exercise.correctOptionId,
      explanation: exercise.explanation,
      articleReference: `${getSourceShortLabel(exercise.article.source.code)} · Art. ${exercise.article.articleNumber}`,
      updatedProfile: {
        id: result.updatedProfile.id,
        targetLicense: result.updatedProfile.targetLicense,
        streakDays: result.updatedProfile.streakDays,
        lastActivityDate: result.updatedProfile.lastActivityDate,
        hearts: result.updatedProfile.hearts,
        xpPoints: result.updatedProfile.xpPoints,
        audioEnabled: result.updatedProfile.audioEnabled,
        municipality: result.updatedProfile.municipality,
      },
    });
  });

  app.post('/api/learn/complete-session', { preHandler: [requireAuth] }, async (request, reply) => {
    const parsed = completeSessionSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({
        error: 'Datos inválidos',
        message: 'No se pudo procesar el resumen de la lección.',
      });
    }

    const { results, isReinforce } = parsed.data;
    const total = results.length;
    const correctCount = results.filter((r) => r.isCorrect).length;
    const passed = total > 0 && correctCount > total / 2;
    const now = new Date();

    if (passed && !isReinforce) {
      await prisma.$transaction(async (tx) => {
        for (const item of results) {
          const existing = await tx.userExerciseProgress.findUnique({
            where: {
              userId_exerciseId: {
                userId: request.user.sub,
                exerciseId: item.exerciseId,
              },
            },
          });

          const currentMastery = existing?.masteryLevel ?? 0;
          const nextMastery = item.isCorrect
            ? Math.min(3, Math.max(1, currentMastery + 1))
            : currentMastery;
          const daysToAdd = nextMastery === 1 ? 1 : nextMastery === 2 ? 3 : 7;
          const nextReviewAt = item.isCorrect
            ? new Date(now.getTime() + daysToAdd * 86_400_000)
            : now;

          await tx.userExerciseProgress.upsert({
            where: {
              userId_exerciseId: {
                userId: request.user.sub,
                exerciseId: item.exerciseId,
              },
            },
            update: {
              masteryLevel: nextMastery,
              nextReviewAt,
              lastAnsweredAt: now,
            },
            create: {
              userId: request.user.sub,
              exerciseId: item.exerciseId,
              attempts: 1,
              correctCount: item.isCorrect ? 1 : 0,
              masteryLevel: nextMastery,
              nextReviewAt,
              lastAnsweredAt: now,
            },
          });
        }
      });
    }

    return reply.code(200).send({
      passed,
      correctCount,
      total,
      advanced: passed && !isReinforce,
    });
  });

  app.post('/api/learn/refill-hearts', { preHandler: [requireAuth] }, async (request, reply) => {
    const updatedProfile = await prisma.userProfile.upsert({
      where: { userId: request.user.sub },
      update: { hearts: 5 },
      create: { userId: request.user.sub, hearts: 5 },
    });

    return reply.code(200).send({
      updatedProfile: {
        id: updatedProfile.id,
        targetLicense: updatedProfile.targetLicense,
        streakDays: updatedProfile.streakDays,
        lastActivityDate: updatedProfile.lastActivityDate,
        hearts: updatedProfile.hearts,
        xpPoints: updatedProfile.xpPoints,
        audioEnabled: updatedProfile.audioEnabled,
        municipality: updatedProfile.municipality,
      },
    });
  });
}

