import { beforeEach, describe, expect, it } from 'vitest'
import { FindAllDispatcherUseCase } from '@/application/use-cases/find-all-dispatcher'
import { InMemoryDispatcherRepository } from '../../../repositories/in-memory-dispatcher.repository'

describe('FindAllDispatcherUseCase', () => {
  let dispatcherRepository: InMemoryDispatcherRepository
  let sut: FindAllDispatcherUseCase

  beforeEach(() => {
    dispatcherRepository = new InMemoryDispatcherRepository()
    sut = new FindAllDispatcherUseCase(dispatcherRepository)
  })

  it('should list dispatchers without the password', async () => {
    dispatcherRepository.items.push(
      {
        id: 'c1000000-0000-4000-8000-000000000001',
        name: 'Despachante QuimiPort',
        email: 'despachante@quimiport.local',
        login: 'despachante',
        password: 'hashed-password',
      },
      {
        id: 'c1000000-0000-4000-8000-000000000002',
        name: 'Segundo Despachante',
        email: 'segundo@quimiport.local',
        login: 'segundo',
        password: 'another-hash',
      },
    )

    const result = await sut.handler(1, 10)

    expect(result).toEqual([
      {
        id: 'c1000000-0000-4000-8000-000000000001',
        name: 'Despachante QuimiPort',
        email: 'despachante@quimiport.local',
        login: 'despachante',
      },
      {
        id: 'c1000000-0000-4000-8000-000000000002',
        name: 'Segundo Despachante',
        email: 'segundo@quimiport.local',
        login: 'segundo',
      },
    ])
  })

  it('should return an empty list when there are no dispatchers', async () => {
    const result = await sut.handler(1, 10)

    expect(result).toEqual([])
  })

  it('should paginate dispatchers', async () => {
    for (let index = 1; index <= 12; index++) {
      dispatcherRepository.items.push({
        id: `c1000000-0000-4000-8000-${String(index).padStart(12, '0')}`,
        name: `Despachante ${index}`,
        email: `despachante${index}@quimiport.local`,
        login: `despachante${index}`,
        password: 'hashed-password',
      })
    }

    const result = await sut.handler(2, 10)

    expect(result).toHaveLength(2)
    expect(result).toEqual([
      expect.objectContaining({ login: 'despachante11' }),
      expect.objectContaining({ login: 'despachante12' }),
    ])
  })

  it('should filter dispatchers by login', async () => {
    dispatcherRepository.items.push(
      {
        id: 'c1000000-0000-4000-8000-000000000001',
        name: 'Despachante QuimiPort',
        email: 'despachante@quimiport.local',
        login: 'despachante',
        password: 'hashed-password',
      },
      {
        id: 'c1000000-0000-4000-8000-000000000002',
        name: 'Segundo Despachante',
        email: 'segundo@quimiport.local',
        login: 'segundo',
        password: 'another-hash',
      },
    )

    const result = await sut.handler(1, 10, 'segundo')

    expect(result).toEqual([
      {
        id: 'c1000000-0000-4000-8000-000000000002',
        name: 'Segundo Despachante',
        email: 'segundo@quimiport.local',
        login: 'segundo',
      },
    ])
  })
})
