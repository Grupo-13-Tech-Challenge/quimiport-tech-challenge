import { randomUUID } from 'node:crypto'
import type { IDispatcher } from '@/domain/models/dispatcher.interface'
import type { IDispatcherRepository } from '@/domain/repositories/dispatcher.repository.interface'

export class InMemoryDispatcherRepository implements IDispatcherRepository {
  public items: IDispatcher[] = []

  async findAll(
    page: number,
    limit: number,
    login?: string,
  ): Promise<IDispatcher[]> {
    const dispatchers = login
      ? this.items.filter((item) => item.login === login)
      : this.items

    return dispatchers.slice((page - 1) * limit, page * limit)
  }

  async findById(id: string): Promise<IDispatcher | null> {
    return this.items.find((item) => item.id === id) ?? null
  }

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

  async update(dispatcher: IDispatcher): Promise<IDispatcher> {
    const index = this.items.findIndex((item) => item.id === dispatcher.id)

    this.items[index] = dispatcher

    return dispatcher
  }

  async delete(id: string): Promise<void> {
    this.items = this.items.filter((item) => item.id !== id)
  }
}
