import type { FastifyInstance } from 'fastify';
import { prisma } from '../lib/prisma.js';

export async function healthRoutes(app: FastifyInstance): Promise<void> {
  app.get('/api/health', async (_request, reply) => {
    const timestamp = new Date().toISOString();

    try {
      await prisma.$queryRaw`SELECT 1`;
      return reply.code(200).send({
        status: 'ok',
        service: 'plataforma-vial-backend',
        database: 'connected',
        timestamp,
      });
    } catch (error) {
      app.log.error({ err: error }, 'Database health check failed');
      return reply.code(503).send({
        status: 'error',
        service: 'plataforma-vial-backend',
        database: 'disconnected',
        timestamp,
      });
    }
  });
}

