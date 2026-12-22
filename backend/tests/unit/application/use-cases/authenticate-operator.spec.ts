import { beforeEach, describe, expect, it } from 'vitest'
import { InvalidCredentialsError } from '@/application/errors/invalid-credentials-error'
import { AuthenticateOperatorUseCase } from '@/application/use-cases/authenticate-operator'
import { UserRole } from '@/domain/enums/user-role.enum'
import {
  BcryptPasswordHasher,
  hashPassword,
} from '@/infrastructure/auth/password'
import { authenticateOperatorBodySchema } from '@/interfaces/dtos/authenticate-operator.dto'
import { InMemoryOperatorRepository } from '../../../repositories/in-memory-operator.repository'

describe('AuthenticateOperatorUseCase', () => {
  let operatorRepository: InMemoryOperatorRepository
  let sut: AuthenticateOperatorUseCase

  beforeEach(() => {
    operatorRepository = new InMemoryOperatorRepository()
    sut = new AuthenticateOperatorUseCase(
      operatorRepository,
      new BcryptPasswordHasher(),
    )
  })

  it('should return the operator id when the credentials match', async () => {
    const password = await hashPassword('operador123')

    operatorRepository.items.push({
      id: 'b1000000-0000-4000-8000-000000000001',
      name: 'Operador QuimiPort',
      email: 'operador@quimiport.local',
      login: 'operador',
      password,
    })

    const result = await sut.handler('operador', 'operador123')

    expect(result).toEqual({
      id: 'b1000000-0000-4000-8000-000000000001',
      role: UserRole.OPERATOR,
    })
  })

  it('should reject an unknown login', async () => {
    await expect(sut.handler('missing', 'operador123')).rejects.toBeInstanceOf(
      InvalidCredentialsError,
    )
  })

  it('should reject a wrong password', async () => {
    operatorRepository.items.push({
      id: 'b1000000-0000-4000-8000-000000000001',
      name: 'Operador QuimiPort',
      email: 'operador@quimiport.local',
      login: 'operador',
      password: await hashPassword('operador123'),
    })

    await expect(
      sut.handler('operador', 'wrong-password'),
    ).rejects.toBeInstanceOf(InvalidCredentialsError)
  })

  it('should require login and password', () => {
    expect(
      authenticateOperatorBodySchema.safeParse({
        login: '   ',
        password: '',
      }).success,
    ).toBe(false)
    expect(authenticateOperatorBodySchema.safeParse({}).success).toBe(false)
  })
})
