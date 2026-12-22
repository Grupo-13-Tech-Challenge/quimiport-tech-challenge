import type { IOperator } from '@/domain/models/operator.interface'
import type { IOperatorRepository } from '@/domain/repositories/operator.repository.interface'

export type ListedOperator = Omit<IOperator, 'password'>

export class FindAllOperatorUseCase {
  constructor(private operatorRepository: IOperatorRepository) {}

  async handler(
    page: number,
    limit: number,
    login?: string,
  ): Promise<ListedOperator[]> {
    const operators = await this.operatorRepository.findAll(page, limit, login)

    return operators.map(({ password: _password, ...operator }) => operator)
  }
}
