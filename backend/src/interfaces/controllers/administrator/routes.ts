import {
  administratorIdValidationErrorResponseSchema,
  administratorListResponseSchema,
  administratorResponseSchema,
} from '@/interfaces/dtos/administrator.dto'
import { UserRole } from '@/domain/enums/user-role.enum'
import {
  emailAlreadyInUseResponseSchema,
  forbiddenResponseSchema,
  internalErrorResponseSchema,
  invalidCredentialsResponseSchema,
  notFoundErrorResponseSchema,
  unauthorizedResponseSchema,
} from '@/interfaces/dtos/api-response.dto'
import {
  accessTokenResponseSchema,
  authenticateAdministratorBodySchema,
  authenticationValidationErrorResponseSchema,
} from '@/interfaces/dtos/authenticate-administrator.dto'
import {
  idParamSchema,
  paginationQuerySchema,
} from '@/interfaces/dtos/http.dto'
import { authorizeRoles } from '@/interfaces/middlewares/authorize-roles'
import {
  updateAdministratorBodySchema,
  updateAdministratorValidationErrorResponseSchema,
} from '@/interfaces/dtos/update-administrator.dto'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import type { FastifyInstance } from 'fastify'
import { z } from 'zod'
import { authenticate } from './authenticate'
import { findAllAdministrator } from './find-all'
import { deleteAdministrator } from './delete'
import { updateAdministrator } from './update'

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

  routes.put(
    '/administrator/:id',
    {
      preHandler: authorizeRoles(UserRole.ADMINISTRATOR),
      schema: {
        tags: ['administrator'],
        summary: 'Update an administrator',
        description:
          'Updates the administrator name and email. Login and password stay unchanged, and the password is never returned. Only an administrator can update an administrator. An invalid id responds with 400. An unknown id responds with 404. An email already used by another administrator responds with 409. A missing or invalid token responds with 401. Another authenticated role responds with 403.',
        params: idParamSchema,
        body: updateAdministratorBodySchema,
        response: {
          200: administratorResponseSchema,
          400: updateAdministratorValidationErrorResponseSchema,
          401: unauthorizedResponseSchema,
          403: forbiddenResponseSchema,
          404: notFoundErrorResponseSchema,
          409: emailAlreadyInUseResponseSchema,
          500: internalErrorResponseSchema,
        },
      },
    },
    updateAdministrator,
  )

  routes.delete(
    '/administrator/:id',
    {
      preHandler: authorizeRoles(UserRole.ADMINISTRATOR),
      schema: {
        tags: ['administrator'],
        summary: 'Delete an administrator',
        description:
          'Deletes an administrator. Only an administrator can delete an administrator. An invalid id responds with 400. An unknown id responds with 404. A missing or invalid token responds with 401. Another authenticated role responds with 403.',
        params: idParamSchema,
        response: {
          204: z.null(),
          400: administratorIdValidationErrorResponseSchema,
          401: unauthorizedResponseSchema,
          403: forbiddenResponseSchema,
          404: notFoundErrorResponseSchema,
          500: internalErrorResponseSchema,
        },
      },
    },
    deleteAdministrator,
  )
}
