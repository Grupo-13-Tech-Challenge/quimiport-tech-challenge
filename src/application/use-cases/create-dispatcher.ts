import { EmailAlreadyInUseError } from '@/application/errors/email-already-in-use-error'
import { LoginAlreadyInUseError } from '@/application/errors/login-already-in-use-error'
import type { IDispatcher } from '@/domain/models/dispatcher.interface'
import type { IDispatcherRepository } from '@/domain/repositories/dispatcher.repository.interface'
import type { IPasswordHasher } from '@/domain/services/password-hasher'
import type { CreateDispatcherDTO } from '@/interfaces/dtos/create-dispatcher.dto'

export type CreatedDispatcher = Omit<IDispatcher, 'password'>

export class CreateDispatcherUseCase {
  constructor(
    private dispatcherRepository: IDispatcherRepository,
    private passwordHasher: IPasswordHasher,
  ) {}

  async handler(data: CreateDispatcherDTO): Promise<CreatedDispatcher> {
    const emailOwner = await this.dispatcherRepository.findByEmail(data.email)

    if (emailOwner) throw new EmailAlreadyInUseError()

    const loginOwner = await this.dispatcherRepository.findByLogin(data.login)

    if (loginOwner) throw new LoginAlreadyInUseError()

    const dispatcher = await this.dispatcherRepository.create({
      name: data.name,
      email: data.email,
      login: data.login,
      password: await this.passwordHasher.hash(data.password),
    })

    const { password: _password, ...dispatcherWithoutPassword } = dispatcher

    return dispatcherWithoutPassword
  }
}
