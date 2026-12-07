import { makeCancelChemicalCargoUseCase } from '@/infrastructure/factories/make-cancel-chemical-cargo-use-case'
import { changeChemicalCargoStatusBodySchema } from '@/interfaces/dtos/change-chemical-cargo-status.dto'
import { idParamSchema } from '@/interfaces/dtos/http.dto'
import type { FastifyReply, FastifyRequest } from 'fastify'

export async function cancel(request: FastifyRequest, reply: FastifyReply) {
  const { id } = idParamSchema.parse(request.params)
  const { reason } = changeChemicalCargoStatusBodySchema.parse(request.body)

  const cancelChemicalCargoUseCase = makeCancelChemicalCargoUseCase()

  const chemicalCargo = await cancelChemicalCargoUseCase.handler(id, reason)

  request.log.info({ cargoId: chemicalCargo.id }, 'Chemical cargo canceled')

  return reply.status(200).send(chemicalCargo)
}
