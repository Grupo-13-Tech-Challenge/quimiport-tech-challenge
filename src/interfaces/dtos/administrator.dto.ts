import { z } from 'zod'

const responseDate = z.union([z.iso.datetime(), z.date()]).nullish()

const administratorExample = {
  id: 'a1000000-0000-4000-8000-000000000001',
  name: 'Administrador QuimiPort',
  email: 'admin@quimiport.local',
  login: 'admin',
  createdAt: '2026-12-14T20:00:00.000Z',
  updatedAt: '2026-12-14T20:00:00.000Z',
}

export const administratorResponseSchema = z
  .object({
    id: z.uuid(),
    name: z.string(),
    email: z.string(),
    login: z.string(),
    createdAt: responseDate,
    updatedAt: responseDate,
  })
  .meta({
    examples: [administratorExample],
  })

export const administratorListResponseSchema = z
  .array(administratorResponseSchema)
  .meta({
    examples: [[administratorExample]],
  })
