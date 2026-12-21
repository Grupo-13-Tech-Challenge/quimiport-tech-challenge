import { makeCreateDispatcherUseCase } from '@/infrastructure/factories/make-create-dispatcher-use-case'
import { createDispatcherBodySchema } from '@/interfaces/dtos/create-dispatcher.dto'
import type { FastifyReply, FastifyRequest } from 'fastify'

export async function createDispatcher(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const body = createDispatcherBodySchema.parse(request.body)

  const createDispatcherUseCase = makeCreateDispatcherUseCase()

  const dispatcher = await createDispatcherUseCase.handler(body)

  request.log.info(
    { dispatcherId: dispatcher.id, login: dispatcher.login },
    'Dispatcher created',
  )

  return reply.status(201).send(dispatcher)
}
