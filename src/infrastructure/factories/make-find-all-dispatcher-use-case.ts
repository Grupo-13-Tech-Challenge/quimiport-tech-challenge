import { FindAllDispatcherUseCase } from '@/application/use-cases/find-all-dispatcher'
import { DispatcherRepository } from '@/infrastructure/repositories/typeorm/dispatcher.repository'

export function makeFindAllDispatcherUseCase() {
  const dispatcherRepository = new DispatcherRepository()

  return new FindAllDispatcherUseCase(dispatcherRepository)
}
