import type { FastifyInstance } from 'fastify';
import { ExamMode, ExamStatus, LicenseType } from '@prisma/client';
import { z } from 'zod';
import { prisma } from '../lib/prisma.js';
import { requireAuth } from '../lib/auth.js';

interface ExerciseOption {
  id: string;
  text: string;
}

interface SnapshotPayload {
  questionOrder: {
    exerciseId: string;
    optionOrder: string[];
  }[];
}

const LICENSE_CATEGORIES: LicenseType[] = ['M', 'C', 'B', 'A', 'E'];

const startExamSchema = z.object({
  licenseType: z.enum(['A', 'B', 'C', 'M', 'E']),
  mode: z.enum(['PRACTICE', 'TIMED_SIMULATION']),
});

const submitParamsSchema = z.object({
  attemptId: z.string().uuid('Identificador de examen inválido.'),
});

const submitExamSchema = z.object({
  durationSeconds: z.number().int().min(0).max(7200).default(0),
  answers: z.array(
    z.object({
      exerciseId: z.string().uuid(),
      selectedOptionId: z.string().nullable(),
      timeSpentSeconds: z.number().int().min(0).max(3600).optional().default(0),
    }),
  ),
});

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getSourceShortLabel(code: string): string {
  if (code === 'DEC-132-96') return 'Ley 132-96';
  if (code === 'AG-273-98') return 'Reglamento 273-98';
  if (code === 'MUN-GUA') return 'EMETRA Guatemala';
  return code;
}

function toDayKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function computeNextStreak(currentStreak: number, lastActivityDate: Date | null, now: Date): number {
  if (!lastActivityDate) return 1;
  const todayKey = toDayKey(now);
  const lastKey = toDayKey(lastActivityDate);
  if (todayKey === lastKey) return Math.max(1, currentStreak);
  const diffDays = Math.round(
    (Date.parse(`${todayKey}T00:00:00Z`) - Date.parse(`${lastKey}T00:00:00Z`)) / 86_400_000,
  );
  return diffDays === 1 ? currentStreak + 1 : 1;
}

export async function examsRoutes(app: FastifyInstance): Promise<void> {
  app.get('/api/exams/overview', { preHandler: [requireAuth] }, async (request, reply) => {
    const [profile, exercises, attempts] = await Promise.all([
      prisma.userProfile.findUnique({ where: { userId: request.user.sub } }),
      prisma.exercise.findMany({ select: { applicableLicenses: true } }),
      prisma.examAttempt.findMany({
        where: { userId: request.user.sub, status: ExamStatus.COMPLETED },
        select: { licenseType: true, scorePercent: true, passed: true },
      }),
    ]);

    const categories = LICENSE_CATEGORIES.map((licenseType) => {
      const availableQuestions = exercises.filter((ex) =>
        ex.applicableLicenses.includes(licenseType),
      ).length;

      const licenseAttempts = attempts.filter((att) => att.licenseType === licenseType);
      const bestScorePercent =
        licenseAttempts.length > 0
          ? Math.max(...licenseAttempts.map((att) => att.scorePercent))
          : null;

      return {
        licenseType,
        availableQuestions,
        attemptsCount: licenseAttempts.length,
        bestScorePercent,
        hasPassed: bestScorePercent !== null && bestScorePercent >= 80,
      };
    });

    return reply.code(200).send({
      targetLicense: profile?.targetLicense ?? 'C',
      categories,
    });
  });

  app.post('/api/exams/start', { preHandler: [requireAuth] }, async (request, reply) => {
    const parsed = startExamSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({
        error: 'Datos inválidos',
        message: parsed.error.issues[0]?.message ?? 'Verifica la licencia y el modo seleccionados.',
      });
    }

    const { licenseType, mode } = parsed.data;
    const targetCount = mode === 'TIMED_SIMULATION' ? 20 : 10;

    const pool = await prisma.exercise.findMany({
      where: {
        applicableLicenses: { has: licenseType },
      },
      include: {
        article: {
          select: {
            articleNumber: true,
            source: { select: { code: true } },
          },
        },
      },
    });

    if (pool.length === 0) {
      return reply.code(404).send({
        error: 'Banco vacío',
        message: 'No hay preguntas disponibles para esta licencia.',
      });
    }

    // Regla 60% Tronco Común (aplica a las 5 licencias) y 40% Especialidad
    const commonPool = shuffleArray(pool.filter((ex) => ex.applicableLicenses.length === 5));
    const specialtyPool = shuffleArray(pool.filter((ex) => ex.applicableLicenses.length < 5));

    const desiredSpecialty = Math.round(targetCount * 0.4);
    const pickedSpecialty = specialtyPool.slice(0, desiredSpecialty);
    const remainingNeeded = targetCount - pickedSpecialty.length;
    const pickedCommon = commonPool.slice(0, remainingNeeded);

    let selected = [...pickedSpecialty, ...pickedCommon];
    if (selected.length < targetCount) {
      const usedIds = new Set(selected.map((item) => item.id));
      const extras = shuffleArray(pool.filter((item) => !usedIds.has(item.id)));
      selected = [...selected, ...extras.slice(0, targetCount - selected.length)];
    }

    selected = shuffleArray(selected);

    const formattedQuestions = selected.map((ex) => {
      const rawOptions = Array.isArray(ex.options)
        ? (ex.options as unknown as ExerciseOption[])
        : [];
      const shuffledOptions = shuffleArray(rawOptions);
      return {
        id: ex.id,
        type: ex.type,
        questionText: ex.questionText,
        options: shuffledOptions,
        imageUrl: ex.imageUrl,
        articleReference: `${getSourceShortLabel(ex.article.source.code)} · Art. ${ex.article.articleNumber}`,
        ...(mode === 'PRACTICE'
          ? {
              correctOptionId: ex.correctOptionId,
              explanation: ex.explanation,
            }
          : {}),
      };
    });

    const snapshotPayload: SnapshotPayload = {
      questionOrder: formattedQuestions.map((q) => ({
        exerciseId: q.id,
        optionOrder: q.options.map((o) => o.id),
      })),
    };

    const attempt = await prisma.examAttempt.create({
      data: {
        userId: request.user.sub,
        licenseType: licenseType as LicenseType,
        mode: mode as ExamMode,
        status: ExamStatus.IN_PROGRESS,
        totalQuestions: formattedQuestions.length,
        snapshotPayload: snapshotPayload as unknown as object,
      },
    });

    return reply.code(201).send({
      attemptId: attempt.id,
      licenseType: attempt.licenseType,
      mode: attempt.mode,
      timeLimitSeconds: mode === 'TIMED_SIMULATION' ? 1800 : null,
      totalQuestions: attempt.totalQuestions,
      questions: formattedQuestions,
    });
  });

  app.post('/api/exams/:attemptId/submit', { preHandler: [requireAuth] }, async (request, reply) => {
    const parsedParams = submitParamsSchema.safeParse(request.params);
    if (!parsedParams.success) {
      return reply.code(400).send({
        error: 'Parámetro inválido',
        message: parsedParams.error.issues[0]?.message ?? 'Intento inválido.',
      });
    }

    const parsedBody = submitExamSchema.safeParse(request.body);
    if (!parsedBody.success) {
      return reply.code(400).send({
        error: 'Datos inválidos',
        message: parsedBody.error.issues[0]?.message ?? 'Verifica las respuestas enviadas.',
      });
    }

    const { attemptId } = parsedParams.data;
    const { answers, durationSeconds } = parsedBody.data;

    const attempt = await prisma.examAttempt.findUnique({
      where: { id: attemptId },
    });

    if (!attempt || attempt.userId !== request.user.sub) {
      return reply.code(404).send({
        error: 'Examen no encontrado',
        message: 'No se encontró el intento de examen solicitado.',
      });
    }

    if (attempt.status !== ExamStatus.IN_PROGRESS) {
      return reply.code(409).send({
        error: 'Examen ya finalizado',
        message: 'Este intento de examen ya fue calificado anteriormente.',
      });
    }

    const snapshot = attempt.snapshotPayload as unknown as SnapshotPayload;
    const orderedIds = snapshot?.questionOrder?.map((q) => q.exerciseId) ?? [];

    const [exercises, allModules] = await Promise.all([
      prisma.exercise.findMany({
        where: { id: { in: orderedIds } },
        include: {
          module: { select: { id: true, orderIndex: true, title: true } },
          article: { select: { articleNumber: true, source: { select: { code: true } } } },
        },
      }),
      prisma.learningModule.findMany({
        orderBy: { orderIndex: 'asc' },
        select: { id: true, orderIndex: true, title: true },
      }),
    ]);

    const exerciseMap = new Map(exercises.map((ex) => [ex.id, ex]));
    const answerMap = new Map(answers.map((ans) => [ans.exerciseId, ans]));

    let correctAnswers = 0;
    const now = new Date();

    const evaluated = orderedIds
      .map((exId) => {
        const ex = exerciseMap.get(exId);
        if (!ex) return null;

        const submitted = answerMap.get(exId);
        const selectedOptionId = submitted?.selectedOptionId ?? null;
        const timeSpentSeconds = submitted?.timeSpentSeconds ?? 0;
        const isCorrect = Boolean(selectedOptionId && selectedOptionId === ex.correctOptionId);

        if (isCorrect) correctAnswers += 1;

        const rawOptions = Array.isArray(ex.options)
          ? (ex.options as unknown as ExerciseOption[])
          : [];
        const selectedOptionText =
          rawOptions.find((o) => o.id === selectedOptionId)?.text ?? null;
        const correctOptionText =
          rawOptions.find((o) => o.id === ex.correctOptionId)?.text ?? '';

        return {
          exercise: ex,
          selectedOptionId,
          selectedOptionText,
          correctOptionText,
          isCorrect,
          timeSpentSeconds,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);

    const totalQuestions = evaluated.length || attempt.totalQuestions;
    const scorePercent =
      totalQuestions > 0 ? Math.round((correctAnswers / totalQuestions) * 100) : 0;
    const passed = scorePercent >= 80;
    const xpEarned = passed ? 25 : 10;

    const moduleStatsMap = new Map<
      string,
      { moduleId: string; orderIndex: number; title: string; totalQuestions: number; correctAnswers: number }
    >();
    for (const mod of allModules) {
      moduleStatsMap.set(mod.id, {
        moduleId: mod.id,
        orderIndex: mod.orderIndex,
        title: mod.title,
        totalQuestions: 0,
        correctAnswers: 0,
      });
    }
    for (const item of evaluated) {
      const stat = moduleStatsMap.get(item.exercise.module.id);
      if (stat) {
        stat.totalQuestions += 1;
        if (item.isCorrect) stat.correctAnswers += 1;
      }
    }

    const updatedProfile = await prisma.$transaction(async (tx) => {
      await tx.examAnswer.createMany({
        data: evaluated.map((item) => ({
          attemptId: attempt.id,
          exerciseId: item.exercise.id,
          selectedOptionId: item.selectedOptionId,
          isCorrect: item.isCorrect,
          timeSpentSeconds: item.timeSpentSeconds,
        })),
      });

      for (const item of evaluated) {
        const existingProg = await tx.userExerciseProgress.findUnique({
          where: {
            userId_exerciseId: {
              userId: request.user.sub,
              exerciseId: item.exercise.id,
            },
          },
        });

        const nextMastery = item.isCorrect
          ? Math.min(3, (existingProg?.masteryLevel ?? 0) + 1)
          : 0;
        const daysToAdd = nextMastery === 1 ? 1 : nextMastery === 2 ? 3 : 7;
        const nextReviewAt = item.isCorrect
          ? new Date(now.getTime() + daysToAdd * 86_400_000)
          : now;

        await tx.userExerciseProgress.upsert({
          where: {
            userId_exerciseId: {
              userId: request.user.sub,
              exerciseId: item.exercise.id,
            },
          },
          update: {
            attempts: { increment: 1 },
            correctCount: item.isCorrect ? { increment: 1 } : undefined,
            masteryLevel: nextMastery,
            nextReviewAt,
            lastAnsweredAt: now,
          },
          create: {
            userId: request.user.sub,
            exerciseId: item.exercise.id,
            attempts: 1,
            correctCount: item.isCorrect ? 1 : 0,
            masteryLevel: nextMastery,
            nextReviewAt,
            lastAnsweredAt: now,
          },
        });
      }

      await tx.examAttempt.update({
        where: { id: attempt.id },
        data: {
          status: ExamStatus.COMPLETED,
          correctAnswers,
          scorePercent,
          passed,
          durationSeconds,
          completedAt: now,
        },
      });

      const currentProfile = await tx.userProfile.findUnique({
        where: { userId: request.user.sub },
      });

      return tx.userProfile.upsert({
        where: { userId: request.user.sub },
        update: {
          xpPoints: { increment: xpEarned },
          streakDays: computeNextStreak(
            currentProfile?.streakDays ?? 0,
            currentProfile?.lastActivityDate ?? null,
            now,
          ),
          lastActivityDate: now,
        },
        create: {
          userId: request.user.sub,
          xpPoints: xpEarned,
          streakDays: 1,
          lastActivityDate: now,
        },
      });
    });

    const moduleBreakdown = Array.from(moduleStatsMap.values()).map((stat) => ({
      ...stat,
      accuracyPercent:
        stat.totalQuestions > 0 ? Math.round((stat.correctAnswers / stat.totalQuestions) * 100) : 0,
    }));

    return reply.code(200).send({
      attemptId: attempt.id,
      licenseType: attempt.licenseType,
      mode: attempt.mode,
      totalQuestions,
      correctAnswers,
      scorePercent,
      passed,
      durationSeconds,
      xpEarned,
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
      moduleBreakdown,
      details: evaluated.map((item) => ({
        exerciseId: item.exercise.id,
        questionText: item.exercise.questionText,
        selectedOptionId: item.selectedOptionId,
        selectedOptionText: item.selectedOptionText,
        correctOptionId: item.exercise.correctOptionId,
        correctOptionText: item.correctOptionText,
        isCorrect: item.isCorrect,
        explanation: item.exercise.explanation,
        articleReference: `${getSourceShortLabel(item.exercise.article.source.code)} · Art. ${item.exercise.article.articleNumber}`,
        moduleTitle: item.exercise.module.title,
      })),
    });
  });

  app.get('/api/exams/history', { preHandler: [requireAuth] }, async (request, reply) => {
    const attempts = await prisma.examAttempt.findMany({
      where: {
        userId: request.user.sub,
        status: ExamStatus.COMPLETED,
      },
      orderBy: { completedAt: 'desc' },
      take: 10,
      select: {
        id: true,
        licenseType: true,
        mode: true,
        totalQuestions: true,
        correctAnswers: true,
        scorePercent: true,
        passed: true,
        durationSeconds: true,
        completedAt: true,
      },
    });

    return reply.code(200).send({ attempts });
  });
}

