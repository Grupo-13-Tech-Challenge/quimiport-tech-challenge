import { randomUUID } from 'node:crypto'
import { beforeEach, describe, expect, it } from 'vitest'
import { ResourceNotFoundError } from '@/application/errors/resource-not-found-error'
import { DeleteDispatcherUseCase } from '@/application/use-cases/delete-dispatcher'
import { InMemoryDispatcherRepository } from '../../../repositories/in-memory-dispatcher.repository'

describe('DeleteDispatcherUseCase', () => {
  let dispatcherRepository: InMemoryDispatcherRepository
  let sut: DeleteDispatcherUseCase

  beforeEach(() => {
    dispatcherRepository = new InMemoryDispatcherRepository()
    sut = new DeleteDispatcherUseCase(dispatcherRepository)
  })

  it('should delete a dispatcher', async () => {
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

    await sut.handler('c1000000-0000-4000-8000-000000000002')

    expect(dispatcherRepository.items).toHaveLength(1)
    expect(dispatcherRepository.items[0]).toMatchObject({
      login: 'despachante',
    })
  })

  it('should throw ResourceNotFoundError when the dispatcher does not exist', async () => {
    await expect(sut.handler(randomUUID())).rejects.toBeInstanceOf(
      ResourceNotFoundError,
    )
  })
})
