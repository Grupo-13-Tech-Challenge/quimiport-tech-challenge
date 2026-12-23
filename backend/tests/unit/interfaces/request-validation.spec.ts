import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'
import fastify from 'fastify'
import {
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from 'fastify-type-provider-zod'
import { ProductStatus } from '@/domain/enums/product-status.enum'
import { createChemicalProductBodySchema } from '@/interfaces/dtos/create-chemical-product.dto'
import { idParamSchema } from '@/interfaces/dtos/http.dto'
import { globalErrorHandler } from '@/interfaces/errors/global-error-handler'

vi.mock('@/env', () => ({
  env: {
    NODE_ENV: 'test',
  },
}))

const productBody = {
  name: 'Metanol',
  description: 'Solvente',
  chemicalFormula: 'CH3OH',
  onuNumber: '1230',
  riskClass: '3',
  compatibilityGroup: 'Alcoois inflamaveis',
}

describe('request validation', () => {
  const app = fastify().withTypeProvider<ZodTypeProvider>()

  beforeAll(async () => {
    app.setValidatorCompiler(validatorCompiler)
    app.setSerializerCompiler(serializerCompiler)
    app.setErrorHandler(globalErrorHandler)

    app.post(
      '/chemical-product',
      { schema: { body: createChemicalProductBodySchema } },
      async (request) => request.body,
    )

    app.get(
      '/chemical-product/:id',
      { schema: { params: idParamSchema } },
      async () => ({ ok: true }),
    )

    await app.ready()
  })

  afterAll(async () => {
    await app.close()
  })

  it('explains an unknown product status', async () => {
    const response = await app.inject({
      method: 'POST',
      url: '/chemical-product',
      payload: {
        ...productBody,
        productStatus: 'ARCHIVED',
      },
    })

    expect(response.statusCode).toBe(400)
    expect(response.json()).toEqual(
      expect.objectContaining({
        message: 'Validation Error',
        error: expect.arrayContaining([
          expect.objectContaining({
            instancePath: '/productStatus',
            message: 'Product status must be ACTIVE or INACTIVE',
          }),
        ]),
      }),
    )
  })

  it('rejects a product created as inactive', async () => {
    const response = await app.inject({
      method: 'POST',
      url: '/chemical-product',
      payload: {
        ...productBody,
        productStatus: ProductStatus.INACTIVE,
      },
    })

    expect(response.statusCode).toBe(400)
    expect(response.json()).toEqual(
      expect.objectContaining({
        message: 'Validation Error',
        error: expect.arrayContaining([
          expect.objectContaining({
            instancePath: '/productStatus',
            message: 'Chemical product must be created with status ACTIVE',
          }),
        ]),
      }),
    )
  })

  it('defaults a missing product status to ACTIVE', async () => {
    const response = await app.inject({
      method: 'POST',
      url: '/chemical-product',
      payload: productBody,
    })

    expect(response.statusCode).toBe(200)
    expect(response.json()).toEqual(
      expect.objectContaining({
        productStatus: ProductStatus.ACTIVE,
      }),
    )
  })

  it('explains an invalid id', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/chemical-product/not-a-uuid',
    })

    expect(response.statusCode).toBe(400)
    expect(response.json()).toEqual(
      expect.objectContaining({
        message: 'Validation Error',
        error: expect.arrayContaining([
          expect.objectContaining({
            instancePath: '/id',
            message: 'Id must be a valid UUID',
          }),
        ]),
      }),
    )
  })
})
