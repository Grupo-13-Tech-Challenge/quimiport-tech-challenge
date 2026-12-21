import { makeFindAllDispatcherUseCase } from '@/infrastructure/factories/make-find-all-dispatcher-use-case'
import { dispatcherListQuerySchema } from '@/interfaces/dtos/dispatcher.dto'
import type { FastifyReply, FastifyRequest } from 'fastify'

export async function findAllDispatcher(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const { page, limit, login } = dispatcherListQuerySchema.parse(request.query)

  const findAllDispatcherUseCase = makeFindAllDispatcherUseCase()

  const dispatchers = await findAllDispatcherUseCase.handler(page, limit, login)

  return reply.status(200).send(dispatchers)
}
