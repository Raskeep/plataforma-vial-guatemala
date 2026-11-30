import crypto from 'node:crypto';
import type { FastifyInstance } from 'fastify';
import { ExamMode, ExamStatus, LicenseType, OfficialSessionStatus } from '@prisma/client';
import { z } from 'zod';
import { prisma } from '../lib/prisma.js';
import { requireAuth, requireRole } from '../lib/auth.js';
import { validateGuatemalaCui } from '../lib/cui.js';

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

interface ProctorAlert {
  timestamp: string;
  eventType: string;
  details: string;
}

const PIN_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function generatePinCode(length = 6): string {
  const bytes = crypto.randomBytes(length);
  let pin = '';
  for (let i = 0; i < length; i += 1) {
    pin += PIN_CHARS[bytes[i] % PIN_CHARS.length];
  }
  return pin;
}

function generateCertificateFolio(): string {
  const year = new Date().getFullYear();
  const suffix = generatePinCode(6);
  return `CECOVE-${year}-${suffix}`;
}

function maskCui(cui: string): string {
  if (cui.length !== 13) return '*************';
  return `${cui.slice(0, 4)}*****${cui.slice(-4)}`;
}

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

const createSessionSchema = z.object({
  candidateCui: z
    .string()
    .trim()
    .regex(/^\d{13}$/, 'El CUI debe tener exactamente 13 dígitos numéricos.')
    .superRefine((val, ctx) => {
      const check = validateGuatemalaCui(val);
      if (!check.valid) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: check.reason ?? 'El CUI / DPI ingresado no es válido.',
        });
      }
    }),
  candidateName: z
    .string()
    .trim()
    .min(2, 'El nombre del aspirante debe tener al menos 2 caracteres.')
    .max(120),
  receiptNumber: z
    .string()
    .trim()
    .min(2, 'Ingresa el número de boleta o factura de pago.')
    .max(60),
  licenseType: z.enum(['A', 'B', 'C', 'M', 'E']),
});

const accessExamSchema = z.object({
  pinCode: z
    .string()
    .trim()
    .toUpperCase()
    .length(6, 'El PIN debe tener exactamente 6 caracteres.'),
  candidateCui: z
    .string()
    .trim()
    .regex(/^\d{13}$/, 'El CUI debe tener exactamente 13 dígitos numéricos.'),
});

const proctorEventSchema = z.object({
  eventType: z.enum(['TAB_HIDDEN', 'WINDOW_BLUR', 'COPY_ATTEMPT', 'FULLSCREEN_EXIT']),
  details: z.string().max(200).optional().default(''),
});

const submitOfficialSchema = z.object({
  durationSeconds: z.number().int().min(0).max(7200).default(0),
  answers: z.array(
    z.object({
      exerciseId: z.string().uuid(),
      selectedOptionId: z.string().nullable(),
      timeSpentSeconds: z.number().int().min(0).max(3600).optional().default(0),
    }),
  ),
});

export async function cecoveRoutes(app: FastifyInstance): Promise<void> {
  const cecoveGuard = [requireAuth, requireRole(['EXAMINER', 'CENTER_ADMIN', 'SUPER_ADMIN'])];

  // 1. Generar PIN de examen oficial CECOVE
  app.post('/api/cecove/sessions', { preHandler: cecoveGuard }, async (request, reply) => {
    const parsed = createSessionSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({
        error: 'Datos inválidos',
        message: parsed.error.issues[0]?.message ?? 'Verifica los datos del aspirante.',
      });
    }

    const examiner = await prisma.user.findUnique({
      where: { id: request.user.sub },
      select: { id: true, tenantId: true },
    });

    if (!examiner?.tenantId) {
      return reply.code(400).send({
        error: 'Centro evaluador no asignado',
        message: 'Tu cuenta no tiene un centro evaluador (Tenant) asignado.',
      });
    }

    const { candidateCui, candidateName, receiptNumber, licenseType } = parsed.data;
    const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);

    // Regla anti-abuso: 24h de enfriamiento si reprobó un examen oficial reciente
    const recentFailed = await prisma.officialExamSession.findFirst({
      where: {
        candidateCui,
        status: OfficialSessionStatus.COMPLETED,
        createdAt: { gte: twentyFourHoursAgo },
        attempt: {
          passed: false,
        },
      },
      select: { id: true, createdAt: true },
    });

    if (recentFailed) {
      return reply.code(409).send({
        error: 'Período de enfriamiento activo',
        message:
          'Este CUI reprobó un examen oficial en las últimas 24 horas. Debe esperar para generar un nuevo PIN.',
      });
    }

    let pinCode = generatePinCode();
    for (let attempt = 0; attempt < 5; attempt += 1) {
      const exists = await prisma.officialExamSession.findUnique({
        where: { pinCode },
        select: { id: true },
      });
      if (!exists) break;
      pinCode = generatePinCode();
    }

    const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // Válido por 60 minutos

    const session = await prisma.officialExamSession.create({
      data: {
        tenantId: examiner.tenantId,
        examinerId: examiner.id,
        pinCode,
        candidateCui,
        candidateName,
        receiptNumber,
        licenseType: licenseType as LicenseType,
        status: OfficialSessionStatus.PENDING,
        expiresAt,
      },
      include: {
        tenant: { select: { name: true, code: true } },
      },
    });

    return reply.code(201).send({ session });
  });

  // 2. Listar sesiones del centro evaluador + KPIs
  app.get('/api/cecove/sessions', { preHandler: cecoveGuard }, async (request, reply) => {
    const examiner = await prisma.user.findUnique({
      where: { id: request.user.sub },
      select: { tenantId: true },
    });

    if (!examiner?.tenantId) {
      return reply.code(400).send({
        error: 'Centro evaluador no asignado',
        message: 'Tu cuenta no tiene un centro evaluador asignado.',
      });
    }

    const sessions = await prisma.officialExamSession.findMany({
      where: { tenantId: examiner.tenantId },
      orderBy: { createdAt: 'desc' },
      take: 50,
      include: {
        examiner: { select: { fullName: true } },
        attempt: {
          select: {
            scorePercent: true,
            passed: true,
            durationSeconds: true,
            completedAt: true,
          },
        },
      },
    });

    const completed = sessions.filter((s) => s.status === OfficialSessionStatus.COMPLETED);
    const passedCount = completed.filter((s) => s.attempt?.passed).length;
    const totalEvaluated = completed.length;
    const passRatePercent =
      totalEvaluated > 0 ? Math.round((passedCount / totalEvaluated) * 100) : 0;
    const totalProctoringAlerts = sessions.reduce((acc, s) => acc + s.tabSwitchCount, 0);
    const now = new Date();
    const activePinsCount = sessions.filter(
      (s) =>
        s.status === OfficialSessionStatus.IN_PROGRESS ||
        (s.status === OfficialSessionStatus.PENDING && s.expiresAt > now),
    ).length;

    return reply.code(200).send({
      kpis: {
        totalEvaluated,
        passedCount,
        passRatePercent,
        totalProctoringAlerts,
        activePinsCount,
      },
      sessions: sessions.map((s) => ({
        id: s.id,
        pinCode: s.pinCode,
        candidateCui: s.candidateCui,
        candidateName: s.candidateName,
        receiptNumber: s.receiptNumber,
        licenseType: s.licenseType,
        status: s.status,
        tabSwitchCount: s.tabSwitchCount,
        certificateFolio: s.certificateFolio,
        auditHash: s.auditHash,
        expiresAt: s.expiresAt,
        createdAt: s.createdAt,
        examinerName: s.examiner.fullName,
        attempt: s.attempt,
      })),
    });
  });

  // 3. Bitácora de auditoría completa de una sesión
  app.get('/api/cecove/sessions/:id/audit', { preHandler: cecoveGuard }, async (request, reply) => {
    const params = z.object({ id: z.string().uuid() }).safeParse(request.params);
    if (!params.success) {
      return reply.code(400).send({ error: 'ID inválido', message: 'Identificador de sesión inválido.' });
    }

    const examiner = await prisma.user.findUnique({
      where: { id: request.user.sub },
      select: { tenantId: true },
    });

    const session = await prisma.officialExamSession.findUnique({
      where: { id: params.data.id },
      include: {
        tenant: { select: { name: true, code: true } },
        examiner: { select: { fullName: true, email: true } },
        attempt: {
          select: {
            totalQuestions: true,
            correctAnswers: true,
            scorePercent: true,
            passed: true,
            durationSeconds: true,
            startedAt: true,
            completedAt: true,
          },
        },
      },
    });

    if (!session || (examiner?.tenantId && session.tenantId !== examiner.tenantId)) {
      return reply.code(404).send({
        error: 'Sesión no encontrada',
        message: 'No se encontró la sesión de auditoría solicitada.',
      });
    }

    return reply.code(200).send({ audit: session });
  });

  // 4. Acceso de aspirante al Examen Oficial por PIN + CUI (sin login ciudadano)
  app.post('/api/official-exam/access', async (request, reply) => {
    const parsed = accessExamSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({
        error: 'Datos inválidos',
        message: parsed.error.issues[0]?.message ?? 'Verifica el PIN y tu número de CUI.',
      });
    }

    const { pinCode, candidateCui } = parsed.data;

    const session = await prisma.officialExamSession.findUnique({
      where: { pinCode },
      include: {
        tenant: { select: { name: true, code: true } },
        attempt: true,
      },
    });

    if (!session || session.candidateCui !== candidateCui) {
      return reply.code(401).send({
        error: 'Acceso inválido',
        message: 'PIN o número de CUI incorrectos. Verifica con tu evaluador.',
      });
    }

    if (
      session.status === OfficialSessionStatus.COMPLETED ||
      session.status === OfficialSessionStatus.CANCELLED
    ) {
      return reply.code(409).send({
        error: 'Sesión cerrada',
        message: 'Este PIN ya fue utilizado o cancelado.',
      });
    }

    const now = new Date();
    if (session.status === OfficialSessionStatus.PENDING && session.expiresAt <= now) {
      await prisma.officialExamSession.update({
        where: { id: session.id },
        data: { status: OfficialSessionStatus.EXPIRED },
      });
      return reply.code(410).send({
        error: 'PIN expirado',
        message: 'El PIN ha expirado (validez de 60 minutos). Solicita uno nuevo al evaluador.',
      });
    }

    // Reanudar si ya está en curso
    if (session.status === OfficialSessionStatus.IN_PROGRESS && session.attempt) {
      const snapshot = session.attempt.snapshotPayload as unknown as SnapshotPayload;
      const orderedIds = snapshot?.questionOrder?.map((q) => q.exerciseId) ?? [];
      const exercises = await prisma.exercise.findMany({
        where: { id: { in: orderedIds } },
        include: { article: { select: { articleNumber: true, source: { select: { code: true } } } } },
      });
      const exMap = new Map(exercises.map((e) => [e.id, e]));
      const questions = orderedIds
        .map((id) => {
          const ex = exMap.get(id);
          if (!ex) return null;
          const opts = Array.isArray(ex.options) ? (ex.options as unknown as ExerciseOption[]) : [];
          return {
            id: ex.id,
            type: ex.type,
            questionText: ex.questionText,
            options: opts,
            imageUrl: ex.imageUrl,
            articleReference: `${getSourceShortLabel(ex.article.source.code)} · Art. ${ex.article.articleNumber}`,
          };
        })
        .filter((q): q is NonNullable<typeof q> => q !== null);

      return reply.code(200).send({
        sessionId: session.id,
        pinCode: session.pinCode,
        candidateName: session.candidateName,
        candidateCui: session.candidateCui,
        receiptNumber: session.receiptNumber,
        licenseType: session.licenseType,
        tenantName: session.tenant.name,
        timeLimitSeconds: 1800,
        totalQuestions: questions.length,
        tabSwitchCount: session.tabSwitchCount,
        questions,
      });
    }

    // Ensamblar nuevo examen oficial 60% tronco común / 40% especialidad (20 preguntas)
    const targetCount = 20;
    const pool = await prisma.exercise.findMany({
      where: { applicableLicenses: { has: session.licenseType } },
      include: { article: { select: { articleNumber: true, source: { select: { code: true } } } } },
    });

    const commonPool = shuffleArray(pool.filter((ex) => ex.applicableLicenses.length === 5));
    const specialtyPool = shuffleArray(pool.filter((ex) => ex.applicableLicenses.length < 5));

    const pickedSpecialty = specialtyPool.slice(0, Math.round(targetCount * 0.4));
    const pickedCommon = commonPool.slice(0, targetCount - pickedSpecialty.length);
    let selected = [...pickedSpecialty, ...pickedCommon];
    if (selected.length < targetCount) {
      const used = new Set(selected.map((s) => s.id));
      const extras = shuffleArray(pool.filter((p) => !used.has(p.id)));
      selected = [...selected, ...extras.slice(0, targetCount - selected.length)];
    }
    selected = shuffleArray(selected);

    const formattedQuestions = selected.map((ex) => {
      const rawOpts = Array.isArray(ex.options) ? (ex.options as unknown as ExerciseOption[]) : [];
      return {
        id: ex.id,
        type: ex.type,
        questionText: ex.questionText,
        options: shuffleArray(rawOpts),
        imageUrl: ex.imageUrl,
        articleReference: `${getSourceShortLabel(ex.article.source.code)} · Art. ${ex.article.articleNumber}`,
      };
    });

    const snapshotPayload: SnapshotPayload = {
      questionOrder: formattedQuestions.map((q) => ({
        exerciseId: q.id,
        optionOrder: q.options.map((o) => o.id),
      })),
    };

    const existingCitizen = await prisma.user.findUnique({
      where: { cui: candidateCui },
      select: { id: true },
    });

    await prisma.$transaction(async (tx) => {
      const attempt = await tx.examAttempt.create({
        data: {
          userId: existingCitizen?.id ?? null,
          licenseType: session.licenseType,
          mode: ExamMode.OFFICIAL_CECOVE,
          status: ExamStatus.IN_PROGRESS,
          totalQuestions: formattedQuestions.length,
          snapshotPayload: snapshotPayload as unknown as object,
        },
      });

      await tx.officialExamSession.update({
        where: { id: session.id },
        data: {
          status: OfficialSessionStatus.IN_PROGRESS,
          attemptId: attempt.id,
        },
      });
    });

    return reply.code(200).send({
      sessionId: session.id,
      pinCode: session.pinCode,
      candidateName: session.candidateName,
      candidateCui: session.candidateCui,
      receiptNumber: session.receiptNumber,
      licenseType: session.licenseType,
      tenantName: session.tenant.name,
      timeLimitSeconds: 1800,
      totalQuestions: formattedQuestions.length,
      tabSwitchCount: session.tabSwitchCount,
      questions: formattedQuestions,
    });
  });

  // 5. Registro de alertas anti-fraude (Proctoring)
  app.post('/api/official-exam/:pinCode/proctor-event', async (request, reply) => {
    const params = z.object({ pinCode: z.string().trim().toUpperCase().length(6) }).safeParse(request.params);
    const body = proctorEventSchema.safeParse(request.body);
    if (!params.success || !body.success) {
      return reply.code(400).send({ error: 'Datos inválidos', message: 'Evento de proctoring inválido.' });
    }

    const session = await prisma.officialExamSession.findUnique({
      where: { pinCode: params.data.pinCode },
      select: { id: true, status: true, proctoringAlerts: true, tabSwitchCount: true },
    });

    if (!session || session.status !== OfficialSessionStatus.IN_PROGRESS) {
      return reply.code(404).send({ error: 'Sesión no activa', message: 'No hay un examen oficial activo para este PIN.' });
    }

    const existingAlerts = Array.isArray(session.proctoringAlerts)
      ? (session.proctoringAlerts as unknown as ProctorAlert[])
      : [];

    const nextAlerts: ProctorAlert[] = [
      ...existingAlerts,
      {
        timestamp: new Date().toISOString(),
        eventType: body.data.eventType,
        details: body.data.details,
      },
    ];

    const updated = await prisma.officialExamSession.update({
      where: { id: session.id },
      data: {
        tabSwitchCount: { increment: 1 },
        proctoringAlerts: nextAlerts as unknown as object,
      },
      select: { tabSwitchCount: true },
    });

    return reply.code(200).send({
      tabSwitchCount: updated.tabSwitchCount,
      alertsCount: nextAlerts.length,
    });
  });

  // 6. Envío y calificación oficial con generación de folio y hash SHA-256
  app.post('/api/official-exam/:pinCode/submit', async (request, reply) => {
    const params = z.object({ pinCode: z.string().trim().toUpperCase().length(6) }).safeParse(request.params);
    const body = submitOfficialSchema.safeParse(request.body);
    if (!params.success || !body.success) {
      return reply.code(400).send({ error: 'Datos inválidos', message: 'Verifica las respuestas enviadas.' });
    }

    const session = await prisma.officialExamSession.findUnique({
      where: { pinCode: params.data.pinCode },
      include: {
        tenant: { select: { name: true, code: true } },
        attempt: true,
      },
    });

    if (!session || !session.attempt || session.status !== OfficialSessionStatus.IN_PROGRESS) {
      return reply.code(409).send({
        error: 'Sesión inválida',
        message: 'Esta sesión oficial no está en curso o ya fue finalizada.',
      });
    }

    const snapshot = session.attempt.snapshotPayload as unknown as SnapshotPayload;
    const orderedIds = snapshot?.questionOrder?.map((q) => q.exerciseId) ?? [];
    const exercises = await prisma.exercise.findMany({
      where: { id: { in: orderedIds } },
    });

    const exMap = new Map(exercises.map((e) => [e.id, e]));
    const ansMap = new Map(body.data.answers.map((a) => [a.exerciseId, a]));

    let correctAnswers = 0;
    const evaluated = orderedIds
      .map((exId) => {
        const ex = exMap.get(exId);
        if (!ex) return null;
        const sub = ansMap.get(exId);
        const selectedOptionId = sub?.selectedOptionId ?? null;
        const isCorrect = Boolean(selectedOptionId && selectedOptionId === ex.correctOptionId);
        if (isCorrect) correctAnswers += 1;
        return {
          exerciseId: ex.id,
          selectedOptionId,
          isCorrect,
          timeSpentSeconds: sub?.timeSpentSeconds ?? 0,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);

    const totalQuestions = evaluated.length || session.attempt.totalQuestions;
    const scorePercent =
      totalQuestions > 0 ? Math.round((correctAnswers / totalQuestions) * 100) : 0;
    const passed = scorePercent >= 80;
    const completedAt = new Date();

    let certificateFolio: string | null = null;
    if (passed) {
      certificateFolio = generateCertificateFolio();
      for (let i = 0; i < 5; i += 1) {
        const exists = await prisma.officialExamSession.findUnique({
          where: { certificateFolio },
          select: { id: true },
        });
        if (!exists) break;
        certificateFolio = generateCertificateFolio();
      }
    }

    const auditHash = crypto
      .createHash('sha256')
      .update(
        JSON.stringify({
          candidateCui: session.candidateCui,
          certificateFolio,
          scorePercent,
          completedAt: completedAt.toISOString(),
          answers: evaluated,
        }),
      )
      .digest('hex');

    await prisma.$transaction(async (tx) => {
      await tx.examAnswer.createMany({
        data: evaluated.map((item) => ({
          attemptId: session.attempt!.id,
          exerciseId: item.exerciseId,
          selectedOptionId: item.selectedOptionId,
          isCorrect: item.isCorrect,
          timeSpentSeconds: item.timeSpentSeconds,
        })),
      });

      await tx.examAttempt.update({
        where: { id: session.attempt!.id },
        data: {
          status: ExamStatus.COMPLETED,
          correctAnswers,
          scorePercent,
          passed,
          durationSeconds: body.data.durationSeconds,
          completedAt,
        },
      });

      await tx.officialExamSession.update({
        where: { id: session.id },
        data: {
          status: OfficialSessionStatus.COMPLETED,
          certificateFolio,
          auditHash,
        },
      });
    });

    return reply.code(200).send({
      pinCode: session.pinCode,
      candidateName: session.candidateName,
      candidateCui: session.candidateCui,
      licenseType: session.licenseType,
      tenantName: session.tenant.name,
      totalQuestions,
      correctAnswers,
      scorePercent,
      passed,
      durationSeconds: body.data.durationSeconds,
      tabSwitchCount: session.tabSwitchCount,
      certificateFolio,
      auditHash,
      completedAt: completedAt.toISOString(),
    });
  });

  // 7. Verificación pública de certificados por folio (sin autenticación)
  app.get('/api/public/verify/:folio', async (request, reply) => {
    const params = z.object({ folio: z.string().trim().min(4).max(40) }).safeParse(request.params);
    if (!params.success) {
      return reply.code(200).send({ status: 'NOT_FOUND' });
    }

    const session = await prisma.officialExamSession.findUnique({
      where: { certificateFolio: params.data.folio },
      include: {
        tenant: { select: { name: true, code: true } },
        attempt: {
          select: {
            scorePercent: true,
            passed: true,
            completedAt: true,
          },
        },
      },
    });

    if (!session || !session.attempt?.passed || session.status !== OfficialSessionStatus.COMPLETED) {
      return reply.code(200).send({ status: 'NOT_FOUND' });
    }

    return reply.code(200).send({
      status: 'VALID',
      certificateFolio: session.certificateFolio,
      candidateName: session.candidateName,
      maskedCui: maskCui(session.candidateCui),
      licenseType: session.licenseType,
      scorePercent: session.attempt.scorePercent,
      issuedAt: session.attempt.completedAt,
      tenantName: session.tenant.name,
      tenantCode: session.tenant.code,
      auditHash: session.auditHash,
    });
  });
}

