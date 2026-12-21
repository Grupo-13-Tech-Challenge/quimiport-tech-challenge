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

  findAll(page: number, limit: number, login?: string): Promise<IDispatcher[]> {
    return this.repository.find({
      where: login ? { login } : {},
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'ASC' },
    })
  }

  async findById(id: string): Promise<IDispatcher | null> {
    return this.repository.findOne({
      where: { id },
    })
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

  async update(dispatcher: IDispatcher): Promise<IDispatcher> {
    return this.repository.save(dispatcher)
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete(id)
  }
}
