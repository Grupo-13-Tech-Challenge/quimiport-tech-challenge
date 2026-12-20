import {
  forbiddenResponseSchema,
  internalErrorResponseSchema,
  operatorConflictResponseSchema,
  unauthorizedResponseSchema,
} from '@/interfaces/dtos/api-response.dto'
import {
  createOperatorBodySchema,
  createOperatorValidationErrorResponseSchema,
} from '@/interfaces/dtos/create-operator.dto'
import {
  operatorListQuerySchema,
  operatorListResponseSchema,
  operatorResponseSchema,
} from '@/interfaces/dtos/operator.dto'
import { UserRole } from '@/domain/enums/user-role.enum'
import { authorizeRoles } from '@/interfaces/middlewares/authorize-roles'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import type { FastifyInstance } from 'fastify'
import { createOperator } from './create'
import { findAllOperator } from './find-all'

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
}
