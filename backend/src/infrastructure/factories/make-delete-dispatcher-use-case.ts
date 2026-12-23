import { DeleteDispatcherUseCase } from '@/application/use-cases/delete-dispatcher'
import { DispatcherRepository } from '@/infrastructure/repositories/typeorm/dispatcher.repository'

export function makeDeleteDispatcherUseCase() {
  const dispatcherRepository = new DispatcherRepository()

  return new DeleteDispatcherUseCase(dispatcherRepository)
}
