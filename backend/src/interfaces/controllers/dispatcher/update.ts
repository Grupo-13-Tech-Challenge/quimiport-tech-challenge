import { makeUpdateDispatcherUseCase } from '@/infrastructure/factories/make-update-dispatcher-use-case'
import { idParamSchema } from '@/interfaces/dtos/http.dto'
import { updateDispatcherBodySchema } from '@/interfaces/dtos/update-dispatcher.dto'
import type { FastifyReply, FastifyRequest } from 'fastify'

export async function updateDispatcher(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const { id } = idParamSchema.parse(request.params)
  const body = updateDispatcherBodySchema.parse(request.body)

  const updateDispatcherUseCase = makeUpdateDispatcherUseCase()

  const dispatcher = await updateDispatcherUseCase.handler(id, body)

  return reply.status(200).send(dispatcher)
}
