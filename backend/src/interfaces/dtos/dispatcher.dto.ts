import { paginationQuerySchema } from '@/interfaces/dtos/http.dto'
import { z } from 'zod'

const responseDate = z.union([z.iso.datetime(), z.date()]).nullish()

const dispatcherExample = {
  id: 'c1000000-0000-4000-8000-000000000001',
  name: 'Despachante QuimiPort',
  email: 'despachante@quimiport.local',
  login: 'despachante',
  createdAt: '2026-12-20T04:16:00.000Z',
  updatedAt: '2026-12-20T04:16:00.000Z',
}

export const dispatcherListQuerySchema = paginationQuerySchema
  .extend({
    login: z
      .string()
      .trim()
      .min(1, { message: 'Login is required' })
      .optional(),
  })
  .meta({
    examples: [{ page: 1, limit: 10, login: 'despachante' }],
  })

export const dispatcherResponseSchema = z
  .object({
    id: z.uuid(),
    name: z.string(),
    email: z.string(),
    login: z.string(),
    createdAt: responseDate,
    updatedAt: responseDate,
  })
  .meta({
    examples: [dispatcherExample],
  })

export const dispatcherListResponseSchema = z
  .array(dispatcherResponseSchema)
  .meta({
    examples: [[dispatcherExample]],
  })

export const dispatcherIdValidationErrorResponseSchema = z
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
