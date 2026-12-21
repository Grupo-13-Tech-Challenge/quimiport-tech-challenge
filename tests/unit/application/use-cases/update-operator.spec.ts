import { randomUUID } from 'node:crypto'
import { beforeEach, describe, expect, it } from 'vitest'
import { EmailAlreadyInUseError } from '@/application/errors/email-already-in-use-error'
import { ResourceNotFoundError } from '@/application/errors/resource-not-found-error'
import { UpdateOperatorUseCase } from '@/application/use-cases/update-operator'
import {
  BcryptPasswordHasher,
  comparePassword,
  hashPassword,
} from '@/infrastructure/auth/password'
import { InMemoryOperatorRepository } from '../../../repositories/in-memory-operator.repository'

describe('UpdateOperatorUseCase', () => {
  let operatorRepository: InMemoryOperatorRepository
  let sut: UpdateOperatorUseCase

  beforeEach(() => {
    operatorRepository = new InMemoryOperatorRepository()
    sut = new UpdateOperatorUseCase(
      operatorRepository,
      new BcryptPasswordHasher(),
    )
  })

  it('should update the name and email and keep the current password', async () => {
    const password = await hashPassword('operador123')

    operatorRepository.items.push({
      id: 'b1000000-0000-4000-8000-000000000001',
      name: 'Operador QuimiPort',
      email: 'operador@quimiport.local',
      login: 'operador',
      password,
    })

    const result = await sut.handler('b1000000-0000-4000-8000-000000000001', {
      name: 'Operador Atualizado',
      email: 'atualizado@quimiport.local',
    })

    expect(result).toMatchObject({
      name: 'Operador Atualizado',
      email: 'atualizado@quimiport.local',
      login: 'operador',
    })
    expect(result).not.toHaveProperty('password')
    expect(operatorRepository.items[0]?.password).toBe(password)
  })

  it('should hash a new password when it is sent', async () => {
    const password = await hashPassword('operador123')

    operatorRepository.items.push({
      id: 'b1000000-0000-4000-8000-000000000001',
      name: 'Operador QuimiPort',
      email: 'operador@quimiport.local',
      login: 'operador',
      password,
    })

    await sut.handler('b1000000-0000-4000-8000-000000000001', {
      name: 'Operador QuimiPort',
      email: 'operador@quimiport.local',
      password: 'novaSenha123',
    })

    const storedPassword = operatorRepository.items[0]?.password ?? ''

    expect(storedPassword).not.toBe(password)
    await expect(comparePassword('novaSenha123', storedPassword)).resolves.toBe(
      true,
    )
  })

  it('should reject an email that belongs to another operator', async () => {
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

    await expect(
      sut.handler('b1000000-0000-4000-8000-000000000001', {
        name: 'Operador QuimiPort',
        email: 'segundo@quimiport.local',
      }),
    ).rejects.toBeInstanceOf(EmailAlreadyInUseError)
  })

  it('should throw ResourceNotFoundError when the operator does not exist', async () => {
    await expect(
      sut.handler(randomUUID(), {
        name: 'Operador QuimiPort',
        email: 'operador@quimiport.local',
      }),
    ).rejects.toBeInstanceOf(ResourceNotFoundError)
  })
})
