import { beforeEach, describe, expect, it } from 'vitest'
import { FindAllOperatorUseCase } from '@/application/use-cases/find-all-operator'
import { InMemoryOperatorRepository } from '../../../repositories/in-memory-operator.repository'

describe('FindAllOperatorUseCase', () => {
  let operatorRepository: InMemoryOperatorRepository
  let sut: FindAllOperatorUseCase

  beforeEach(() => {
    operatorRepository = new InMemoryOperatorRepository()
    sut = new FindAllOperatorUseCase(operatorRepository)
  })

  it('should list operators without the password', async () => {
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

    const result = await sut.handler(1, 10)

    expect(result).toEqual([
      {
        id: 'b1000000-0000-4000-8000-000000000001',
        name: 'Operador QuimiPort',
        email: 'operador@quimiport.local',
        login: 'operador',
      },
      {
        id: 'b1000000-0000-4000-8000-000000000002',
        name: 'Segundo Operador',
        email: 'segundo@quimiport.local',
        login: 'segundo',
      },
    ])
  })

  it('should return an empty list when there are no operators', async () => {
    const result = await sut.handler(1, 10)

    expect(result).toEqual([])
  })

  it('should paginate operators', async () => {
    for (let index = 1; index <= 12; index++) {
      operatorRepository.items.push({
        id: `b1000000-0000-4000-8000-${String(index).padStart(12, '0')}`,
        name: `Operador ${index}`,
        email: `operador${index}@quimiport.local`,
        login: `operador${index}`,
        password: 'hashed-password',
      })
    }

    const result = await sut.handler(2, 10)

    expect(result).toHaveLength(2)
    expect(result).toEqual([
      expect.objectContaining({ login: 'operador11' }),
      expect.objectContaining({ login: 'operador12' }),
    ])
  })

  it('should filter operators by login', async () => {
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

    const result = await sut.handler(1, 10, 'segundo')

    expect(result).toEqual([
      {
        id: 'b1000000-0000-4000-8000-000000000002',
        name: 'Segundo Operador',
        email: 'segundo@quimiport.local',
        login: 'segundo',
      },
    ])
  })
})
