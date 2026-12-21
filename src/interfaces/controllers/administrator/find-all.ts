import { makeFindAllAdministratorUseCase } from '@/infrastructure/factories/make-find-all-administrator-use-case'
import { paginationQuerySchema } from '@/interfaces/dtos/http.dto'
import type { FastifyReply, FastifyRequest } from 'fastify'

export async function findAllAdministrator(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const { page, limit } = paginationQuerySchema.parse(request.query)

  const findAllAdministratorUseCase = makeFindAllAdministratorUseCase()

  const administrators = await findAllAdministratorUseCase.handler(page, limit)

  return reply.status(200).send(administrators)
}
