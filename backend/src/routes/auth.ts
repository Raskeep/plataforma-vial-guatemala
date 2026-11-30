import type { FastifyInstance } from 'fastify';
import bcrypt from 'bcryptjs';
import { OAuth2Client } from 'google-auth-library';
import { z } from 'zod';
import { prisma } from '../lib/prisma.js';
import {
  SESSION_COOKIE_NAME,
  SESSION_COOKIE_OPTIONS,
  requireAuth,
  serializeUser,
} from '../lib/auth.js';

const googleClient = new OAuth2Client();

const registerSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'El nombre completo debe tener al menos 2 caracteres.')
    .max(100, 'El nombre completo no puede exceder 100 caracteres.'),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email('Ingresa un correo electrónico válido.'),
  password: z
    .string()
    .min(8, 'La contraseña debe tener al menos 8 caracteres.')
    .max(100, 'La contraseña es demasiado larga.'),
  targetLicense: z.enum(['A', 'B', 'C', 'M', 'E']).default('C'),
});

const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email('Ingresa un correo electrónico válido.'),
  password: z.string().min(1, 'Ingresa tu contraseña.'),
});

const googleAuthSchema = z.object({
  credential: z.string().min(1).optional(),
  devProfile: z
    .object({
      email: z.string().trim().toLowerCase().email('Correo inválido.'),
      fullName: z.string().trim().min(2, 'Nombre requerido.'),
      googleId: z.string().trim().optional(),
    })
    .optional(),
});

export async function authRoutes(app: FastifyInstance): Promise<void> {
  app.post('/api/auth/register', async (request, reply) => {
    const parsed = registerSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({
        error: 'Datos inválidos',
        message: parsed.error.issues[0]?.message ?? 'Verifica los datos ingresados.',
        issues: parsed.error.issues,
      });
    }

    const { fullName, email, password, targetLicense } = parsed.data;

    const existingUser = await prisma.user.findUnique({
      where: { email },
      select: { id: true },
    });

    if (existingUser) {
      return reply.code(409).send({
        error: 'Correo ya registrado',
        message: 'Ya existe una cuenta registrada con este correo electrónico.',
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const createdUser = await prisma.$transaction(async (tx) => {
      return tx.user.create({
        data: {
          fullName,
          email,
          passwordHash,
          profile: {
            create: {
              targetLicense,
            },
          },
        },
        include: {
          profile: true,
        },
      });
    });

    const token = await reply.jwtSign({
      sub: createdUser.id,
      email: createdUser.email,
      role: createdUser.role,
    });

    reply.setCookie(SESSION_COOKIE_NAME, token, SESSION_COOKIE_OPTIONS);

    return reply.code(201).send({
      user: serializeUser(createdUser),
    });
  });

  app.post('/api/auth/login', async (request, reply) => {
    const parsed = loginSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({
        error: 'Datos inválidos',
        message: parsed.error.issues[0]?.message ?? 'Verifica los datos ingresados.',
      });
    }

    const { email, password } = parsed.data;

    const user = await prisma.user.findUnique({
      where: { email },
      include: { profile: true },
    });

    if (!user || !user.isActive) {
      return reply.code(401).send({
        error: 'Credenciales inválidas',
        message: 'Correo electrónico o contraseña incorrectos.',
      });
    }

    if (!user.passwordHash) {
      return reply.code(401).send({
        error: 'Cuenta de Google',
        message: 'Esta cuenta usa inicio de sesión con Google. Utiliza el botón de Google para entrar.',
      });
    }

    const passwordMatches = await bcrypt.compare(password, user.passwordHash);
    if (!passwordMatches) {
      return reply.code(401).send({
        error: 'Credenciales inválidas',
        message: 'Correo electrónico o contraseña incorrectos.',
      });
    }

    const token = await reply.jwtSign({
      sub: user.id,
      email: user.email,
      role: user.role,
    });

    reply.setCookie(SESSION_COOKIE_NAME, token, SESSION_COOKIE_OPTIONS);

    return reply.code(200).send({
      user: serializeUser(user),
    });
  });

  app.post('/api/auth/google', async (request, reply) => {
    const parsed = googleAuthSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({
        error: 'Datos inválidos',
        message: 'Solicitud de inicio de sesión con Google inválida.',
      });
    }

    const googleClientId = process.env.GOOGLE_CLIENT_ID?.trim();
    let googleEmail: string | undefined;
    let googleName: string | undefined;
    let googleSub: string | undefined;

    if (googleClientId) {
      if (!parsed.data.credential) {
        return reply.code(400).send({
          error: 'Token requerido',
          message: 'No se recibió el token de Google.',
        });
      }
      try {
        const ticket = await googleClient.verifyIdToken({
          idToken: parsed.data.credential,
          audience: googleClientId,
        });
        const payload = ticket.getPayload();
        googleEmail = payload?.email?.toLowerCase();
        googleName = payload?.name ?? payload?.given_name ?? 'Usuario Google';
        googleSub = payload?.sub;
      } catch {
        return reply.code(401).send({
          error: 'Token inválido',
          message: 'No se pudo verificar la credencial de Google.',
        });
      }
    } else if (process.env.NODE_ENV !== 'production' && parsed.data.devProfile) {
      googleEmail = parsed.data.devProfile.email;
      googleName = parsed.data.devProfile.fullName;
      googleSub = parsed.data.devProfile.googleId ?? `dev-google-${googleEmail}`;
    } else {
      return reply.code(503).send({
        error: 'Google OAuth no configurado',
        message: 'Configura GOOGLE_CLIENT_ID en las variables de entorno para usar Google Sign-In.',
      });
    }

    if (!googleEmail || !googleSub) {
      return reply.code(400).send({
        error: 'Cuenta sin correo',
        message: 'Google no proporcionó un correo electrónico válido.',
      });
    }

    let user = await prisma.user.findFirst({
      where: {
        OR: [{ googleId: googleSub }, { email: googleEmail }],
      },
      include: { profile: true },
    });

    if (user) {
      if (!user.isActive) {
        return reply.code(403).send({
          error: 'Cuenta desactivada',
          message: 'Tu cuenta se encuentra desactivada.',
        });
      }

      if (!user.googleId) {
        user = await prisma.user.update({
          where: { id: user.id },
          data: { googleId: googleSub },
          include: { profile: true },
        });
      }
    } else {
      user = await prisma.$transaction(async (tx) => {
        return tx.user.create({
          data: {
            email: googleEmail,
            fullName: googleName ?? 'Conductor',
            googleId: googleSub,
            authProvider: 'GOOGLE',
            passwordHash: null,
            profile: {
              create: {
                targetLicense: 'C',
              },
            },
          },
          include: { profile: true },
        });
      });
    }

    const token = await reply.jwtSign({
      sub: user.id,
      email: user.email,
      role: user.role,
    });

    reply.setCookie(SESSION_COOKIE_NAME, token, SESSION_COOKIE_OPTIONS);

    return reply.code(200).send({
      user: serializeUser(user),
      requiresOnboarding: !user.cui,
    });
  });

  app.post('/api/auth/logout', async (_request, reply) => {
    reply.clearCookie(SESSION_COOKIE_NAME, {
      path: '/',
    });

    return reply.code(200).send({
      message: 'Sesión cerrada correctamente.',
    });
  });

  app.get('/api/auth/me', { preHandler: [requireAuth] }, async (request, reply) => {
    const user = await prisma.user.findUnique({
      where: { id: request.user.sub },
      include: { profile: true },
    });

    if (!user || !user.isActive) {
      reply.clearCookie(SESSION_COOKIE_NAME, { path: '/' });
      return reply.code(401).send({
        error: 'No autorizado',
        message: 'Tu sesión expiró o la cuenta no está activa.',
      });
    }

    return reply.code(200).send({
      user: serializeUser(user),
    });
  });
}

