import { makeUpdateChemicalCargoStatusUseCase } from '@/infrastructure/factories/make-update-chemical-cargo-status-use-case'
import { idParamSchema } from '@/interfaces/dtos/http.dto'
import { updateChemicalCargoStatusBodySchema } from '@/interfaces/dtos/update-chemical-cargo-status.dto'
import type { FastifyReply, FastifyRequest } from 'fastify'

export async function updateStatus(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const { id } = idParamSchema.parse(request.params)
  const { status } = updateChemicalCargoStatusBodySchema.parse(request.body)

  const updateChemicalCargoStatusUseCase =
    makeUpdateChemicalCargoStatusUseCase()

  const chemicalCargo = await updateChemicalCargoStatusUseCase.handler(
    id,
    status,
  )

  request.log.info(
    { cargoId: chemicalCargo.id, status: chemicalCargo.cargoStatus },
    'Chemical cargo status updated',
  )

  return reply.status(200).send(chemicalCargo)
}
