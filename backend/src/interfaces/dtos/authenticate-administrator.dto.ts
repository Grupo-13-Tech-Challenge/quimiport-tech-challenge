import { z } from 'zod'

export const authenticateAdministratorBodySchema = z
  .object({
    login: z.string().trim().min(1, { message: 'Login is required' }),
    password: z.string().min(1, { message: 'Password is required' }),
  })
  .meta({
    examples: [
      {
        login: 'admin',
        password: 'admin123',
      },
    ],
  })

export const authenticationValidationErrorResponseSchema = z
  .object({
    message: z.string(),
    error: z.unknown().optional(),
  })
  .meta({
    examples: [
      {
        message: 'Validation Error',
        error: [
          { message: 'Login is required', path: ['login'] },
          { message: 'Password is required', path: ['password'] },
        ],
      },
    ],
  })

export const accessTokenResponseSchema = z
  .object({
    token: z.string(),
  })
  .meta({
    examples: [{ token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9' }],
  })

export type AuthenticateAdministratorDTO = z.infer<
  typeof authenticateAdministratorBodySchema
>
