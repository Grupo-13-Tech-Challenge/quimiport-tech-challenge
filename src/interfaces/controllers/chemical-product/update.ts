import { makeUpdateChemicalProductUseCase } from '@/infrastructure/factories/make-update-chemical-product-use-case'
import { idParamSchema } from '@/interfaces/dtos/http.dto'
import { updateChemicalProductBodySchema } from '@/interfaces/dtos/update-chemical-product.dto'
import type { FastifyReply, FastifyRequest } from 'fastify'

export async function update(request: FastifyRequest, reply: FastifyReply) {
  const { id } = idParamSchema.parse(request.params)
  const body = updateChemicalProductBodySchema.parse(request.body)

  const updateChemicalProductUseCase = makeUpdateChemicalProductUseCase()

  const chemicalProduct = await updateChemicalProductUseCase.handler(id, body)

  return reply.status(200).send(chemicalProduct)
}
