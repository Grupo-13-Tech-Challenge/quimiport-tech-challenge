import { administratorListResponseSchema } from '@/interfaces/dtos/administrator.dto'
import {
  internalErrorResponseSchema,
  invalidCredentialsResponseSchema,
  unauthorizedResponseSchema,
} from '@/interfaces/dtos/api-response.dto'
import {
  accessTokenResponseSchema,
  authenticateAdministratorBodySchema,
  authenticationValidationErrorResponseSchema,
} from '@/interfaces/dtos/authenticate-administrator.dto'
import { paginationQuerySchema } from '@/interfaces/dtos/http.dto'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import type { FastifyInstance } from 'fastify'
import { authenticate } from './authenticate'
import { findAllAdministrator } from './find-all'

export async function administrator(app: FastifyInstance) {
  const routes = app.withTypeProvider<ZodTypeProvider>()

  routes.post(
    '/administrator/authenticate',
    {
      schema: {
        tags: ['administrator'],
        summary: 'Authenticate an administrator',
        description:
          'Checks the login and password of an administrator created by the seed. The response contains an access token that expires in 30 minutes and never returns the password. Invalid credentials respond with 401.',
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

  routes.get(
    '/administrator',
    {
      schema: {
        tags: ['administrator'],
        summary: 'List administrators',
        description:
          'Returns a page of administrators. page defaults to 1 and limit defaults to 10. The password is never returned. A missing or invalid token responds with 401.',
        querystring: paginationQuerySchema,
        response: {
          200: administratorListResponseSchema,
          401: unauthorizedResponseSchema,
          500: internalErrorResponseSchema,
        },
      },
    },
    findAllAdministrator,
  )
}
