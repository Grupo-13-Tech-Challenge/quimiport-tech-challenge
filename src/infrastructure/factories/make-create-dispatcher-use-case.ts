import { CreateDispatcherUseCase } from '@/application/use-cases/create-dispatcher'
import { BcryptPasswordHasher } from '@/infrastructure/auth/password'
import { DispatcherRepository } from '@/infrastructure/repositories/typeorm/dispatcher.repository'

export function makeCreateDispatcherUseCase() {
  const dispatcherRepository = new DispatcherRepository()
  const passwordHasher = new BcryptPasswordHasher()

  return new CreateDispatcherUseCase(dispatcherRepository, passwordHasher)
}
