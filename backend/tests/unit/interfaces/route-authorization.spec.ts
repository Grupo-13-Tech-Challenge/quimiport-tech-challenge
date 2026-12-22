import fastifyJwt from '@fastify/jwt'
import fastify from 'fastify'
import {
  serializerCompiler,
  validatorCompiler,
} from 'fastify-type-provider-zod'
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'
import { CargoStatus } from '@/domain/enums/cargo-status.enum'
import { ProductStatus } from '@/domain/enums/product-status.enum'
import { UserRole } from '@/domain/enums/user-role.enum'
import { administrator } from '@/interfaces/controllers/administrator/routes'
import { chemicalCargo } from '@/interfaces/controllers/chemical-cargo/routes'
import { chemicalProduct } from '@/interfaces/controllers/chemical-product/routes'
import { validateJwt } from '@/interfaces/middlewares/validate-jwt'

const { product, cargo, administratorUser, useCase } = vi.hoisted(() => {
  const product = {
    id: '5b48ce34-3cce-47ca-8892-51582632555c',
    name: 'Metanol',
    description: 'Solvente',
    chemicalFormula: 'CH3OH',
    onuNumber: '1230',
    riskClass: '3',
    compatibilityGroup: 'Alcoois inflamaveis',
    productStatus: 'ACTIVE',
    createdAt: '2026-10-21T15:44:44.000Z',
    updatedAt: '2026-10-21T15:44:44.000Z',
  }
  const cargo = {
    id: 'c1000000-0000-4000-8000-000000000001',
    cargoCode: 'CARGA-001',
    productId: product.id,
    quantity: 1500.5,
    unitOfMeasure: 'kg',
    cargoType: 'Granel liquido',
    origin: 'Porto de Santos',
    destination: 'Cubatao - SP',
    technicalResponsibleId: 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
    cargoStatus: 'REGISTERED',
    entryDate: '2026-10-18T08:30:00.000Z',
    createdAt: '2026-10-18T08:30:00.000Z',
    updatedAt: '2026-10-18T08:30:00.000Z',
    product,
  }
  const administratorUser = {
    id: 'a1000000-0000-4000-8000-000000000001',
    name: 'Administrador QuimiPort',
    email: 'admin@quimiport.local',
    login: 'admin',
    createdAt: '2026-12-14T20:00:00.000Z',
    updatedAt: '2026-12-14T20:00:00.000Z',
  }
  const useCase = (result: unknown) => () => ({
    handler: async () => result,
  })

  return { product, cargo, administratorUser, useCase }
})

vi.mock('@/env', () => ({
  env: {
    NODE_ENV: 'test',
    PORT: 3000,
    DATABASE_USER: 'postgres',
    DATABASE_HOST: 'localhost',
    DATABASE_NAME: 'quimiport',
    DATABASE_PASSWORD: 'postgres',
    DATABASE_PORT: 5432,
    JWT_SECRET: 'test-secret',
  },
}))

vi.mock('@/infrastructure/database/typeorm', () => ({
  appDataSource: {
    getRepository() {
      return {}
    },
    initialize: async () => undefined,
  },
}))

vi.mock(
  '@/infrastructure/factories/make-find-all-chemical-product-use-case',
  () => ({
    makeFindAllChemicalProductUseCase: useCase([product]),
  }),
)
vi.mock(
  '@/infrastructure/factories/make-find-chemical-product-use-case',
  () => ({
    makeFindChemicalProductUseCase: useCase(product),
  }),
)
vi.mock(
  '@/infrastructure/factories/make-create-chemical-product-use-case',
  () => ({
    makeCreateChemicalProductUseCase: useCase(product),
  }),
)
vi.mock(
  '@/infrastructure/factories/make-update-chemical-product-use-case',
  () => ({
    makeUpdateChemicalProductUseCase: useCase(product),
  }),
)
vi.mock(
  '@/infrastructure/factories/make-deactivate-chemical-product-use-case',
  () => ({
    makeDeactivateChemicalProductUseCase: useCase({
      ...product,
      productStatus: 'INACTIVE',
    }),
  }),
)
vi.mock(
  '@/infrastructure/factories/make-find-all-chemical-cargo-use-case',
  () => ({
    makeFindAllChemicalCargoUseCase: useCase([cargo]),
  }),
)
vi.mock('@/infrastructure/factories/make-find-chemical-cargo-use-case', () => ({
  makeFindChemicalCargoUseCase: useCase(cargo),
}))
vi.mock(
  '@/infrastructure/factories/make-create-chemical-cargo-use-case',
  () => ({
    makeCreateChemicalCargoUseCase: useCase(cargo),
  }),
)
vi.mock(
  '@/infrastructure/factories/make-update-chemical-cargo-status-use-case',
  () => ({
    makeUpdateChemicalCargoStatusUseCase: useCase(cargo),
  }),
)
vi.mock(
  '@/infrastructure/factories/make-release-chemical-cargo-use-case',
  () => ({
    makeReleaseChemicalCargoUseCase: useCase(cargo),
  }),
)
vi.mock(
  '@/infrastructure/factories/make-block-chemical-cargo-use-case',
  () => ({
    makeBlockChemicalCargoUseCase: useCase(cargo),
  }),
)
vi.mock(
  '@/infrastructure/factories/make-cancel-chemical-cargo-use-case',
  () => ({
    makeCancelChemicalCargoUseCase: useCase(cargo),
  }),
)
vi.mock(
  '@/infrastructure/factories/make-find-all-administrator-use-case',
  () => ({
    makeFindAllAdministratorUseCase: useCase([administratorUser]),
  }),
)
vi.mock(
  '@/infrastructure/factories/make-update-administrator-use-case',
  () => ({
    makeUpdateAdministratorUseCase: useCase(administratorUser),
  }),
)
vi.mock(
  '@/infrastructure/factories/make-delete-administrator-use-case',
  () => ({
    makeDeleteAdministratorUseCase: useCase(undefined),
  }),
)
vi.mock(
  '@/infrastructure/factories/make-authenticate-administrator-use-case',
  () => ({
    makeAuthenticateAdministratorUseCase: useCase({
      id: administratorUser.id,
      role: 'ADMINISTRATOR',
    }),
  }),
)

const productBody = {
  name: 'Metanol',
  description: 'Solvente',
  chemicalFormula: 'CH3OH',
  onuNumber: '1230',
  riskClass: '3',
  compatibilityGroup: 'Alcoois inflamaveis',
  productStatus: ProductStatus.ACTIVE,
}

const cargoBody = {
  cargoCode: 'CARGA-003',
  productId: product.id,
  quantity: 1500.5,
  unitOfMeasure: 'kg',
  origin: 'Porto de Santos',
  destination: 'Cubatao - SP',
  technicalResponsibleId: 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
  entryDate: '2026-10-29T11:30:00.000Z',
}

const administratorBody = {
  name: 'Administrador QuimiPort',
  email: 'admin@quimiport.local',
}

describe('route authorization', () => {
  const app = fastify()

  beforeAll(async () => {
    app.setValidatorCompiler(validatorCompiler)
    app.setSerializerCompiler(serializerCompiler)
    await app.register(fastifyJwt, { secret: 'test-secret' })
    app.addHook('onRequest', validateJwt)
    await app.register(administrator)
    await app.register(chemicalProduct)
    await app.register(chemicalCargo)
    await app.ready()
  })

  afterAll(async () => {
    await app.close()
  })

  function bearer(role: UserRole) {
    const token = app.jwt.sign({
      sub: 'a1000000-0000-4000-8000-000000000001',
      role,
    })

    return { authorization: `Bearer ${token}` }
  }

  it('rejects a product write without a token', async () => {
    const response = await app.inject({
      method: 'POST',
      url: '/chemical-product',
      payload: productBody,
    })

    expect(response.statusCode).toBe(401)
    expect(response.json()).toEqual({ message: 'Unauthorized' })
  })

  it.each([UserRole.ADMINISTRATOR, UserRole.OPERATOR, UserRole.DISPATCHER])(
    'lets a %s consult products and cargos',
    async (role) => {
      const headers = bearer(role)
      const productResponse = await app.inject({
        method: 'GET',
        url: '/chemical-product',
        headers,
      })
      const cargoResponse = await app.inject({
        method: 'GET',
        url: '/chemical-cargo',
        headers,
      })

      expect(productResponse.statusCode).toBe(200)
      expect(cargoResponse.statusCode).toBe(200)
    },
  )

  it.each([UserRole.ADMINISTRATOR, UserRole.OPERATOR])(
    'lets a %s change a product and a cargo',
    async (role) => {
      const headers = bearer(role)
      const productResponse = await app.inject({
        method: 'POST',
        url: '/chemical-product',
        headers,
        payload: productBody,
      })
      const cargoResponse = await app.inject({
        method: 'PATCH',
        url: `/chemical-cargo/${cargo.id}/status`,
        headers,
        payload: { status: CargoStatus.UNDER_ANALYSIS },
      })

      expect(productResponse.statusCode).toBe(201)
      expect(cargoResponse.statusCode).toBe(200)
    },
  )

  it('rejects a dispatcher who tries to change a product or a cargo', async () => {
    const headers = bearer(UserRole.DISPATCHER)
    const writes = [
      app.inject({
        method: 'POST',
        url: '/chemical-product',
        headers,
        payload: productBody,
      }),
      app.inject({
        method: 'PUT',
        url: `/chemical-product/${product.id}`,
        headers,
        payload: productBody,
      }),
      app.inject({
        method: 'PATCH',
        url: `/chemical-product/${product.id}/inactivate`,
        headers,
      }),
      app.inject({
        method: 'POST',
        url: '/chemical-cargo',
        headers,
        payload: cargoBody,
      }),
      app.inject({
        method: 'PATCH',
        url: `/chemical-cargo/${cargo.id}/status`,
        headers,
        payload: { status: CargoStatus.UNDER_ANALYSIS },
      }),
      app.inject({
        method: 'PATCH',
        url: `/chemical-cargo/${cargo.id}/release`,
        headers,
      }),
      app.inject({
        method: 'PATCH',
        url: `/chemical-cargo/${cargo.id}/block`,
        headers,
        payload: { reason: 'Failed safety inspection' },
      }),
      app.inject({
        method: 'PATCH',
        url: `/chemical-cargo/${cargo.id}/cancel`,
        headers,
        payload: { reason: 'Operation canceled' },
      }),
    ]

    const responses = await Promise.all(writes)

    for (const response of responses) {
      expect(response.statusCode).toBe(403)
      expect(response.json()).toEqual({ message: 'Forbidden' })
    }
  })

  it('rejects an operator or a dispatcher who tries to change an administrator', async () => {
    for (const role of [UserRole.OPERATOR, UserRole.DISPATCHER]) {
      const headers = bearer(role)
      const updateResponse = await app.inject({
        method: 'PUT',
        url: `/administrator/${administratorUser.id}`,
        headers,
        payload: administratorBody,
      })
      const deleteResponse = await app.inject({
        method: 'DELETE',
        url: `/administrator/${administratorUser.id}`,
        headers,
      })

      expect(updateResponse.statusCode).toBe(403)
      expect(deleteResponse.statusCode).toBe(403)
    }
  })
})
