import Fastify, { type FastifyInstance } from 'fastify';
import cookie from '@fastify/cookie';
import cors from '@fastify/cors';
import jwt from '@fastify/jwt';
import { SESSION_COOKIE_NAME } from './lib/auth.js';
import { healthRoutes } from './routes/health.js';
import { authRoutes } from './routes/auth.js';
import { profileRoutes } from './routes/profile.js';
import { articlesRoutes } from './routes/articles.js';
import { modulesRoutes } from './routes/modules.js';
import { learnRoutes } from './routes/learn.js';
import { examsRoutes } from './routes/exams.js';
import { cecoveRoutes } from './routes/cecove.js';

export async function buildApp(): Promise<FastifyInstance> {
  const app = Fastify({
    logger: {
      level: process.env.NODE_ENV === 'production' ? 'info' : 'debug',
    },
  });

  await app.register(cors, {
    origin: process.env.CORS_ORIGIN ?? 'http://localhost:5173',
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

  return app;
}
