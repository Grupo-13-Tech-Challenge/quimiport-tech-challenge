import { makeFindChemicalProductUseCase } from '@/infrastructure/factories/make-find-chemical-product-use-case'
import { idParamSchema } from '@/interfaces/dtos/http.dto'
import type { FastifyReply, FastifyRequest } from 'fastify'

export async function findChemicalProduct(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const { id } = idParamSchema.parse(request.params)

  const findProductUseCase = makeFindChemicalProductUseCase()

  const chemicalProduct = await findProductUseCase.handler(id)

  return reply.status(200).send(chemicalProduct)
}
