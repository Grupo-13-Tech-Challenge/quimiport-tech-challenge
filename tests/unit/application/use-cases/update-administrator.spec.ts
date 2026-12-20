import { randomUUID } from 'node:crypto'
import { beforeEach, describe, expect, it } from 'vitest'
import { EmailAlreadyInUseError } from '@/application/errors/email-already-in-use-error'
import { ResourceNotFoundError } from '@/application/errors/resource-not-found-error'
import { UpdateAdministratorUseCase } from '@/application/use-cases/update-administrator'
import { updateAdministratorBodySchema } from '@/interfaces/dtos/update-administrator.dto'
import { InMemoryAdministratorRepository } from '../../../repositories/in-memory-administrator.repository'

describe('UpdateAdministratorUseCase', () => {
  let administratorRepository: InMemoryAdministratorRepository
  let sut: UpdateAdministratorUseCase

  const administrator = {
    id: 'a1000000-0000-4000-8000-000000000001',
    name: 'Administrador QuimiPort',
    email: 'admin@quimiport.local',
    login: 'admin',
    password: 'hashed-password',
  }

  beforeEach(() => {
    administratorRepository = new InMemoryAdministratorRepository()
    sut = new UpdateAdministratorUseCase(administratorRepository)
  })

  it('should update the name and email without returning the password', async () => {
    administratorRepository.items.push(administrator)

    const data = updateAdministratorBodySchema.parse({
      name: '  Administrador Atualizado  ',
      email: '  atualizado@quimiport.local  ',
    })

    const result = await sut.handler(administrator.id, data)

    expect(result).toMatchObject({
      id: administrator.id,
      name: 'Administrador Atualizado',
      email: 'atualizado@quimiport.local',
      login: 'admin',
    })
    expect(result).not.toHaveProperty('password')
    expect(result.updatedAt).toBeInstanceOf(Date)
    expect(administratorRepository.items[0]).toMatchObject({
      login: 'admin',
      password: 'hashed-password',
      name: 'Administrador Atualizado',
      email: 'atualizado@quimiport.local',
    })
  })

  it('should keep the same email when it already belongs to the administrator', async () => {
    administratorRepository.items.push(administrator)

    const result = await sut.handler(administrator.id, {
      name: 'Administrador QuimiPort',
      email: 'admin@quimiport.local',
    })

    expect(result.email).toBe('admin@quimiport.local')
  })

  it('should reject an email that belongs to another administrator', async () => {
    administratorRepository.items.push(administrator, {
      id: 'a1000000-0000-4000-8000-000000000002',
      name: 'Segundo Administrador',
      email: 'segundo@quimiport.local',
      login: 'segundo',
      password: 'another-hash',
    })

    await expect(
      sut.handler(administrator.id, {
        name: 'Administrador QuimiPort',
        email: 'segundo@quimiport.local',
      }),
    ).rejects.toBeInstanceOf(EmailAlreadyInUseError)
  })

  it('should throw ResourceNotFoundError when the administrator does not exist', async () => {
    await expect(
      sut.handler(randomUUID(), {
        name: 'Administrador QuimiPort',
        email: 'admin@quimiport.local',
      }),
    ).rejects.toBeInstanceOf(ResourceNotFoundError)
  })

  it('should reject an empty name or an invalid email', () => {
    const result = updateAdministratorBodySchema.safeParse({
      name: '   ',
      email: 'nao-e-email',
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
        ]),
      )
    }
  })
})
