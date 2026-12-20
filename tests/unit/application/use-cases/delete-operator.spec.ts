import { randomUUID } from 'node:crypto'
import { beforeEach, describe, expect, it } from 'vitest'
import { ResourceNotFoundError } from '@/application/errors/resource-not-found-error'
import { DeleteOperatorUseCase } from '@/application/use-cases/delete-operator'
import { InMemoryOperatorRepository } from '../../../repositories/in-memory-operator.repository'

describe('DeleteOperatorUseCase', () => {
  let operatorRepository: InMemoryOperatorRepository
  let sut: DeleteOperatorUseCase

  beforeEach(() => {
    operatorRepository = new InMemoryOperatorRepository()
    sut = new DeleteOperatorUseCase(operatorRepository)
  })

  it('should delete an operator', async () => {
    operatorRepository.items.push(
      {
        id: 'b1000000-0000-4000-8000-000000000001',
        name: 'Operador QuimiPort',
        email: 'operador@quimiport.local',
        login: 'operador',
        password: 'hashed-password',
      },
      {
        id: 'b1000000-0000-4000-8000-000000000002',
        name: 'Segundo Operador',
        email: 'segundo@quimiport.local',
        login: 'segundo',
        password: 'another-hash',
      },
    )

    await sut.handler('b1000000-0000-4000-8000-000000000002')

    expect(operatorRepository.items).toHaveLength(1)
    expect(operatorRepository.items[0]).toMatchObject({ login: 'operador' })
  })

  it('should throw ResourceNotFoundError when the operator does not exist', async () => {
    await expect(sut.handler(randomUUID())).rejects.toBeInstanceOf(
      ResourceNotFoundError,
    )
  })
})
