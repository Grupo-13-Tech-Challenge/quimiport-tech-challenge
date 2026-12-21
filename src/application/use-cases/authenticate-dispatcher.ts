import { InvalidCredentialsError } from '@/application/errors/invalid-credentials-error'
import { UserRole } from '@/domain/enums/user-role.enum'
import type { IDispatcherRepository } from '@/domain/repositories/dispatcher.repository.interface'
import type { IPasswordHasher } from '@/domain/services/password-hasher'

type AuthenticatedDispatcher = {
  id: string
  role: UserRole.DISPATCHER
}

export class AuthenticateDispatcherUseCase {
  constructor(
    private dispatcherRepository: IDispatcherRepository,
    private passwordHasher: IPasswordHasher,
  ) {}

  async handler(
    login: string,
    password: string,
  ): Promise<AuthenticatedDispatcher> {
    const dispatcher = await this.dispatcherRepository.findByLogin(login)
    const passwordMatches = dispatcher
      ? await this.passwordHasher.compare(password, dispatcher.password)
      : false

    if (!dispatcher || !passwordMatches || !dispatcher.id) {
      throw new InvalidCredentialsError()
    }

    return {
      id: dispatcher.id,
      role: UserRole.DISPATCHER,
    }
  }
}
