import {
  internalErrorResponseSchema,
  invalidCredentialsResponseSchema,
} from '@/interfaces/dtos/api-response.dto'
import {
  accessTokenResponseSchema,
  authenticateAdministratorBodySchema,
  authenticationValidationErrorResponseSchema,
} from '@/interfaces/dtos/authenticate-administrator.dto'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import type { FastifyInstance } from 'fastify'
import { authenticate } from './authenticate'

export async function administrator(app: FastifyInstance) {
  const routes = app.withTypeProvider<ZodTypeProvider>()

  routes.post(
    '/administrator/authenticate',
    {
      schema: {
        tags: ['administrator'],
        summary: 'Authenticate an administrator',
        description:
          'Checks the login and password of an administrator created by the seed. The response contains an access token and never returns the password. Invalid credentials respond with 401.',
        body: authenticateAdministratorBodySchema,
        response: {
          200: accessTokenResponseSchema,
          400: authenticationValidationErrorResponseSchema,
          401: invalidCredentialsResponseSchema,
          500: internalErrorResponseSchema,
        },
      },
    },
    authenticate,
  )
}
