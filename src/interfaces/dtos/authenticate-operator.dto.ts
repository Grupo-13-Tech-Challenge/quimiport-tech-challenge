import { z } from 'zod'

export const authenticateOperatorBodySchema = z
  .object({
    login: z.string().trim().min(1, { message: 'Login is required' }),
    password: z.string().min(1, { message: 'Password is required' }),
  })
  .meta({
    examples: [
      {
        login: 'operador',
        password: 'operador123',
      },
    ],
  })

export type AuthenticateOperatorDTO = z.infer<
  typeof authenticateOperatorBodySchema
>
