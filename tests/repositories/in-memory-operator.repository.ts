import { randomUUID } from 'node:crypto'
import type { IOperator } from '@/domain/models/operator.interface'
import type { IOperatorRepository } from '@/domain/repositories/operator.repository.interface'

export class InMemoryOperatorRepository implements IOperatorRepository {
  public items: IOperator[] = []

  async findAll(
    page: number,
    limit: number,
    login?: string,
  ): Promise<IOperator[]> {
    const operators = login
      ? this.items.filter((item) => item.login === login)
      : this.items

    return operators.slice((page - 1) * limit, page * limit)
  }

  async findById(id: string): Promise<IOperator | null> {
    return this.items.find((item) => item.id === id) ?? null
  }

  async findByEmail(email: string): Promise<IOperator | null> {
    return this.items.find((item) => item.email === email) ?? null
  }

  async findByLogin(login: string): Promise<IOperator | null> {
    return this.items.find((item) => item.login === login) ?? null
  }

  async create(operator: IOperator): Promise<IOperator> {
    const created: IOperator = {
      ...operator,
      id: operator.id ?? randomUUID(),
    }

    this.items.push(created)

    return created
  }

  async update(operator: IOperator): Promise<IOperator> {
    const index = this.items.findIndex((item) => item.id === operator.id)

    this.items[index] = operator

    return operator
  }

  async delete(id: string): Promise<void> {
    this.items = this.items.filter((item) => item.id !== id)
  }
}
