import { AuthenticateAdministratorUseCase } from '@/application/use-cases/authenticate-administrator'
import { BcryptPasswordHasher } from '@/infrastructure/auth/password'
import { AdministratorRepository } from '@/infrastructure/repositories/typeorm/administrator.repository'

export function makeAuthenticateAdministratorUseCase() {
  const repository = new AdministratorRepository()
  const passwordHasher = new BcryptPasswordHasher()

  return new AuthenticateAdministratorUseCase(repository, passwordHasher)
}
