import type { IDispatcher } from '@/domain/models/dispatcher.interface'
import type { IDispatcherRepository } from '@/domain/repositories/dispatcher.repository.interface'

export type ListedDispatcher = Omit<IDispatcher, 'password'>

export class FindAllDispatcherUseCase {
  constructor(private dispatcherRepository: IDispatcherRepository) {}

  async handler(
    page: number,
    limit: number,
    login?: string,
  ): Promise<ListedDispatcher[]> {
    const dispatchers = await this.dispatcherRepository.findAll(
      page,
      limit,
      login,
    )

    return dispatchers.map(
      ({ password: _password, ...dispatcher }) => dispatcher,
    )
  }
}
