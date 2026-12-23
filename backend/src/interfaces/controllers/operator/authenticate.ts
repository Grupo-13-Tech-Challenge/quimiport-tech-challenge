import { makeAuthenticateOperatorUseCase } from '@/infrastructure/factories/make-authenticate-operator-use-case'
import { authenticateOperatorBodySchema } from '@/interfaces/dtos/authenticate-operator.dto'
import type { FastifyReply, FastifyRequest } from 'fastify'

export async function authenticateOperator(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const { login, password } = authenticateOperatorBodySchema.parse(request.body)

  const authenticateOperatorUseCase = makeAuthenticateOperatorUseCase()

  const operator = await authenticateOperatorUseCase.handler(login, password)

  const token = await reply.jwtSign({
    sub: operator.id,
    role: operator.role,
  })

  request.log.info({ operatorId: operator.id }, 'Operator authenticated')

  return reply.status(200).send({ token })
}
