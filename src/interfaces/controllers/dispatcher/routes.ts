import {
  dispatcherConflictResponseSchema,
  forbiddenResponseSchema,
  internalErrorResponseSchema,
  unauthorizedResponseSchema,
} from '@/interfaces/dtos/api-response.dto'
import {
  createDispatcherBodySchema,
  createDispatcherValidationErrorResponseSchema,
} from '@/interfaces/dtos/create-dispatcher.dto'
import { dispatcherResponseSchema } from '@/interfaces/dtos/dispatcher.dto'
import { UserRole } from '@/domain/enums/user-role.enum'
import { authorizeRoles } from '@/interfaces/middlewares/authorize-roles'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import type { FastifyInstance } from 'fastify'
import { createDispatcher } from './create'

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
}
