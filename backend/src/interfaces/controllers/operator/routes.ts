import {
  emailAlreadyInUseResponseSchema,
  forbiddenResponseSchema,
  internalErrorResponseSchema,
  notFoundErrorResponseSchema,
  invalidCredentialsResponseSchema,
  operatorConflictResponseSchema,
  unauthorizedResponseSchema,
} from '@/interfaces/dtos/api-response.dto'
import {
  accessTokenResponseSchema,
  authenticationValidationErrorResponseSchema,
} from '@/interfaces/dtos/authenticate-administrator.dto'
import { authenticateOperatorBodySchema } from '@/interfaces/dtos/authenticate-operator.dto'
import {
  createOperatorBodySchema,
  createOperatorValidationErrorResponseSchema,
} from '@/interfaces/dtos/create-operator.dto'
import {
  operatorIdValidationErrorResponseSchema,
  operatorListQuerySchema,
  operatorListResponseSchema,
  operatorResponseSchema,
} from '@/interfaces/dtos/operator.dto'
import { idParamSchema } from '@/interfaces/dtos/http.dto'
import {
  updateOperatorBodySchema,
  updateOperatorValidationErrorResponseSchema,
} from '@/interfaces/dtos/update-operator.dto'
import { UserRole } from '@/domain/enums/user-role.enum'
import { authorizeRoles } from '@/interfaces/middlewares/authorize-roles'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import type { FastifyInstance } from 'fastify'
import { z } from 'zod'
import { authenticateOperator } from './authenticate'
import { createOperator } from './create'
import { deleteOperator } from './delete'
import { findAllOperator } from './find-all'
import { updateOperator } from './update'

export async function operator(app: FastifyInstance) {
  const routes = app.withTypeProvider<ZodTypeProvider>()

  routes.post(
    '/operator',
    {
      preHandler: authorizeRoles(UserRole.ADMINISTRATOR),
      schema: {
        tags: ['operator'],
        summary: 'Create an operator',
        description:
          'Creates an operator. Only an administrator can register an operator. The password is stored as a hash and never returned. A missing or invalid token responds with 401. Another authenticated role responds with 403. An email or login already in use responds with 409.',
        body: createOperatorBodySchema,
        response: {
          201: operatorResponseSchema,
          400: createOperatorValidationErrorResponseSchema,
          401: unauthorizedResponseSchema,
          403: forbiddenResponseSchema,
          409: operatorConflictResponseSchema,
          500: internalErrorResponseSchema,
        },
      },
    },
    createOperator,
  )

  routes.get(
    '/operator',
    {
      schema: {
        tags: ['operator'],
        summary: 'List operators',
        description:
          'Returns a page of operators. page defaults to 1 and limit defaults to 10. login filters by the exact operator login. The password is never returned. A missing or invalid token responds with 401.',
        querystring: operatorListQuerySchema,
        response: {
          200: operatorListResponseSchema,
          401: unauthorizedResponseSchema,
          500: internalErrorResponseSchema,
        },
      },
    },
    findAllOperator,
  )

  routes.put(
    '/operator/:id',
    {
      preHandler: authorizeRoles(UserRole.ADMINISTRATOR),
      schema: {
        tags: ['operator'],
        summary: 'Update an operator',
        description:
          'Updates the operator name and email. Password is optional. When it is sent, it is stored as a hash. The login stays unchanged, and the password is never returned. Only an administrator can update an operator. An invalid id responds with 400. An unknown id responds with 404. An email already used by another operator responds with 409. A missing or invalid token responds with 401. Another authenticated role responds with 403.',
        params: idParamSchema,
        body: updateOperatorBodySchema,
        response: {
          200: operatorResponseSchema,
          400: updateOperatorValidationErrorResponseSchema,
          401: unauthorizedResponseSchema,
          403: forbiddenResponseSchema,
          404: notFoundErrorResponseSchema,
          409: emailAlreadyInUseResponseSchema,
          500: internalErrorResponseSchema,
        },
      },
    },
    updateOperator,
  )

  routes.delete(
    '/operator/:id',
    {
      preHandler: authorizeRoles(UserRole.ADMINISTRATOR),
      schema: {
        tags: ['operator'],
        summary: 'Delete an operator',
        description:
          'Deletes an operator. Only an administrator can delete an operator. An invalid id responds with 400. An unknown id responds with 404. A missing or invalid token responds with 401. Another authenticated role responds with 403.',
        params: idParamSchema,
        response: {
          204: z.null(),
          400: operatorIdValidationErrorResponseSchema,
          401: unauthorizedResponseSchema,
          403: forbiddenResponseSchema,
          404: notFoundErrorResponseSchema,
          500: internalErrorResponseSchema,
        },
      },
    },
    deleteOperator,
  )

  routes.post(
    '/operator/authenticate',
    {
      schema: {
        tags: ['operator'],
        summary: 'Authenticate an operator',
        description:
          'Checks the login and password of an operator. The response contains an access token that expires in 30 minutes and never returns the password. Invalid credentials respond with 401.',
        body: authenticateOperatorBodySchema,
        response: {
          200: accessTokenResponseSchema,
          400: authenticationValidationErrorResponseSchema,
          401: invalidCredentialsResponseSchema,
          500: internalErrorResponseSchema,
        },
      },
    },
    authenticateOperator,
  )
}
