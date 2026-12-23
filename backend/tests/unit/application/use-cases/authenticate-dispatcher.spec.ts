import { beforeEach, describe, expect, it } from 'vitest'
import { InvalidCredentialsError } from '@/application/errors/invalid-credentials-error'
import { AuthenticateDispatcherUseCase } from '@/application/use-cases/authenticate-dispatcher'
import { UserRole } from '@/domain/enums/user-role.enum'
import {
  BcryptPasswordHasher,
  hashPassword,
} from '@/infrastructure/auth/password'
import { authenticateDispatcherBodySchema } from '@/interfaces/dtos/authenticate-dispatcher.dto'
import { InMemoryDispatcherRepository } from '../../../repositories/in-memory-dispatcher.repository'

describe('AuthenticateDispatcherUseCase', () => {
  let dispatcherRepository: InMemoryDispatcherRepository
  let sut: AuthenticateDispatcherUseCase

  beforeEach(() => {
    dispatcherRepository = new InMemoryDispatcherRepository()
    sut = new AuthenticateDispatcherUseCase(
      dispatcherRepository,
      new BcryptPasswordHasher(),
    )
  })

  it('should return the dispatcher id when the credentials match', async () => {
    const password = await hashPassword('despachante123')

    dispatcherRepository.items.push({
      id: 'c1000000-0000-4000-8000-000000000001',
      name: 'Despachante QuimiPort',
      email: 'despachante@quimiport.local',
      login: 'despachante',
      password,
    })

    const result = await sut.handler('despachante', 'despachante123')

    expect(result).toEqual({
      id: 'c1000000-0000-4000-8000-000000000001',
      role: UserRole.DISPATCHER,
    })
  })

  it('should reject an unknown login', async () => {
    await expect(
      sut.handler('missing', 'despachante123'),
    ).rejects.toBeInstanceOf(InvalidCredentialsError)
  })

  it('should reject a wrong password', async () => {
    dispatcherRepository.items.push({
      id: 'c1000000-0000-4000-8000-000000000001',
      name: 'Despachante QuimiPort',
      email: 'despachante@quimiport.local',
      login: 'despachante',
      password: await hashPassword('despachante123'),
    })

    await expect(
      sut.handler('despachante', 'wrong-password'),
    ).rejects.toBeInstanceOf(InvalidCredentialsError)
  })

  it('should require login and password', () => {
    expect(
      authenticateDispatcherBodySchema.safeParse({
        login: '   ',
        password: '',
      }).success,
    ).toBe(false)
    expect(authenticateDispatcherBodySchema.safeParse({}).success).toBe(false)
  })
})
