import { makeDeactivateChemicalProductUseCase } from '@/infrastructure/factories/make-deactivate-chemical-product-use-case'
import { idParamSchema } from '@/interfaces/dtos/http.dto'
import type { FastifyReply, FastifyRequest } from 'fastify'

export async function deactivate(request: FastifyRequest, reply: FastifyReply) {
  const { id } = idParamSchema.parse(request.params)

  const deactivateChemicalProductUseCase =
    makeDeactivateChemicalProductUseCase()

  const chemicalProduct = await deactivateChemicalProductUseCase.handler(id)

  request.log.info(
    { productId: chemicalProduct.id },
    'Chemical product inactivated',
  )

  return reply.status(200).send(chemicalProduct)
}
