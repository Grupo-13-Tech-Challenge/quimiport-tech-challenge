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
