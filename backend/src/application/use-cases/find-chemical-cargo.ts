import { ResourceNotFoundError } from '@/application/errors/resource-not-found-error'
import type { IChemicalCargoRepository } from '@/domain/repositories/chemical-cargo.repository.interface'

export class FindChemicalCargoUseCase {
  constructor(private chemicalCargoRepository: IChemicalCargoRepository) {}

  async handler(id: string) {
    const chemicalCargo = await this.chemicalCargoRepository.findById(id)

    if (!chemicalCargo) throw new ResourceNotFoundError()

    return chemicalCargo
  }
}
