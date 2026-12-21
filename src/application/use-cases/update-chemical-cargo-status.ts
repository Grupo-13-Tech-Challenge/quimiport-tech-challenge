import { ResourceNotFoundError } from '@/application/errors/resource-not-found-error'
import { CargoStatus } from '@/domain/enums/cargo-status.enum'
import { MissingRequiredDocumentationError } from '@/domain/errors/missing-required-documentation-error'
import type { IChemicalCargo } from '@/domain/models/chemical-cargo.interface'
import type { IChemicalCargoRepository } from '@/domain/repositories/chemical-cargo.repository.interface'
import { assertCanChangeStatus } from '@/domain/services/cargo-status-transition'

export class UpdateChemicalCargoStatusUseCase {
  constructor(private chemicalCargoRepository: IChemicalCargoRepository) {}

  async handler(id: string, status: CargoStatus): Promise<IChemicalCargo> {
    const chemicalCargo = await this.chemicalCargoRepository.findById(id)

    if (!chemicalCargo) throw new ResourceNotFoundError()

    assertCanChangeStatus(chemicalCargo.cargoStatus, status)

    if (status === CargoStatus.RELEASED) {
      const hasValidDocumentation =
        await this.chemicalCargoRepository.hasValidRequiredDocumentation(id)

      if (!hasValidDocumentation) throw new MissingRequiredDocumentationError()
    }

    return this.chemicalCargoRepository.update({
      ...chemicalCargo,
      id,
      cargoStatus: status,
      updatedAt: new Date(),
    })
  }
}
