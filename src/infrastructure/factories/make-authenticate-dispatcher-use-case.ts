import { AuthenticateDispatcherUseCase } from '@/application/use-cases/authenticate-dispatcher'
import { BcryptPasswordHasher } from '@/infrastructure/auth/password'
import { DispatcherRepository } from '@/infrastructure/repositories/typeorm/dispatcher.repository'

export function makeAuthenticateDispatcherUseCase() {
  const dispatcherRepository = new DispatcherRepository()
  const passwordHasher = new BcryptPasswordHasher()

  return new AuthenticateDispatcherUseCase(dispatcherRepository, passwordHasher)
}
