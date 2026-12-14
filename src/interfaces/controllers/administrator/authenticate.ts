import { makeAuthenticateAdministratorUseCase } from '@/infrastructure/factories/make-authenticate-administrator-use-case'
import { authenticateAdministratorBodySchema } from '@/interfaces/dtos/authenticate-administrator.dto'
import type { FastifyReply, FastifyRequest } from 'fastify'

export async function authenticate(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const { login, password } = authenticateAdministratorBodySchema.parse(
    request.body,
  )

  const authenticateAdministratorUseCase =
    makeAuthenticateAdministratorUseCase()

  const administrator = await authenticateAdministratorUseCase.handler(
    login,
    password,
  )

  const token = await reply.jwtSign({
    sub: administrator.id,
    role: administrator.role,
  })

  request.log.info(
    { administratorId: administrator.id },
    'Administrator authenticated',
  )

  return reply.status(200).send({ token })
}
