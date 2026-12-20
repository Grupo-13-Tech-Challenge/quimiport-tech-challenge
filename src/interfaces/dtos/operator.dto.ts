import { paginationQuerySchema } from '@/interfaces/dtos/http.dto'
import { z } from 'zod'

const responseDate = z.union([z.iso.datetime(), z.date()]).nullish()

const operatorExample = {
  id: 'b1000000-0000-4000-8000-000000000001',
  name: 'Operador QuimiPort',
  email: 'operador@quimiport.local',
  login: 'operador',
  createdAt: '2026-12-19T22:00:00.000Z',
  updatedAt: '2026-12-19T22:00:00.000Z',
}

export const operatorListQuerySchema = paginationQuerySchema
  .extend({
    login: z
      .string()
      .trim()
      .min(1, { message: 'Login is required' })
      .optional(),
  })
  .meta({
    examples: [{ page: 1, limit: 10, login: 'operador' }],
  })

export const operatorResponseSchema = z
  .object({
    id: z.uuid(),
    name: z.string(),
    email: z.string(),
    login: z.string(),
    createdAt: responseDate,
    updatedAt: responseDate,
  })
  .meta({
    examples: [operatorExample],
  })

export const operatorListResponseSchema = z.array(operatorResponseSchema).meta({
  examples: [[operatorExample]],
})

export const operatorIdValidationErrorResponseSchema = z
  .object({
    message: z.string(),
    error: z.unknown().optional(),
  })
  .meta({
    examples: [
      {
        message: 'Validation Error',
        error: [{ message: 'Id must be a valid UUID', path: ['id'] }],
      },
    ],
  })
