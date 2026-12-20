import { beforeEach, describe, expect, it } from 'vitest'
import { EmailAlreadyInUseError } from '@/application/errors/email-already-in-use-error'
import { LoginAlreadyInUseError } from '@/application/errors/login-already-in-use-error'
import { CreateOperatorUseCase } from '@/application/use-cases/create-operator'
import {
  BcryptPasswordHasher,
  comparePassword,
} from '@/infrastructure/auth/password'
import { createOperatorBodySchema } from '@/interfaces/dtos/create-operator.dto'
import { InMemoryOperatorRepository } from '../../../repositories/in-memory-operator.repository'

describe('CreateOperatorUseCase', () => {
  let operatorRepository: InMemoryOperatorRepository
  let sut: CreateOperatorUseCase

  const operator = {
    name: 'Operador QuimiPort',
    email: 'operador@quimiport.local',
    login: 'operador',
    password: 'operador123',
  }

  beforeEach(() => {
    operatorRepository = new InMemoryOperatorRepository()
    sut = new CreateOperatorUseCase(
      operatorRepository,
      new BcryptPasswordHasher(),
    )
  })

  it('should create an operator with a hashed password and without returning it', async () => {
    const data = createOperatorBodySchema.parse(operator)

    const result = await sut.handler(data)

    expect(result).toMatchObject({
      name: operator.name,
      email: operator.email,
      login: operator.login,
    })
    expect(result).not.toHaveProperty('password')
    expect(operatorRepository.items[0]?.password).not.toBe(operator.password)
    await expect(
      comparePassword(
        operator.password,
        operatorRepository.items[0]?.password ?? '',
      ),
    ).resolves.toBe(true)
  })

  it('should reject an email that is already in use', async () => {
    operatorRepository.items.push({
      ...operator,
      id: 'b1000000-0000-4000-8000-000000000001',
      password: 'hashed-password',
    })

    await expect(
      sut.handler({
        ...operator,
        login: 'outro',
      }),
    ).rejects.toBeInstanceOf(EmailAlreadyInUseError)
  })

  it('should reject a login that is already in use', async () => {
    operatorRepository.items.push({
      ...operator,
      id: 'b1000000-0000-4000-8000-000000000001',
      password: 'hashed-password',
    })

    await expect(
      sut.handler({
        ...operator,
        email: 'outro@quimiport.local',
      }),
    ).rejects.toBeInstanceOf(LoginAlreadyInUseError)
  })

  it('should reject an empty name, login, or password and an invalid email', () => {
    const result = createOperatorBodySchema.safeParse({
      name: '   ',
      email: 'nao-e-email',
      login: '   ',
      password: '',
    })

    expect(result.success).toBe(false)

    if (!result.success) {
      expect(result.error.issues).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            path: ['name'],
            message: 'Name is required',
          }),
          expect.objectContaining({
            path: ['email'],
            message: 'Email must be valid',
          }),
          expect.objectContaining({
            path: ['login'],
            message: 'Login is required',
          }),
          expect.objectContaining({
            path: ['password'],
            message: 'Password is required',
          }),
        ]),
      )
    }
  })
})
