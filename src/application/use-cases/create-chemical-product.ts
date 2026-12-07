import { ProductStatus } from '@/domain/enums/product-status.enum'
import { ProductMustBeCreatedActiveError } from '@/domain/errors/product-must-be-created-active-error'
import type { IChemicalProduct } from '@/domain/models/chemical-product.interface'
import type { IChemicalProductRepository } from '@/domain/repositories/chemical-product.repository.interface'
import type { CreateChemicalProductDTO } from '@/interfaces/dtos/create-chemical-product.dto'

type CreateChemicalProductInput = Omit<
  CreateChemicalProductDTO,
  'productStatus'
> & {
  productStatus: ProductStatus
}

export class CreateChemicalProductUseCase {
  constructor(private chemicalProductRepository: IChemicalProductRepository) {}

  async handler(data: CreateChemicalProductInput): Promise<IChemicalProduct> {
    if (data.productStatus !== ProductStatus.ACTIVE) {
      throw new ProductMustBeCreatedActiveError()
    }

    return this.chemicalProductRepository.create({
      ...data,
      productStatus: ProductStatus.ACTIVE,
    })
  }
}
