import type { IOperator } from '@/domain/models/operator.interface'

export interface IOperatorRepository {
  findAll(page: number, limit: number, login?: string): Promise<IOperator[]>
  findById(id: string): Promise<IOperator | null>
  findByEmail(email: string): Promise<IOperator | null>
  findByLogin(login: string): Promise<IOperator | null>
  create(operator: IOperator): Promise<IOperator>
  update(operator: IOperator): Promise<IOperator>
  delete(id: string): Promise<void>
}
