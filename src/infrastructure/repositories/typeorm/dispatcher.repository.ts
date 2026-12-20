import type { IDispatcher } from '@/domain/models/dispatcher.interface'
import type { IDispatcherRepository } from '@/domain/repositories/dispatcher.repository.interface'
import { Dispatcher } from '@/domain/entities/dispatcher.entity'
import { appDataSource } from '@/infrastructure/database/typeorm'
import type { Repository } from 'typeorm'

export class DispatcherRepository implements IDispatcherRepository {
  private repository: Repository<Dispatcher>

  constructor() {
    this.repository = appDataSource.getRepository(Dispatcher)
  }

  async findByEmail(email: string): Promise<IDispatcher | null> {
    return this.repository.findOne({
      where: { email },
    })
  }

  async findByLogin(login: string): Promise<IDispatcher | null> {
    return this.repository.findOne({
      where: { login },
    })
  }

  async create(dispatcher: IDispatcher): Promise<IDispatcher> {
    return this.repository.save(dispatcher)
  }
}
