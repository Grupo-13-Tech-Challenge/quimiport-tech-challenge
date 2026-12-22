import type { IAdministrator } from '@/domain/models/administrator.interface'
import type { IAdministratorRepository } from '@/domain/repositories/administrator.repository.interface'

export class InMemoryAdministratorRepository implements IAdministratorRepository {
  public items: IAdministrator[] = []

  async findAll(page: number, limit: number): Promise<IAdministrator[]> {
    return this.items.slice((page - 1) * limit, page * limit)
  }

  async findById(id: string): Promise<IAdministrator | null> {
    return this.items.find((item) => item.id === id) ?? null
  }

  async findByEmail(email: string): Promise<IAdministrator | null> {
    return this.items.find((item) => item.email === email) ?? null
  }

  async findByLogin(login: string): Promise<IAdministrator | null> {
    return this.items.find((item) => item.login === login) ?? null
  }

  async update(administrator: IAdministrator): Promise<IAdministrator> {
    const index = this.items.findIndex((item) => item.id === administrator.id)

    this.items[index] = administrator

    return administrator
  }

  async delete(id: string): Promise<void> {
    this.items = this.items.filter((item) => item.id !== id)
  }
}
