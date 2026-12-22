import { UserRole } from '@/domain/enums/user-role.enum'
import {
  blockedChemicalCargoResponseSchema,
  canceledChemicalCargoResponseSchema,
  cargoValidationErrorResponseSchema,
  chemicalCargoListResponseSchema,
  chemicalCargoResponseSchema,
  forbiddenResponseSchema,
  inactiveProductResponseSchema,
  internalErrorResponseSchema,
  cargoStatusConflictResponseSchema,
  invalidStatusTransitionResponseSchema,
  missingDocumentationResponseSchema,
  notFoundErrorResponseSchema,
  reasonValidationErrorResponseSchema,
  releasedChemicalCargoResponseSchema,
  statusValidationErrorResponseSchema,
  unauthorizedResponseSchema,
} from '@/interfaces/dtos/api-response.dto'
import { changeChemicalCargoStatusBodySchema } from '@/interfaces/dtos/change-chemical-cargo-status.dto'
import { createChemicalCargoBodySchema } from '@/interfaces/dtos/create-chemical-cargo.dto'
import { updateChemicalCargoStatusBodySchema } from '@/interfaces/dtos/update-chemical-cargo-status.dto'
import {
  idParamSchema,
  paginationQuerySchema,
} from '@/interfaces/dtos/http.dto'
import { authorizeRoles } from '@/interfaces/middlewares/authorize-roles'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import type { FastifyInstance } from 'fastify'
import { block } from './block'
import { cancel } from './cancel'
import { createChemicalCargo } from './create-chemical-cargo'
import { findAllChemicalCargo } from './find-all-chemical-cargo'
import { findChemicalCargo } from './find-chemical-cargo'
import { release } from './release'
import { updateStatus } from './update-status'

const readRoles = authorizeRoles(
  UserRole.ADMINISTRATOR,
  UserRole.OPERATOR,
  UserRole.DISPATCHER,
)
const writeRoles = authorizeRoles(UserRole.ADMINISTRATOR, UserRole.OPERATOR)

const readAccess =
  'An administrator, an operator, or a dispatcher can consult this route. A missing or invalid token responds with 401.'
const writeAccess =
  'An administrator or an operator can change this data. A dispatcher responds with 403. A missing or invalid token responds with 401.'

export async function chemicalCargo(app: FastifyInstance) {
  const routes = app.withTypeProvider<ZodTypeProvider>()

  routes.post(
    '/chemical-cargo',
    {
      preHandler: writeRoles,
      schema: {
        tags: ['chemical-cargo'],
        summary: 'Register a chemical cargo',
        description: `Registers a cargo with status REGISTERED. The chemical product must exist and be ACTIVE. Quantity must be greater than zero and a technical responsible is required. An unknown product id responds with 404. An inactive product responds with 409. ${writeAccess}`,
        body: createChemicalCargoBodySchema,
        response: {
          201: chemicalCargoResponseSchema,
          400: cargoValidationErrorResponseSchema,
          401: unauthorizedResponseSchema,
          403: forbiddenResponseSchema,
          404: notFoundErrorResponseSchema,
          409: inactiveProductResponseSchema,
          500: internalErrorResponseSchema,
        },
      },
    },
    createChemicalCargo,
  )

  routes.get(
    '/chemical-cargo',
    {
      preHandler: readRoles,
      schema: {
        tags: ['chemical-cargo'],
        summary: 'List chemical cargos',
        description: `Returns a page of chemical cargos and the associated product. page defaults to 1 and limit defaults to 10. ${readAccess}`,
        querystring: paginationQuerySchema,
        response: {
          200: chemicalCargoListResponseSchema,
          401: unauthorizedResponseSchema,
          403: forbiddenResponseSchema,
          500: internalErrorResponseSchema,
        },
      },
    },
    findAllChemicalCargo,
  )

  routes.get(
    '/chemical-cargo/:id',
    {
      preHandler: readRoles,
      schema: {
        tags: ['chemical-cargo'],
        summary: 'Find a chemical cargo by id',
        description: `Returns the cargo and its product. An invalid id responds with 400. An unknown id responds with 404. ${readAccess}`,
        params: idParamSchema,
        response: {
          200: chemicalCargoResponseSchema,
          400: cargoValidationErrorResponseSchema,
          401: unauthorizedResponseSchema,
          403: forbiddenResponseSchema,
          404: notFoundErrorResponseSchema,
          500: internalErrorResponseSchema,
        },
      },
    },
    findChemicalCargo,
  )

  routes.patch(
    '/chemical-cargo/:id/status',
    {
      preHandler: writeRoles,
      schema: {
        tags: ['chemical-cargo'],
        summary: 'Update a chemical cargo status',
        description: `Moves a cargo only through the allowed state machine. REGISTERED can go to UNDER_ANALYSIS or CANCELED. UNDER_ANALYSIS can go to UNDER_INSPECTION or CANCELED. UNDER_INSPECTION can go to RELEASED, BLOCKED, or CANCELED. RELEASED requires valid required documentation, otherwise the response is 409. RELEASED can go to IN_TRANSIT or CANCELED. IN_TRANSIT can go to COMPLETED. BLOCKED can go to CANCELED. COMPLETED and CANCELED are terminal. Any other transition responds with 409. An invalid id responds with 400. An unknown id responds with 404. ${writeAccess}`,
        params: idParamSchema,
        body: updateChemicalCargoStatusBodySchema,
        response: {
          200: chemicalCargoResponseSchema,
          400: statusValidationErrorResponseSchema,
          401: unauthorizedResponseSchema,
          403: forbiddenResponseSchema,
          404: notFoundErrorResponseSchema,
          409: cargoStatusConflictResponseSchema,
          500: internalErrorResponseSchema,
        },
      },
    },
    updateStatus,
  )

  routes.patch(
    '/chemical-cargo/:id/release',
    {
      preHandler: writeRoles,
      schema: {
        tags: ['chemical-cargo'],
        summary: 'Release a chemical cargo',
        description: `Releases a cargo that is UNDER_INSPECTION and has valid required documentation. Any other status responds with 409. A cargo without valid documentation responds with 409. An invalid id responds with 400. An unknown id responds with 404. ${writeAccess}`,
        params: idParamSchema,
        response: {
          200: releasedChemicalCargoResponseSchema,
          400: cargoValidationErrorResponseSchema,
          401: unauthorizedResponseSchema,
          403: forbiddenResponseSchema,
          404: notFoundErrorResponseSchema,
          409: missingDocumentationResponseSchema,
          500: internalErrorResponseSchema,
        },
      },
    },
    release,
  )

  routes.patch(
    '/chemical-cargo/:id/block',
    {
      preHandler: writeRoles,
      schema: {
        tags: ['chemical-cargo'],
        summary: 'Block a chemical cargo',
        description: `Blocks a cargo that is UNDER_INSPECTION. A reason is required. Any other current status responds with 409. An invalid id responds with 400. An unknown id responds with 404. ${writeAccess}`,
        params: idParamSchema,
        body: changeChemicalCargoStatusBodySchema,
        response: {
          200: blockedChemicalCargoResponseSchema,
          400: reasonValidationErrorResponseSchema,
          401: unauthorizedResponseSchema,
          403: forbiddenResponseSchema,
          404: notFoundErrorResponseSchema,
          409: invalidStatusTransitionResponseSchema,
          500: internalErrorResponseSchema,
        },
      },
    },
    block,
  )

  routes.patch(
    '/chemical-cargo/:id/cancel',
    {
      preHandler: writeRoles,
      schema: {
        tags: ['chemical-cargo'],
        summary: 'Cancel a chemical cargo',
        description: `Cancels a cargo from REGISTERED, UNDER_ANALYSIS, UNDER_INSPECTION, RELEASED, or BLOCKED. A reason is required. Completed, in transit, or already canceled cargos respond with 409. An invalid id responds with 400. An unknown id responds with 404. ${writeAccess}`,
        params: idParamSchema,
        body: changeChemicalCargoStatusBodySchema,
        response: {
          200: canceledChemicalCargoResponseSchema,
          400: reasonValidationErrorResponseSchema,
          401: unauthorizedResponseSchema,
          403: forbiddenResponseSchema,
          404: notFoundErrorResponseSchema,
          409: invalidStatusTransitionResponseSchema,
          500: internalErrorResponseSchema,
        },
      },
    },
    cancel,
  )
}
