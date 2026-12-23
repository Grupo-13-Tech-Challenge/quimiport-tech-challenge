import type { IOperator } from '@/domain/models/operator.interface'
import type { IOperatorRepository } from '@/domain/repositories/operator.repository.interface'
import { Operator } from '@/domain/entities/operator.entity'
import { appDataSource } from '@/infrastructure/database/typeorm'
import type { Repository } from 'typeorm'

export class OperatorRepository implements IOperatorRepository {
  private repository: Repository<Operator>

  constructor() {
    this.repository = appDataSource.getRepository(Operator)
  }

  findAll(page: number, limit: number, login?: string): Promise<IOperator[]> {
    return this.repository.find({
      where: login ? { login } : {},
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'ASC' },
    })
  }

  async findById(id: string): Promise<IOperator | null> {
    return this.repository.findOne({
      where: { id },
    })
  }

  async findByEmail(email: string): Promise<IOperator | null> {
    return this.repository.findOne({
      where: { email },
    })
  }

  async findByLogin(login: string): Promise<IOperator | null> {
    return this.repository.findOne({
      where: { login },
    })
  }

  async create(operator: IOperator): Promise<IOperator> {
    return this.repository.save(operator)
  }

  async update(operator: IOperator): Promise<IOperator> {
    return this.repository.save(operator)
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete(id)
  }
}
