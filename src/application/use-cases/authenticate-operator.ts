import { InvalidCredentialsError } from '@/application/errors/invalid-credentials-error'
import { UserRole } from '@/domain/enums/user-role.enum'
import type { IOperatorRepository } from '@/domain/repositories/operator.repository.interface'
import type { IPasswordHasher } from '@/domain/services/password-hasher'

type AuthenticatedOperator = {
  id: string
  role: UserRole.OPERATOR
}

export class AuthenticateOperatorUseCase {
  constructor(
    private operatorRepository: IOperatorRepository,
    private passwordHasher: IPasswordHasher,
  ) {}

  async handler(
    login: string,
    password: string,
  ): Promise<AuthenticatedOperator> {
    const operator = await this.operatorRepository.findByLogin(login)
    const passwordMatches = operator
      ? await this.passwordHasher.compare(password, operator.password)
      : false

    if (!operator || !passwordMatches || !operator.id) {
      throw new InvalidCredentialsError()
    }

    return {
      id: operator.id,
      role: UserRole.OPERATOR,
    }
  }
}
