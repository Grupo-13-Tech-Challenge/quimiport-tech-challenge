import { UserRole } from '@/domain/enums/user-role.enum'
import type { FastifyReply, FastifyRequest } from 'fastify'

type AccessTokenPayload = {
  role?: UserRole
}

export function authorizeRoles(...roles: UserRole[]) {
  return async function authorize(
    request: FastifyRequest,
    reply: FastifyReply,
  ) {
    const payload = request.user as AccessTokenPayload

    if (!payload.role || !roles.includes(payload.role)) {
      return reply.status(403).send({ message: 'Forbidden' })
    }
  }
}
