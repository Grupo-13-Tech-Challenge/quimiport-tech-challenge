import { administrator } from '@/interfaces/controllers/administrator/routes'
import { dispatcher } from '@/interfaces/controllers/dispatcher/routes'
import { operator } from '@/interfaces/controllers/operator/routes'
import { chemicalCargo } from '@/interfaces/controllers/chemical-cargo/routes'
import { chemicalProduct } from '@/interfaces/controllers/chemical-product/routes'
import { globalErrorHandler } from '@/interfaces/errors/global-error-handler'
import { validateJwt } from '@/interfaces/middlewares/validate-jwt'
import { jwt } from '@/interfaces/plugins/jwt'
import { swagger } from '@/interfaces/plugins/swagger'
import fastify from 'fastify'
import fastifyMetrics from 'fastify-metrics'
import {
  serializerCompiler,
  validatorCompiler,
} from 'fastify-type-provider-zod'

export const app = fastify({
  logger: true,
})

app.setValidatorCompiler(validatorCompiler)
app.setSerializerCompiler(serializerCompiler)

app.register(jwt)
app.addHook('onRequest', validateJwt)
app.register(swagger)
app.register(fastifyMetrics, { endpoint: '/metrics' })
app.register(administrator)
app.register(operator)
app.register(dispatcher)
app.register(chemicalProduct)
app.register(chemicalCargo)

app.setErrorHandler(globalErrorHandler)
