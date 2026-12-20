import { makeDeleteOperatorUseCase } from '@/infrastructure/factories/make-delete-operator-use-case'
import { idParamSchema } from '@/interfaces/dtos/http.dto'
import type { FastifyReply, FastifyRequest } from 'fastify'

export async function deleteOperator(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const { id } = idParamSchema.parse(request.params)

  const deleteOperatorUseCase = makeDeleteOperatorUseCase()

  await deleteOperatorUseCase.handler(id)

  request.log.info({ operatorId: id }, 'Operator deleted')

  return reply.status(204).send()
}
