import type { IAdministrator } from '@/domain/models/administrator.interface'
import type { IAdministratorRepository } from '@/domain/repositories/administrator.repository.interface'

export class InMemoryAdministratorRepository implements IAdministratorRepository {
  public items: IAdministrator[] = []

  async findAll(page: number, limit: number): Promise<IAdministrator[]> {
    return this.items.slice((page - 1) * limit, page * limit)
  }

  async findByLogin(login: string): Promise<IAdministrator | null> {
    return this.items.find((item) => item.login === login) ?? null
  }
}
