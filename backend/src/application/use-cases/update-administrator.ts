import { EmailAlreadyInUseError } from '@/application/errors/email-already-in-use-error'
import { ResourceNotFoundError } from '@/application/errors/resource-not-found-error'
import type { IAdministrator } from '@/domain/models/administrator.interface'
import type { IAdministratorRepository } from '@/domain/repositories/administrator.repository.interface'
import type { UpdateAdministratorDTO } from '@/interfaces/dtos/update-administrator.dto'

export type UpdatedAdministrator = Omit<IAdministrator, 'password'>

export class UpdateAdministratorUseCase {
  constructor(private administratorRepository: IAdministratorRepository) {}

  async handler(
    id: string,
    data: UpdateAdministratorDTO,
  ): Promise<UpdatedAdministrator> {
    const administrator = await this.administratorRepository.findById(id)

    if (!administrator) throw new ResourceNotFoundError()

    const emailOwner = await this.administratorRepository.findByEmail(
      data.email,
    )

    if (emailOwner && emailOwner.id !== id) throw new EmailAlreadyInUseError()

    const updated = await this.administratorRepository.update({
      ...administrator,
      name: data.name,
      email: data.email,
      id,
      updatedAt: new Date(),
    })

    const { password: _password, ...administratorWithoutPassword } = updated

    return administratorWithoutPassword
  }
}
