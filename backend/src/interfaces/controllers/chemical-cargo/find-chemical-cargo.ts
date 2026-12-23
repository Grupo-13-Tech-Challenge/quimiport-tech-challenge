import { makeFindChemicalCargoUseCase } from '@/infrastructure/factories/make-find-chemical-cargo-use-case'
import { idParamSchema } from '@/interfaces/dtos/http.dto'
import type { FastifyReply, FastifyRequest } from 'fastify'

export async function findChemicalCargo(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const { id } = idParamSchema.parse(request.params)

  const findCargoUseCase = makeFindChemicalCargoUseCase()

  const chemicalCargo = await findCargoUseCase.handler(id)

  return reply.status(200).send(chemicalCargo)
}
