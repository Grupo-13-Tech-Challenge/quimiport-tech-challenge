import { beforeEach, describe, expect, it } from 'vitest'
import { FindAllAdministratorUseCase } from '@/application/use-cases/find-all-administrator'
import { InMemoryAdministratorRepository } from '../../../repositories/in-memory-administrator.repository'

describe('FindAllAdministratorUseCase', () => {
  let administratorRepository: InMemoryAdministratorRepository
  let sut: FindAllAdministratorUseCase

  beforeEach(() => {
    administratorRepository = new InMemoryAdministratorRepository()
    sut = new FindAllAdministratorUseCase(administratorRepository)
  })

  it('should list administrators without the password', async () => {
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

    const result = await sut.handler(1, 10)

    expect(result).toEqual([
      {
        id: 'a1000000-0000-4000-8000-000000000001',
        name: 'Administrador QuimiPort',
        email: 'admin@quimiport.local',
        login: 'admin',
      },
      {
        id: 'a1000000-0000-4000-8000-000000000002',
        name: 'Segundo Administrador',
        email: 'segundo@quimiport.local',
        login: 'segundo',
      },
    ])
    expect(result).not.toEqual(
      expect.arrayContaining([
        expect.objectContaining({ password: expect.anything() }),
      ]),
    )
  })

  it('should return an empty list when there are no administrators', async () => {
    const result = await sut.handler(1, 10)

    expect(result).toEqual([])
  })

  it('should paginate administrators', async () => {
    for (let index = 1; index <= 12; index++) {
      administratorRepository.items.push({
        id: `a1000000-0000-4000-8000-${String(index).padStart(12, '0')}`,
        name: `Administrador ${index}`,
        email: `admin${index}@quimiport.local`,
        login: `admin${index}`,
        password: 'hashed-password',
      })
    }

    const result = await sut.handler(2, 10)

    expect(result).toHaveLength(2)
    expect(result).toEqual([
      expect.objectContaining({ login: 'admin11' }),
      expect.objectContaining({ login: 'admin12' }),
    ])
  })
})
