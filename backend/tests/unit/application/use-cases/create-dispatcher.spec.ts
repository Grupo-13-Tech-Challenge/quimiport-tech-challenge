import { beforeEach, describe, expect, it } from 'vitest'
import { EmailAlreadyInUseError } from '@/application/errors/email-already-in-use-error'
import { LoginAlreadyInUseError } from '@/application/errors/login-already-in-use-error'
import { CreateDispatcherUseCase } from '@/application/use-cases/create-dispatcher'
import {
  BcryptPasswordHasher,
  comparePassword,
} from '@/infrastructure/auth/password'
import { createDispatcherBodySchema } from '@/interfaces/dtos/create-dispatcher.dto'
import { InMemoryDispatcherRepository } from '../../../repositories/in-memory-dispatcher.repository'

describe('CreateDispatcherUseCase', () => {
  let dispatcherRepository: InMemoryDispatcherRepository
  let sut: CreateDispatcherUseCase

  const dispatcher = {
    name: 'Despachante QuimiPort',
    email: 'despachante@quimiport.local',
    login: 'despachante',
    password: 'despachante123',
  }

  beforeEach(() => {
    dispatcherRepository = new InMemoryDispatcherRepository()
    sut = new CreateDispatcherUseCase(
      dispatcherRepository,
      new BcryptPasswordHasher(),
    )
  })

  it('should create a dispatcher with a hashed password and without returning it', async () => {
    const data = createDispatcherBodySchema.parse(dispatcher)

    const result = await sut.handler(data)

    expect(result).toMatchObject({
      name: dispatcher.name,
      email: dispatcher.email,
      login: dispatcher.login,
    })
    expect(result).not.toHaveProperty('password')
    expect(dispatcherRepository.items[0]?.password).not.toBe(
      dispatcher.password,
    )
    await expect(
      comparePassword(
        dispatcher.password,
        dispatcherRepository.items[0]?.password ?? '',
      ),
    ).resolves.toBe(true)
  })

  it('should reject an email that is already in use', async () => {
    dispatcherRepository.items.push({
      ...dispatcher,
      id: 'c1000000-0000-4000-8000-000000000001',
      password: 'hashed-password',
    })

    await expect(
      sut.handler({
        ...dispatcher,
        login: 'outro',
      }),
    ).rejects.toBeInstanceOf(EmailAlreadyInUseError)
  })

  it('should reject a login that is already in use', async () => {
    dispatcherRepository.items.push({
      ...dispatcher,
      id: 'c1000000-0000-4000-8000-000000000001',
      password: 'hashed-password',
    })

    await expect(
      sut.handler({
        ...dispatcher,
        email: 'outro@quimiport.local',
      }),
    ).rejects.toBeInstanceOf(LoginAlreadyInUseError)
  })

  it('should reject an empty name, login, or password and an invalid email', () => {
    const result = createDispatcherBodySchema.safeParse({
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
