import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { prisma } from '../lib/prisma.js';
import { requireAuth } from '../lib/auth.js';

const modulesQuerySchema = z.object({
  license: z.enum(['A', 'B', 'C', 'M', 'E']).optional(),
});

export async function modulesRoutes(app: FastifyInstance): Promise<void> {
  app.get('/api/modules', { preHandler: [requireAuth] }, async (request, reply) => {
    const parsed = modulesQuerySchema.safeParse(request.query);
    if (!parsed.success) {
      return reply.code(400).send({
        error: 'Parámetros inválidos',
        message: 'El tipo de licencia debe ser A, B, C, M o E.',
      });
    }

    const { license } = parsed.data;

    const modules = await prisma.learningModule.findMany({
      where: license ? { targetLicenses: { has: license } } : undefined,
      orderBy: { orderIndex: 'asc' },
      include: {
        _count: {
          select: { moduleArticles: true },
        },
      },
    });

    return reply.code(200).send({
      modules: modules.map((mod) => ({
        id: mod.id,
        orderIndex: mod.orderIndex,
        slug: mod.slug,
        title: mod.title,
        description: mod.description,
        iconName: mod.iconName,
        targetLicenses: mod.targetLicenses,
        articleCount: mod._count.moduleArticles,
      })),
    });
  });
}

