import { ResourceNotFoundError } from '@/application/errors/resource-not-found-error'
import type { IAdministratorRepository } from '@/domain/repositories/administrator.repository.interface'

export class DeleteAdministratorUseCase {
  constructor(private administratorRepository: IAdministratorRepository) {}

  async handler(id: string): Promise<void> {
    const administrator = await this.administratorRepository.findById(id)

    if (!administrator) throw new ResourceNotFoundError()

    await this.administratorRepository.delete(id)
  }
}
