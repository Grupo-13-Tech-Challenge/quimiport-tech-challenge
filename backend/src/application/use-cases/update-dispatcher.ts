import { EmailAlreadyInUseError } from '@/application/errors/email-already-in-use-error'
import { ResourceNotFoundError } from '@/application/errors/resource-not-found-error'
import type { IDispatcher } from '@/domain/models/dispatcher.interface'
import type { IDispatcherRepository } from '@/domain/repositories/dispatcher.repository.interface'
import type { IPasswordHasher } from '@/domain/services/password-hasher'
import type { UpdateDispatcherDTO } from '@/interfaces/dtos/update-dispatcher.dto'

export type UpdatedDispatcher = Omit<IDispatcher, 'password'>

export class UpdateDispatcherUseCase {
  constructor(
    private dispatcherRepository: IDispatcherRepository,
    private passwordHasher: IPasswordHasher,
  ) {}

  async handler(
    id: string,
    data: UpdateDispatcherDTO,
  ): Promise<UpdatedDispatcher> {
    const dispatcher = await this.dispatcherRepository.findById(id)

    if (!dispatcher) throw new ResourceNotFoundError()

    const emailOwner = await this.dispatcherRepository.findByEmail(data.email)

    if (emailOwner && emailOwner.id !== id) throw new EmailAlreadyInUseError()

    const password = data.password
      ? await this.passwordHasher.hash(data.password)
      : dispatcher.password

    const updated = await this.dispatcherRepository.update({
      ...dispatcher,
      name: data.name,
      email: data.email,
      password,
      id,
      updatedAt: new Date(),
    })

    const { password: _password, ...dispatcherWithoutPassword } = updated

    return dispatcherWithoutPassword
  }
}
