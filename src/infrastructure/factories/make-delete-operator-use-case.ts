import { DeleteOperatorUseCase } from '@/application/use-cases/delete-operator'
import { OperatorRepository } from '@/infrastructure/repositories/typeorm/operator.repository'

export function makeDeleteOperatorUseCase() {
  const operatorRepository = new OperatorRepository()

  return new DeleteOperatorUseCase(operatorRepository)
}
