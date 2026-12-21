import {
  dispatcherConflictResponseSchema,
  emailAlreadyInUseResponseSchema,
  forbiddenResponseSchema,
  internalErrorResponseSchema,
  invalidCredentialsResponseSchema,
  notFoundErrorResponseSchema,
  unauthorizedResponseSchema,
} from '@/interfaces/dtos/api-response.dto'
import {
  accessTokenResponseSchema,
  authenticationValidationErrorResponseSchema,
} from '@/interfaces/dtos/authenticate-administrator.dto'
import { authenticateDispatcherBodySchema } from '@/interfaces/dtos/authenticate-dispatcher.dto'
import {
  createDispatcherBodySchema,
  createDispatcherValidationErrorResponseSchema,
} from '@/interfaces/dtos/create-dispatcher.dto'
import {
  dispatcherIdValidationErrorResponseSchema,
  dispatcherListQuerySchema,
  dispatcherListResponseSchema,
  dispatcherResponseSchema,
} from '@/interfaces/dtos/dispatcher.dto'
import { idParamSchema } from '@/interfaces/dtos/http.dto'
import {
  updateDispatcherBodySchema,
  updateDispatcherValidationErrorResponseSchema,
} from '@/interfaces/dtos/update-dispatcher.dto'
import { UserRole } from '@/domain/enums/user-role.enum'
import { authorizeRoles } from '@/interfaces/middlewares/authorize-roles'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import type { FastifyInstance } from 'fastify'
import { z } from 'zod'
import { authenticateDispatcher } from './authenticate'
import { createDispatcher } from './create'
import { deleteDispatcher } from './delete'
import { findAllDispatcher } from './find-all'
import { updateDispatcher } from './update'

export async function dispatcher(app: FastifyInstance) {
  const routes = app.withTypeProvider<ZodTypeProvider>()

  routes.post(
    '/dispatcher',
    {
      preHandler: authorizeRoles(UserRole.ADMINISTRATOR, UserRole.OPERATOR),
      schema: {
        tags: ['dispatcher'],
        summary: 'Create a dispatcher',
        description:
          'Creates a dispatcher. An administrator or an operator can register a dispatcher. The password is stored as a hash and never returned. A missing or invalid token responds with 401. A dispatcher responds with 403. An email or login already in use responds with 409.',
        body: createDispatcherBodySchema,
        response: {
          201: dispatcherResponseSchema,
          400: createDispatcherValidationErrorResponseSchema,
          401: unauthorizedResponseSchema,
          403: forbiddenResponseSchema,
          409: dispatcherConflictResponseSchema,
          500: internalErrorResponseSchema,
        },
      },
    },
    createDispatcher,
  )

  routes.get(
    '/dispatcher',
    {
      schema: {
        tags: ['dispatcher'],
        summary: 'List dispatchers',
        description:
          'Returns a page of dispatchers. page defaults to 1 and limit defaults to 10. login filters by the exact dispatcher login. The password is never returned. A missing or invalid token responds with 401.',
        querystring: dispatcherListQuerySchema,
        response: {
          200: dispatcherListResponseSchema,
          401: unauthorizedResponseSchema,
          500: internalErrorResponseSchema,
        },
      },
    },
    findAllDispatcher,
  )

  routes.put(
    '/dispatcher/:id',
    {
      preHandler: authorizeRoles(UserRole.ADMINISTRATOR, UserRole.OPERATOR),
      schema: {
        tags: ['dispatcher'],
        summary: 'Update a dispatcher',
        description:
          'Updates the dispatcher name and email. Password is optional. When it is sent, it is stored as a hash. The login stays unchanged, and the password is never returned. An administrator or an operator can update a dispatcher. An invalid id responds with 400. An unknown id responds with 404. An email already used by another dispatcher responds with 409. A missing or invalid token responds with 401. A dispatcher responds with 403.',
        params: idParamSchema,
        body: updateDispatcherBodySchema,
        response: {
          200: dispatcherResponseSchema,
          400: updateDispatcherValidationErrorResponseSchema,
          401: unauthorizedResponseSchema,
          403: forbiddenResponseSchema,
          404: notFoundErrorResponseSchema,
          409: emailAlreadyInUseResponseSchema,
          500: internalErrorResponseSchema,
        },
      },
    },
    updateDispatcher,
  )

  routes.delete(
    '/dispatcher/:id',
    {
      preHandler: authorizeRoles(UserRole.ADMINISTRATOR, UserRole.OPERATOR),
      schema: {
        tags: ['dispatcher'],
        summary: 'Delete a dispatcher',
        description:
          'Deletes a dispatcher. An administrator or an operator can delete a dispatcher. An invalid id responds with 400. An unknown id responds with 404. A missing or invalid token responds with 401. A dispatcher responds with 403.',
        params: idParamSchema,
        response: {
          204: z.null(),
          400: dispatcherIdValidationErrorResponseSchema,
          401: unauthorizedResponseSchema,
          403: forbiddenResponseSchema,
          404: notFoundErrorResponseSchema,
          500: internalErrorResponseSchema,
        },
      },
    },
    deleteDispatcher,
  )

  routes.post(
    '/dispatcher/authenticate',
    {
      schema: {
        tags: ['dispatcher'],
        summary: 'Authenticate a dispatcher',
        description:
          'Checks the login and password of a dispatcher. The response contains an access token that expires in 30 minutes and never returns the password. Invalid credentials respond with 401.',
        body: authenticateDispatcherBodySchema,
        response: {
          200: accessTokenResponseSchema,
          400: authenticationValidationErrorResponseSchema,
          401: invalidCredentialsResponseSchema,
          500: internalErrorResponseSchema,
        },
      },
    },
    authenticateDispatcher,
  )
}
