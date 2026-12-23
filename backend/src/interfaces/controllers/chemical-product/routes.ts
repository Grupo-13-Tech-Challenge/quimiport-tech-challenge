import { UserRole } from '@/domain/enums/user-role.enum'
import {
  chemicalProductListResponseSchema,
  chemicalProductResponseSchema,
  forbiddenResponseSchema,
  inactiveChemicalProductResponseSchema,
  internalErrorResponseSchema,
  notFoundErrorResponseSchema,
  productValidationErrorResponseSchema,
  unauthorizedResponseSchema,
} from '@/interfaces/dtos/api-response.dto'
import { createChemicalProductBodySchema } from '@/interfaces/dtos/create-chemical-product.dto'
import {
  idParamSchema,
  paginationQuerySchema,
} from '@/interfaces/dtos/http.dto'
import { authorizeRoles } from '@/interfaces/middlewares/authorize-roles'
import { updateChemicalProductBodySchema } from '@/interfaces/dtos/update-chemical-product.dto'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import type { FastifyInstance } from 'fastify'
import { create } from './create'
import { deactivate } from './deactivate'
import { findAllChemicalProduct } from './find-all-chemical-product'
import { findChemicalProduct } from './find-chemical-product'
import { update } from './update'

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

export async function chemicalProduct(app: FastifyInstance) {
  const routes = app.withTypeProvider<ZodTypeProvider>()

  routes.post(
    '/chemical-product',
    {
      preHandler: writeRoles,
      schema: {
        tags: ['chemical-product'],
        summary: 'Create a chemical product',
        description: `Creates a product with status ACTIVE. productStatus is optional. INACTIVE is rejected because inactivation is a separate operation. An unknown status responds with 400 and explains the error. A product cannot be created without a name or without a risk class. ${writeAccess}`,
        body: createChemicalProductBodySchema,
        response: {
          201: chemicalProductResponseSchema,
          400: productValidationErrorResponseSchema,
          401: unauthorizedResponseSchema,
          403: forbiddenResponseSchema,
          500: internalErrorResponseSchema,
        },
      },
    },
    create,
  )

  routes.get(
    '/chemical-product',
    {
      preHandler: readRoles,
      schema: {
        tags: ['chemical-product'],
        summary: 'List chemical products',
        description: `Returns a page of chemical products. page defaults to 1 and limit defaults to 10. ${readAccess}`,
        querystring: paginationQuerySchema,
        response: {
          200: chemicalProductListResponseSchema,
          401: unauthorizedResponseSchema,
          403: forbiddenResponseSchema,
          500: internalErrorResponseSchema,
        },
      },
    },
    findAllChemicalProduct,
  )

  routes.get(
    '/chemical-product/:id',
    {
      preHandler: readRoles,
      schema: {
        tags: ['chemical-product'],
        summary: 'Find a chemical product by id',
        description: `Returns the product when the id exists. An invalid id responds with 400. An unknown id responds with 404. ${readAccess}`,
        params: idParamSchema,
        response: {
          200: chemicalProductResponseSchema,
          400: productValidationErrorResponseSchema,
          401: unauthorizedResponseSchema,
          403: forbiddenResponseSchema,
          404: notFoundErrorResponseSchema,
          500: internalErrorResponseSchema,
        },
      },
    },
    findChemicalProduct,
  )

  routes.put(
    '/chemical-product/:id',
    {
      preHandler: writeRoles,
      schema: {
        tags: ['chemical-product'],
        summary: 'Update a chemical product',
        description: `Replaces the product data. Name and risk class are required. The current status is preserved. An invalid id responds with 400. An unknown id responds with 404. ${writeAccess}`,
        params: idParamSchema,
        body: updateChemicalProductBodySchema,
        response: {
          200: chemicalProductResponseSchema,
          400: productValidationErrorResponseSchema,
          401: unauthorizedResponseSchema,
          403: forbiddenResponseSchema,
          404: notFoundErrorResponseSchema,
          500: internalErrorResponseSchema,
        },
      },
    },
    update,
  )

  routes.patch(
    '/chemical-product/:id/inactivate',
    {
      preHandler: writeRoles,
      schema: {
        tags: ['chemical-product'],
        summary: 'Deactivate a chemical product',
        description: `Sets the product status to INACTIVE. An invalid id responds with 400. An unknown id responds with 404. ${writeAccess}`,
        params: idParamSchema,
        response: {
          200: inactiveChemicalProductResponseSchema,
          400: productValidationErrorResponseSchema,
          401: unauthorizedResponseSchema,
          403: forbiddenResponseSchema,
          404: notFoundErrorResponseSchema,
          500: internalErrorResponseSchema,
        },
      },
    },
    deactivate,
  )
}
