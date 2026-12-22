import { makeBlockChemicalCargoUseCase } from '@/infrastructure/factories/make-block-chemical-cargo-use-case'
import { changeChemicalCargoStatusBodySchema } from '@/interfaces/dtos/change-chemical-cargo-status.dto'
import { idParamSchema } from '@/interfaces/dtos/http.dto'
import type { FastifyReply, FastifyRequest } from 'fastify'

export async function block(request: FastifyRequest, reply: FastifyReply) {
  const { id } = idParamSchema.parse(request.params)
  const { reason } = changeChemicalCargoStatusBodySchema.parse(request.body)

  const blockChemicalCargoUseCase = makeBlockChemicalCargoUseCase()

  const chemicalCargo = await blockChemicalCargoUseCase.handler(id, reason)

  request.log.info({ cargoId: chemicalCargo.id }, 'Chemical cargo blocked')

  return reply.status(200).send(chemicalCargo)
}
