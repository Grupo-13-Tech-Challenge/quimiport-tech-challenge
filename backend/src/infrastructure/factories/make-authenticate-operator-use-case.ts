import { AuthenticateOperatorUseCase } from '@/application/use-cases/authenticate-operator'
import { BcryptPasswordHasher } from '@/infrastructure/auth/password'
import { OperatorRepository } from '@/infrastructure/repositories/typeorm/operator.repository'

export function makeAuthenticateOperatorUseCase() {
  const operatorRepository = new OperatorRepository()
  const passwordHasher = new BcryptPasswordHasher()

  return new AuthenticateOperatorUseCase(operatorRepository, passwordHasher)
}
