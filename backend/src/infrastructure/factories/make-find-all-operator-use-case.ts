import { FindAllOperatorUseCase } from '@/application/use-cases/find-all-operator'
import { OperatorRepository } from '@/infrastructure/repositories/typeorm/operator.repository'

export function makeFindAllOperatorUseCase() {
  const operatorRepository = new OperatorRepository()

  return new FindAllOperatorUseCase(operatorRepository)
}
