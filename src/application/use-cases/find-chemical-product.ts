import { ResourceNotFoundError } from '@/application/errors/resource-not-found-error'
import type { IChemicalProductRepository } from '@/domain/repositories/chemical-product.repository.interface'

export class FindChemicalProductUseCase {
  constructor(private chemicalProductRepository: IChemicalProductRepository) {}

  async handler(id: string) {
    const chemicalProduct = await this.chemicalProductRepository.findById(id)

    if (!chemicalProduct) throw new ResourceNotFoundError()

    return chemicalProduct
  }
}
