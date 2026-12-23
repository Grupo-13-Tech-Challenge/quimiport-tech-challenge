import { UpdateAdministratorUseCase } from '@/application/use-cases/update-administrator'
import { AdministratorRepository } from '@/infrastructure/repositories/typeorm/administrator.repository'

export function makeUpdateAdministratorUseCase() {
  const administratorRepository = new AdministratorRepository()

  return new UpdateAdministratorUseCase(administratorRepository)
}
