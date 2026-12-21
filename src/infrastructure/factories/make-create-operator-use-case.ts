import { CreateOperatorUseCase } from '@/application/use-cases/create-operator'
import { BcryptPasswordHasher } from '@/infrastructure/auth/password'
import { OperatorRepository } from '@/infrastructure/repositories/typeorm/operator.repository'

export function makeCreateOperatorUseCase() {
  const operatorRepository = new OperatorRepository()
  const passwordHasher = new BcryptPasswordHasher()

  return new CreateOperatorUseCase(operatorRepository, passwordHasher)
}
