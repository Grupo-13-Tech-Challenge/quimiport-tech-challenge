import type { IAdministrator } from '@/domain/models/administrator.interface'
import type { IAdministratorRepository } from '@/domain/repositories/administrator.repository.interface'

export type ListedAdministrator = Omit<IAdministrator, 'password'>

export class FindAllAdministratorUseCase {
  constructor(private administratorRepository: IAdministratorRepository) {}

  async handler(page: number, limit: number): Promise<ListedAdministrator[]> {
    const administrators = await this.administratorRepository.findAll(
      page,
      limit,
    )

    return administrators.map(
      ({ password: _password, ...administrator }) => administrator,
    )
  }
}
