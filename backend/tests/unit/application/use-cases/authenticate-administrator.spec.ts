import { beforeEach, describe, expect, it } from 'vitest'
import { InvalidCredentialsError } from '@/application/errors/invalid-credentials-error'
import { AuthenticateAdministratorUseCase } from '@/application/use-cases/authenticate-administrator'
import { UserRole } from '@/domain/enums/user-role.enum'
import {
  BcryptPasswordHasher,
  hashPassword,
} from '@/infrastructure/auth/password'
import { authenticateAdministratorBodySchema } from '@/interfaces/dtos/authenticate-administrator.dto'
import { InMemoryAdministratorRepository } from '../../../repositories/in-memory-administrator.repository'

describe('AuthenticateAdministratorUseCase', () => {
  let administratorRepository: InMemoryAdministratorRepository
  let sut: AuthenticateAdministratorUseCase

  beforeEach(() => {
    administratorRepository = new InMemoryAdministratorRepository()
    sut = new AuthenticateAdministratorUseCase(
      administratorRepository,
      new BcryptPasswordHasher(),
    )
  })

  it('should return the administrator id when the credentials match', async () => {
    const password = await hashPassword('admin123')

    administratorRepository.items.push({
      id: 'a1000000-0000-4000-8000-000000000001',
      name: 'Administrador QuimiPort',
      email: 'admin@quimiport.local',
      login: 'admin',
      password,
    })

    const result = await sut.handler('admin', 'admin123')

    expect(result).toEqual({
      id: 'a1000000-0000-4000-8000-000000000001',
      role: UserRole.ADMINISTRATOR,
    })
  })

  it('should reject an unknown login', async () => {
    await expect(sut.handler('missing', 'admin123')).rejects.toBeInstanceOf(
      InvalidCredentialsError,
    )
  })

  it('should reject a wrong password', async () => {
    administratorRepository.items.push({
      id: 'a1000000-0000-4000-8000-000000000001',
      name: 'Administrador QuimiPort',
      email: 'admin@quimiport.local',
      login: 'admin',
      password: await hashPassword('admin123'),
    })

    await expect(sut.handler('admin', 'wrong-password')).rejects.toBeInstanceOf(
      InvalidCredentialsError,
    )
  })

  it('should require login and password', () => {
    expect(
      authenticateAdministratorBodySchema.safeParse({
        login: '   ',
        password: '',
      }).success,
    ).toBe(false)
    expect(authenticateAdministratorBodySchema.safeParse({}).success).toBe(
      false,
    )
  })
})
