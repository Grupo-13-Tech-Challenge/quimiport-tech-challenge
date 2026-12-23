import { z } from 'zod'

export const createOperatorBodySchema = z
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
    login: z
      .string()
      .trim()
      .min(1, { message: 'Login is required' })
      .max(100, { message: 'Login must have at most 100 characters' }),
    password: z
      .string()
      .min(1, { message: 'Password is required' })
      .max(72, { message: 'Password must have at most 72 characters' }),
  })
  .meta({
    examples: [
      {
        name: 'Operador QuimiPort',
        email: 'operador@quimiport.local',
        login: 'operador',
        password: 'operador123',
      },
    ],
  })

export const createOperatorValidationErrorResponseSchema = z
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
          { message: 'Login is required', path: ['login'] },
          { message: 'Password is required', path: ['password'] },
        ],
      },
    ],
  })

export type CreateOperatorDTO = z.infer<typeof createOperatorBodySchema>
