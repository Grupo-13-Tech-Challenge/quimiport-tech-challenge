import { makeUpdateAdministratorUseCase } from '@/infrastructure/factories/make-update-administrator-use-case'
import { idParamSchema } from '@/interfaces/dtos/http.dto'
import { updateAdministratorBodySchema } from '@/interfaces/dtos/update-administrator.dto'
import type { FastifyReply, FastifyRequest } from 'fastify'

export async function updateAdministrator(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const { id } = idParamSchema.parse(request.params)
  const body = updateAdministratorBodySchema.parse(request.body)

  const updateAdministratorUseCase = makeUpdateAdministratorUseCase()

  const administrator = await updateAdministratorUseCase.handler(id, body)

  return reply.status(200).send(administrator)
}
