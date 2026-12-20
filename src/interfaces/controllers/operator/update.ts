import { makeUpdateOperatorUseCase } from '@/infrastructure/factories/make-update-operator-use-case'
import { idParamSchema } from '@/interfaces/dtos/http.dto'
import { updateOperatorBodySchema } from '@/interfaces/dtos/update-operator.dto'
import type { FastifyReply, FastifyRequest } from 'fastify'

export async function updateOperator(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const { id } = idParamSchema.parse(request.params)
  const body = updateOperatorBodySchema.parse(request.body)

  const updateOperatorUseCase = makeUpdateOperatorUseCase()

  const operator = await updateOperatorUseCase.handler(id, body)

  return reply.status(200).send(operator)
}
