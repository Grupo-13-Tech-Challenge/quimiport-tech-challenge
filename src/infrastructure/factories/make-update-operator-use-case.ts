import { UpdateOperatorUseCase } from '@/application/use-cases/update-operator'
import { BcryptPasswordHasher } from '@/infrastructure/auth/password'
import { OperatorRepository } from '@/infrastructure/repositories/typeorm/operator.repository'

export function makeUpdateOperatorUseCase() {
  const operatorRepository = new OperatorRepository()
  const passwordHasher = new BcryptPasswordHasher()

  return new UpdateOperatorUseCase(operatorRepository, passwordHasher)
}
