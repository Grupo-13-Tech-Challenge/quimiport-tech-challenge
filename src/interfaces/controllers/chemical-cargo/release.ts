import { makeReleaseChemicalCargoUseCase } from '@/infrastructure/factories/make-release-chemical-cargo-use-case'
import { idParamSchema } from '@/interfaces/dtos/http.dto'
import type { FastifyReply, FastifyRequest } from 'fastify'

export async function release(request: FastifyRequest, reply: FastifyReply) {
  const { id } = idParamSchema.parse(request.params)

  const releaseChemicalCargoUseCase = makeReleaseChemicalCargoUseCase()

  const chemicalCargo = await releaseChemicalCargoUseCase.handler(id)

  request.log.info({ cargoId: chemicalCargo.id }, 'Chemical cargo released')

  return reply.status(200).send(chemicalCargo)
}
