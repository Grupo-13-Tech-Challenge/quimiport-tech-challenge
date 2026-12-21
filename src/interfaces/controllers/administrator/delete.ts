import { makeDeleteAdministratorUseCase } from '@/infrastructure/factories/make-delete-administrator-use-case'
import { idParamSchema } from '@/interfaces/dtos/http.dto'
import type { FastifyReply, FastifyRequest } from 'fastify'

export async function deleteAdministrator(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const { id } = idParamSchema.parse(request.params)

  const deleteAdministratorUseCase = makeDeleteAdministratorUseCase()

  await deleteAdministratorUseCase.handler(id)

  request.log.info({ administratorId: id }, 'Administrator deleted')

  return reply.status(204).send()
}
