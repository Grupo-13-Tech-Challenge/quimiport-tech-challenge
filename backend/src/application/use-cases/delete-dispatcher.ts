import { ResourceNotFoundError } from '@/application/errors/resource-not-found-error'
import type { IDispatcherRepository } from '@/domain/repositories/dispatcher.repository.interface'

export class DeleteDispatcherUseCase {
  constructor(private dispatcherRepository: IDispatcherRepository) {}

  async handler(id: string): Promise<void> {
    const dispatcher = await this.dispatcherRepository.findById(id)

    if (!dispatcher) throw new ResourceNotFoundError()

    await this.dispatcherRepository.delete(id)
  }
}
