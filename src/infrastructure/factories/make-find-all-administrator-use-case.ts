import { FindAllAdministratorUseCase } from '@/application/use-cases/find-all-administrator'
import { AdministratorRepository } from '@/infrastructure/repositories/typeorm/administrator.repository'

export function makeFindAllAdministratorUseCase() {
  const administratorRepository = new AdministratorRepository()

  return new FindAllAdministratorUseCase(administratorRepository)
}
