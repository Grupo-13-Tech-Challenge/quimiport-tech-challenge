import { makeCreateOperatorUseCase } from '@/infrastructure/factories/make-create-operator-use-case'
import { createOperatorBodySchema } from '@/interfaces/dtos/create-operator.dto'
import type { FastifyReply, FastifyRequest } from 'fastify'

export async function createOperator(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const body = createOperatorBodySchema.parse(request.body)

  const createOperatorUseCase = makeCreateOperatorUseCase()

  const operator = await createOperatorUseCase.handler(body)

  request.log.info(
    { operatorId: operator.id, login: operator.login },
    'Operator created',
  )

  return reply.status(201).send(operator)
}
