import { makeDeleteDispatcherUseCase } from '@/infrastructure/factories/make-delete-dispatcher-use-case'
import { idParamSchema } from '@/interfaces/dtos/http.dto'
import type { FastifyReply, FastifyRequest } from 'fastify'

export async function deleteDispatcher(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const { id } = idParamSchema.parse(request.params)

  const deleteDispatcherUseCase = makeDeleteDispatcherUseCase()

  await deleteDispatcherUseCase.handler(id)

  request.log.info({ dispatcherId: id }, 'Dispatcher deleted')

  return reply.status(204).send()
}
