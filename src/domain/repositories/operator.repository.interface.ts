import type { IOperator } from '@/domain/models/operator.interface'

export interface IOperatorRepository {
  findByEmail(email: string): Promise<IOperator | null>
  findByLogin(login: string): Promise<IOperator | null>
  create(operator: IOperator): Promise<IOperator>
}
