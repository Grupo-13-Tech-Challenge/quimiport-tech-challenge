import { makeAuthenticateDispatcherUseCase } from '@/infrastructure/factories/make-authenticate-dispatcher-use-case'
import { authenticateDispatcherBodySchema } from '@/interfaces/dtos/authenticate-dispatcher.dto'
import type { FastifyReply, FastifyRequest } from 'fastify'

export async function authenticateDispatcher(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const { login, password } = authenticateDispatcherBodySchema.parse(
    request.body,
  )

  const authenticateDispatcherUseCase = makeAuthenticateDispatcherUseCase()

  const dispatcher = await authenticateDispatcherUseCase.handler(
    login,
    password,
  )

  const token = await reply.jwtSign({
    sub: dispatcher.id,
    role: dispatcher.role,
  })

  request.log.info({ dispatcherId: dispatcher.id }, 'Dispatcher authenticated')

  return reply.status(200).send({ token })
}
