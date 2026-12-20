import fastifyJwt from '@fastify/jwt'
import fastify from 'fastify'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { UserRole } from '@/domain/enums/user-role.enum'
import { authorizeRoles } from '@/interfaces/middlewares/authorize-roles'
import { validateJwt } from '@/interfaces/middlewares/validate-jwt'

describe('authorizeRoles', () => {
  const app = fastify()

  beforeAll(async () => {
    await app.register(fastifyJwt, { secret: 'test-secret' })
    app.addHook('onRequest', validateJwt)

    app.post(
      '/operator',
      { preHandler: authorizeRoles(UserRole.ADMINISTRATOR) },
      async () => ({ ok: true }),
    )

    await app.ready()
  })

  afterAll(async () => {
    await app.close()
  })

  it('allows an administrator', async () => {
    const token = app.jwt.sign({
      sub: 'a1000000-0000-4000-8000-000000000001',
      role: UserRole.ADMINISTRATOR,
    })

    const response = await app.inject({
      method: 'POST',
      url: '/operator',
      headers: { authorization: `Bearer ${token}` },
    })

    expect(response.statusCode).toBe(200)
    expect(response.json()).toEqual({ ok: true })
  })

  it('rejects another authenticated role', async () => {
    const token = app.jwt.sign({
      sub: 'b1000000-0000-4000-8000-000000000001',
      role: UserRole.OPERATOR,
    })

    const response = await app.inject({
      method: 'POST',
      url: '/operator',
      headers: { authorization: `Bearer ${token}` },
    })

    expect(response.statusCode).toBe(403)
    expect(response.json()).toEqual({ message: 'Forbidden' })
  })
})
