import { randomUUID } from 'node:crypto'
import type { IDispatcher } from '@/domain/models/dispatcher.interface'
import type { IDispatcherRepository } from '@/domain/repositories/dispatcher.repository.interface'

export class InMemoryDispatcherRepository implements IDispatcherRepository {
  public items: IDispatcher[] = []

  async findByEmail(email: string): Promise<IDispatcher | null> {
    return this.items.find((item) => item.email === email) ?? null
  }

  async findByLogin(login: string): Promise<IDispatcher | null> {
    return this.items.find((item) => item.login === login) ?? null
  }

  async create(dispatcher: IDispatcher): Promise<IDispatcher> {
    const created: IDispatcher = {
      ...dispatcher,
      id: dispatcher.id ?? randomUUID(),
    }

    this.items.push(created)

    return created
  }
}
