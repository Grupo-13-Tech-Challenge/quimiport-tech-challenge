import { EmailAlreadyInUseError } from '@/application/errors/email-already-in-use-error'
import { LoginAlreadyInUseError } from '@/application/errors/login-already-in-use-error'
import type { IOperator } from '@/domain/models/operator.interface'
import type { IOperatorRepository } from '@/domain/repositories/operator.repository.interface'
import type { IPasswordHasher } from '@/domain/services/password-hasher'
import type { CreateOperatorDTO } from '@/interfaces/dtos/create-operator.dto'

export type CreatedOperator = Omit<IOperator, 'password'>

export class CreateOperatorUseCase {
  constructor(
    private operatorRepository: IOperatorRepository,
    private passwordHasher: IPasswordHasher,
  ) {}

  async handler(data: CreateOperatorDTO): Promise<CreatedOperator> {
    const emailOwner = await this.operatorRepository.findByEmail(data.email)

    if (emailOwner) throw new EmailAlreadyInUseError()

    const loginOwner = await this.operatorRepository.findByLogin(data.login)

    if (loginOwner) throw new LoginAlreadyInUseError()

    const operator = await this.operatorRepository.create({
      name: data.name,
      email: data.email,
      login: data.login,
      password: await this.passwordHasher.hash(data.password),
    })

    const { password: _password, ...operatorWithoutPassword } = operator

    return operatorWithoutPassword
  }
}
