import { env } from '@/env'
import fastifyJwt from '@fastify/jwt'
import type { FastifyInstance } from 'fastify'
import fp from 'fastify-plugin'

export const accessTokenExpiresIn = '30m'

export const jwt = fp(async function jwt(app: FastifyInstance) {
  await app.register(fastifyJwt, {
    secret: env.JWT_SECRET,
    sign: {
      expiresIn: accessTokenExpiresIn,
    },
  })
})
