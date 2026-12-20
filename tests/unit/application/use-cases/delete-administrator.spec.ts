import { randomUUID } from 'node:crypto'
import { beforeEach, describe, expect, it } from 'vitest'
import { ResourceNotFoundError } from '@/application/errors/resource-not-found-error'
import { DeleteAdministratorUseCase } from '@/application/use-cases/delete-administrator'
import { InMemoryAdministratorRepository } from '../../../repositories/in-memory-administrator.repository'

describe('DeleteAdministratorUseCase', () => {
  let administratorRepository: InMemoryAdministratorRepository
  let sut: DeleteAdministratorUseCase

  beforeEach(() => {
    administratorRepository = new InMemoryAdministratorRepository()
    sut = new DeleteAdministratorUseCase(administratorRepository)
  })

  it('should delete an administrator', async () => {
    administratorRepository.items.push(
      {
        id: 'a1000000-0000-4000-8000-000000000001',
        name: 'Administrador QuimiPort',
        email: 'admin@quimiport.local',
        login: 'admin',
        password: 'hashed-password',
      },
      {
        id: 'a1000000-0000-4000-8000-000000000002',
        name: 'Segundo Administrador',
        email: 'segundo@quimiport.local',
        login: 'segundo',
        password: 'another-hash',
      },
    )

    await sut.handler('a1000000-0000-4000-8000-000000000002')

    expect(administratorRepository.items).toHaveLength(1)
    expect(administratorRepository.items[0]).toMatchObject({ login: 'admin' })
  })

  it('should throw ResourceNotFoundError when the administrator does not exist', async () => {
    await expect(sut.handler(randomUUID())).rejects.toBeInstanceOf(
      ResourceNotFoundError,
    )
  })
})
