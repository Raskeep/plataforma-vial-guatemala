import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { prisma } from '../lib/prisma.js';
import { requireAuth, serializeUser } from '../lib/auth.js';
import { validateGuatemalaCui } from '../lib/cui.js';

const updateProfileSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'El nombre completo debe tener al menos 2 caracteres.')
    .max(100, 'El nombre completo no puede exceder 100 caracteres.')
    .optional(),
  targetLicense: z.enum(['A', 'B', 'C', 'M', 'E']).optional(),
  municipality: z
    .string()
    .trim()
    .max(100, 'El municipio no puede exceder 100 caracteres.')
    .nullable()
    .optional(),
  audioEnabled: z.boolean().optional(),
  cui: z
    .union([
      z
        .string()
        .trim()
        .regex(/^\d{13}$/, 'El CUI debe tener exactamente 13 dígitos numéricos.')
        .superRefine((val, ctx) => {
          const check = validateGuatemalaCui(val);
          if (!check.valid) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              message: check.reason ?? 'Número de DPI / CUI inválido.',
            });
          }
        }),
      z.literal(''),
      z.null(),
    ])
    .optional(),
});

export async function profileRoutes(app: FastifyInstance): Promise<void> {
  app.get('/api/profile', { preHandler: [requireAuth] }, async (request, reply) => {
    const user = await prisma.user.findUnique({
      where: { id: request.user.sub },
      include: { profile: true },
    });

    if (!user) {
      return reply.code(404).send({
        error: 'Usuario no encontrado',
        message: 'No se encontró la cuenta asociada a esta sesión.',
      });
    }

    return reply.code(200).send({
      user: serializeUser(user),
    });
  });

  app.patch('/api/profile', { preHandler: [requireAuth] }, async (request, reply) => {
    const parsed = updateProfileSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({
        error: 'Datos inválidos',
        message: parsed.error.issues[0]?.message ?? 'Verifica los datos ingresados.',
        issues: parsed.error.issues,
      });
    }

    const { fullName, targetLicense, municipality, audioEnabled, cui } = parsed.data;

    const normalizedCui = cui === '' ? null : cui;
    const normalizedMunicipality = municipality === '' ? null : municipality;

    if (normalizedCui) {
      const existingCui = await prisma.user.findFirst({
        where: {
          cui: normalizedCui,
          id: { not: request.user.sub },
        },
        select: { id: true },
      });

      if (existingCui) {
        return reply.code(409).send({
          error: 'CUI duplicado',
          message: 'Este número de CUI ya se encuentra registrado en otra cuenta.',
        });
      }
    }

    const updatedUser = await prisma.$transaction(async (tx) => {
      return tx.user.update({
        where: { id: request.user.sub },
        data: {
          ...(fullName !== undefined ? { fullName } : {}),
          ...(normalizedCui !== undefined ? { cui: normalizedCui } : {}),
          profile: {
            upsert: {
              create: {
                targetLicense: targetLicense ?? 'C',
                municipality: normalizedMunicipality ?? null,
                audioEnabled: audioEnabled ?? true,
              },
              update: {
                ...(targetLicense !== undefined ? { targetLicense } : {}),
                ...(normalizedMunicipality !== undefined
                  ? { municipality: normalizedMunicipality }
                  : {}),
                ...(audioEnabled !== undefined ? { audioEnabled } : {}),
              },
            },
          },
        },
        include: {
          profile: true,
        },
      });
    });

    return reply.code(200).send({
      user: serializeUser(updatedUser),
    });
  });
}

