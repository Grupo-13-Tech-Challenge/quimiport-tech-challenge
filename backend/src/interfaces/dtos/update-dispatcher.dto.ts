import { z } from 'zod'

export const updateDispatcherBodySchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, { message: 'Name is required' })
      .max(150, { message: 'Name must have at most 150 characters' }),
    email: z
      .string()
      .trim()
      .min(1, { message: 'Email is required' })
      .max(255, { message: 'Email must have at most 255 characters' })
      .pipe(z.email({ message: 'Email must be valid' })),
    password: z
      .string()
      .min(1, { message: 'Password is required' })
      .max(72, { message: 'Password must have at most 72 characters' })
      .optional(),
  })
  .meta({
    examples: [
      {
        name: 'Despachante QuimiPort',
        email: 'despachante@quimiport.local',
        password: 'despachante123',
      },
    ],
  })

export const updateDispatcherValidationErrorResponseSchema = z
  .object({
    message: z.string(),
    error: z.unknown().optional(),
  })
  .meta({
    examples: [
      {
        message: 'Validation Error',
        error: [
          { message: 'Name is required', path: ['name'] },
          { message: 'Email must be valid', path: ['email'] },
          { message: 'Id must be a valid UUID', path: ['id'] },
        ],
      },
    ],
  })

export type UpdateDispatcherDTO = z.infer<typeof updateDispatcherBodySchema>
