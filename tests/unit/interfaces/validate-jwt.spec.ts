import fastifyJwt from '@fastify/jwt'
import fastify from 'fastify'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { UserRole } from '@/domain/enums/user-role.enum'
import { validateJwt } from '@/interfaces/middlewares/validate-jwt'

describe('validateJwt', () => {
  const app = fastify()

  beforeAll(async () => {
    await app.register(fastifyJwt, { secret: 'test-secret' })
    app.addHook('onRequest', validateJwt)

    app.get('/chemical-product', async () => ({ ok: true }))
    app.post('/administrator/authenticate', async () => ({ ok: true }))
    app.get('/docs', async () => ({ ok: true }))

    await app.ready()
  })

  afterAll(async () => {
    await app.close()
  })

  it('rejects a protected route without a token', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/chemical-product',
    })

    expect(response.statusCode).toBe(401)
    expect(response.json()).toEqual({ message: 'Unauthorized' })
  })

  it('rejects a protected route with an expired token', async () => {
    const token = app.jwt.sign(
      {
        sub: 'a1000000-0000-4000-8000-000000000001',
        role: UserRole.ADMINISTRATOR,
      },
      { expiresIn: -1 },
    )

    const response = await app.inject({
      method: 'GET',
      url: '/chemical-product',
      headers: { authorization: `Bearer ${token}` },
    })

    expect(response.statusCode).toBe(401)
    expect(response.json()).toEqual({ message: 'Unauthorized' })
  })

  it('rejects a protected route with an invalid token', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/chemical-product',
      headers: { authorization: 'Bearer not-a-token' },
    })

    expect(response.statusCode).toBe(401)
    expect(response.json()).toEqual({ message: 'Unauthorized' })
  })

  it('accepts a protected route with a valid token', async () => {
    const token = app.jwt.sign({
      sub: 'a1000000-0000-4000-8000-000000000001',
      role: UserRole.ADMINISTRATOR,
    })

    const response = await app.inject({
      method: 'GET',
      url: '/chemical-product',
      headers: { authorization: `Bearer ${token}` },
    })

    expect(response.statusCode).toBe(200)
    expect(response.json()).toEqual({ ok: true })
  })

  it('leaves authentication routes public', async () => {
    const response = await app.inject({
      method: 'POST',
      url: '/administrator/authenticate',
    })

    expect(response.statusCode).toBe(200)
  })

  it('leaves the documentation public', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/docs',
    })

    expect(response.statusCode).toBe(200)
  })
})
