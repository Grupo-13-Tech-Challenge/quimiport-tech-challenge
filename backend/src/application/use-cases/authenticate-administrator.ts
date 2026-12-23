import { InvalidCredentialsError } from '@/application/errors/invalid-credentials-error'
import { UserRole } from '@/domain/enums/user-role.enum'
import type { IAdministratorRepository } from '@/domain/repositories/administrator.repository.interface'
import type { IPasswordHasher } from '@/domain/services/password-hasher'

type AuthenticatedAdministrator = {
  id: string
  role: UserRole.ADMINISTRATOR
}

export class AuthenticateAdministratorUseCase {
  constructor(
    private administratorRepository: IAdministratorRepository,
    private passwordHasher: IPasswordHasher,
  ) {}

  async handler(
    login: string,
    password: string,
  ): Promise<AuthenticatedAdministrator> {
    const administrator = await this.administratorRepository.findByLogin(login)
    const passwordMatches = administrator
      ? await this.passwordHasher.compare(password, administrator.password)
      : false

    if (!administrator || !passwordMatches || !administrator.id) {
      throw new InvalidCredentialsError()
    }

    return {
      id: administrator.id,
      role: UserRole.ADMINISTRATOR,
    }
  }
}
