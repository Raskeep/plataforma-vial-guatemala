import type { FastifyReply, FastifyRequest } from 'fastify';
import type { User, UserProfile, UserRole } from '@prisma/client';

export const SESSION_COOKIE_NAME = 'evial_session';

export const SESSION_COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: 'lax' as const,
  path: '/',
  secure: process.env.NODE_ENV === 'production',
  maxAge: 60 * 60 * 24 * 7, // 7 días
};

export type UserWithProfile = User & {
  profile: UserProfile | null;
};

export function serializeUser(user: UserWithProfile) {
  return {
    id: user.id,
    email: user.email,
    fullName: user.fullName,
    cui: user.cui,
    authProvider: user.authProvider,
    role: user.role,
    isActive: user.isActive,
    tenantId: user.tenantId,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
    profile: user.profile
      ? {
          id: user.profile.id,
          targetLicense: user.profile.targetLicense,
          streakDays: user.profile.streakDays,
          lastActivityDate: user.profile.lastActivityDate,
          hearts: user.profile.hearts,
          xpPoints: user.profile.xpPoints,
          audioEnabled: user.profile.audioEnabled,
          municipality: user.profile.municipality,
        }
      : null,
  };
}

/**
 * Hook preHandler para verificar que el usuario tenga una sesión JWT válida en cookie.
 */
export async function requireAuth(request: FastifyRequest, reply: FastifyReply): Promise<void> {
  try {
    await request.jwtVerify();
  } catch {
    return reply.code(401).send({
      error: 'No autorizado',
      message: 'Debes iniciar sesión para acceder a este recurso.',
    });
  }
}

/**
 * Helper preHandler para restringir acceso según el rol del usuario autenticado.
 * Debe usarse después de `requireAuth`.
 */
export function requireRole(allowedRoles: UserRole[]) {
  return async function roleGuard(request: FastifyRequest, reply: FastifyReply): Promise<void> {
    if (!request.user) {
      return reply.code(401).send({
        error: 'No autorizado',
        message: 'Sesión no válida.',
      });
    }

    if (!allowedRoles.includes(request.user.role)) {
      return reply.code(403).send({
        error: 'Acceso denegado',
        message: 'No tienes permisos suficientes para realizar esta acción.',
      });
    }
  };
}

