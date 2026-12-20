import { z } from 'zod'

export const updateAdministratorBodySchema = z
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
  })
  .meta({
    examples: [
      {
        name: 'Administrador QuimiPort',
        email: 'admin@quimiport.local',
      },
    ],
  })

export const updateAdministratorValidationErrorResponseSchema = z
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

export type UpdateAdministratorDTO = z.infer<
  typeof updateAdministratorBodySchema
>
