import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'
import fastify from 'fastify'
import { UserRole } from '@/domain/enums/user-role.enum'
import { jwt } from '@/interfaces/plugins/jwt'

vi.mock('@/env', () => ({
  env: {
    JWT_SECRET: 'test-secret',
  },
}))

describe('jwt plugin', () => {
  const app = fastify()

  beforeAll(async () => {
    await app.register(jwt)
    await app.ready()
  })

  afterAll(async () => {
    await app.close()
  })

  it('signs an access token that expires in 30 minutes', () => {
    const token = app.jwt.sign({
      sub: 'a1000000-0000-4000-8000-000000000001',
      role: UserRole.ADMINISTRATOR,
    })
    const payload = app.jwt.decode<{ iat: number; exp: number }>(token)

    expect(payload?.exp).toBe((payload?.iat ?? 0) + 30 * 60)
  })
})
