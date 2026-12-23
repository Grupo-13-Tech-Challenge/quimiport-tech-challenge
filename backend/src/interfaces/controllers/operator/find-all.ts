import { makeFindAllOperatorUseCase } from '@/infrastructure/factories/make-find-all-operator-use-case'
import { operatorListQuerySchema } from '@/interfaces/dtos/operator.dto'
import type { FastifyReply, FastifyRequest } from 'fastify'

export async function findAllOperator(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const { page, limit, login } = operatorListQuerySchema.parse(request.query)

  const findAllOperatorUseCase = makeFindAllOperatorUseCase()

  const operators = await findAllOperatorUseCase.handler(page, limit, login)

  return reply.status(200).send(operators)
}
