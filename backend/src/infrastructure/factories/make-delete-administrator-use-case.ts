import { DeleteAdministratorUseCase } from '@/application/use-cases/delete-administrator'
import { AdministratorRepository } from '@/infrastructure/repositories/typeorm/administrator.repository'

export function makeDeleteAdministratorUseCase() {
  const administratorRepository = new AdministratorRepository()

  return new DeleteAdministratorUseCase(administratorRepository)
}
