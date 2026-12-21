import { ResourceNotFoundError } from '@/application/errors/resource-not-found-error'
import type { IOperatorRepository } from '@/domain/repositories/operator.repository.interface'

export class DeleteOperatorUseCase {
  constructor(private operatorRepository: IOperatorRepository) {}

  async handler(id: string): Promise<void> {
    const operator = await this.operatorRepository.findById(id)

    if (!operator) throw new ResourceNotFoundError()

    await this.operatorRepository.delete(id)
  }
}
