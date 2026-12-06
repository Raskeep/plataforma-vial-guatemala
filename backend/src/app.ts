import fs from 'node:fs';
import path from 'node:path';
import Fastify, { type FastifyInstance } from 'fastify';
import cookie from '@fastify/cookie';
import cors from '@fastify/cors';
import jwt from '@fastify/jwt';
import fastifyStatic from '@fastify/static';
import { SESSION_COOKIE_NAME } from './lib/auth.js';
import { healthRoutes } from './routes/health.js';
import { authRoutes } from './routes/auth.js';
import { profileRoutes } from './routes/profile.js';
import { articlesRoutes } from './routes/articles.js';
import { modulesRoutes } from './routes/modules.js';
import { learnRoutes } from './routes/learn.js';
import { examsRoutes } from './routes/exams.js';
import { cecoveRoutes } from './routes/cecove.js';
import { ttsRoutes } from './routes/tts.js';

export async function buildApp(): Promise<FastifyInstance> {
  const app = Fastify({
    trustProxy: true,
    logger: {
      level: process.env.NODE_ENV === 'production' ? 'info' : 'debug',
    },
  });

  await app.register(cors, {
    origin: process.env.CORS_ORIGIN || true,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  });

  await app.register(cookie);

  await app.register(jwt, {
    secret: process.env.JWT_SECRET ?? 'plataforma_vial_dev_jwt_secret_change_me',
    cookie: {
      cookieName: SESSION_COOKIE_NAME,
      signed: false,
    },
  });

  await app.register(healthRoutes);
  await app.register(authRoutes);
  await app.register(profileRoutes);
  await app.register(articlesRoutes);
  await app.register(modulesRoutes);
  await app.register(learnRoutes);
  await app.register(examsRoutes);
  await app.register(cecoveRoutes);
  await app.register(ttsRoutes);

  const publicDir = path.resolve(process.cwd(), 'public');
  if (fs.existsSync(publicDir)) {
    await app.register(fastifyStatic, {
      root: publicDir,
      prefix: '/',
      wildcard: false,
    });

    app.setNotFoundHandler((request, reply) => {
      if (request.method === 'GET' && !request.url.startsWith('/api/')) {
        return reply.sendFile('index.html');
      }
      return reply.code(404).send({
        error: 'Not Found',
        message: `Route ${request.method}:${request.url} not found`,
      });
    });
  }

  return app;
}
