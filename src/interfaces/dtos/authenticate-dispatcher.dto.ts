import { z } from 'zod'

export const authenticateDispatcherBodySchema = z
  .object({
    login: z.string().trim().min(1, { message: 'Login is required' }),
    password: z.string().min(1, { message: 'Password is required' }),
  })
  .meta({
    examples: [
      {
        login: 'despachante',
        password: 'despachante123',
      },
    ],
  })

export type AuthenticateDispatcherDTO = z.infer<
  typeof authenticateDispatcherBodySchema
>
