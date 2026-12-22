import { randomUUID } from 'node:crypto'
import { beforeEach, describe, expect, it } from 'vitest'
import { EmailAlreadyInUseError } from '@/application/errors/email-already-in-use-error'
import { ResourceNotFoundError } from '@/application/errors/resource-not-found-error'
import { UpdateDispatcherUseCase } from '@/application/use-cases/update-dispatcher'
import {
  BcryptPasswordHasher,
  comparePassword,
  hashPassword,
} from '@/infrastructure/auth/password'
import { InMemoryDispatcherRepository } from '../../../repositories/in-memory-dispatcher.repository'

describe('UpdateDispatcherUseCase', () => {
  let dispatcherRepository: InMemoryDispatcherRepository
  let sut: UpdateDispatcherUseCase

  beforeEach(() => {
    dispatcherRepository = new InMemoryDispatcherRepository()
    sut = new UpdateDispatcherUseCase(
      dispatcherRepository,
      new BcryptPasswordHasher(),
    )
  })

  it('should update the name and email and keep the current password', async () => {
    const password = await hashPassword('despachante123')

    dispatcherRepository.items.push({
      id: 'c1000000-0000-4000-8000-000000000001',
      name: 'Despachante QuimiPort',
      email: 'despachante@quimiport.local',
      login: 'despachante',
      password,
    })

    const result = await sut.handler('c1000000-0000-4000-8000-000000000001', {
      name: 'Despachante Atualizado',
      email: 'atualizado@quimiport.local',
    })

    expect(result).toMatchObject({
      name: 'Despachante Atualizado',
      email: 'atualizado@quimiport.local',
      login: 'despachante',
    })
    expect(result).not.toHaveProperty('password')
    expect(dispatcherRepository.items[0]?.password).toBe(password)
  })

  it('should hash a new password when it is sent', async () => {
    const password = await hashPassword('despachante123')

    dispatcherRepository.items.push({
      id: 'c1000000-0000-4000-8000-000000000001',
      name: 'Despachante QuimiPort',
      email: 'despachante@quimiport.local',
      login: 'despachante',
      password,
    })

    await sut.handler('c1000000-0000-4000-8000-000000000001', {
      name: 'Despachante QuimiPort',
      email: 'despachante@quimiport.local',
      password: 'novaSenha123',
    })

    const storedPassword = dispatcherRepository.items[0]?.password ?? ''

    expect(storedPassword).not.toBe(password)
    await expect(comparePassword('novaSenha123', storedPassword)).resolves.toBe(
      true,
    )
  })

  it('should reject an email that belongs to another dispatcher', async () => {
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

    await expect(
      sut.handler('c1000000-0000-4000-8000-000000000001', {
        name: 'Despachante QuimiPort',
        email: 'segundo@quimiport.local',
      }),
    ).rejects.toBeInstanceOf(EmailAlreadyInUseError)
  })

  it('should throw ResourceNotFoundError when the dispatcher does not exist', async () => {
    await expect(
      sut.handler(randomUUID(), {
        name: 'Despachante QuimiPort',
        email: 'despachante@quimiport.local',
      }),
    ).rejects.toBeInstanceOf(ResourceNotFoundError)
  })
})
