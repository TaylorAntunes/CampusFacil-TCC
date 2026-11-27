import { prisma } from '@/lib/prisma'
import { env } from '@/env'
export async function validSession(payload: { sub: string; sid?: string }) {
  if (!payload.sid) return false
  const session = await prisma.session.findFirst({ where: { id: payload.sid, userId: payload.sub, revokedAt: null, expiresAt: { gt: new Date() }, ...(env.EMAIL_VERIFICATION_REQUIRED === 'true' ? { user: { email_verified_at: { not: null } } } : {}) }, select: { id: true } })
  return Boolean(session)
}
