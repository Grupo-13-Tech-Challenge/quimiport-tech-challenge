import { EmailAlreadyInUseError } from '@/application/errors/email-already-in-use-error'
import { ResourceNotFoundError } from '@/application/errors/resource-not-found-error'
import type { IOperator } from '@/domain/models/operator.interface'
import type { IOperatorRepository } from '@/domain/repositories/operator.repository.interface'
import type { IPasswordHasher } from '@/domain/services/password-hasher'
import type { UpdateOperatorDTO } from '@/interfaces/dtos/update-operator.dto'

export type UpdatedOperator = Omit<IOperator, 'password'>

export class UpdateOperatorUseCase {
  constructor(
    private operatorRepository: IOperatorRepository,
    private passwordHasher: IPasswordHasher,
  ) {}

  async handler(id: string, data: UpdateOperatorDTO): Promise<UpdatedOperator> {
    const operator = await this.operatorRepository.findById(id)

    if (!operator) throw new ResourceNotFoundError()

    const emailOwner = await this.operatorRepository.findByEmail(data.email)

    if (emailOwner && emailOwner.id !== id) throw new EmailAlreadyInUseError()

    const password = data.password
      ? await this.passwordHasher.hash(data.password)
      : operator.password

    const updated = await this.operatorRepository.update({
      ...operator,
      name: data.name,
      email: data.email,
      password,
      id,
      updatedAt: new Date(),
    })

    const { password: _password, ...operatorWithoutPassword } = updated

    return operatorWithoutPassword
  }
}
