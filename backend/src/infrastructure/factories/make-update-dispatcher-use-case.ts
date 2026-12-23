import { UpdateDispatcherUseCase } from '@/application/use-cases/update-dispatcher'
import { BcryptPasswordHasher } from '@/infrastructure/auth/password'
import { DispatcherRepository } from '@/infrastructure/repositories/typeorm/dispatcher.repository'

export function makeUpdateDispatcherUseCase() {
  const dispatcherRepository = new DispatcherRepository()
  const passwordHasher = new BcryptPasswordHasher()

  return new UpdateDispatcherUseCase(dispatcherRepository, passwordHasher)
}
