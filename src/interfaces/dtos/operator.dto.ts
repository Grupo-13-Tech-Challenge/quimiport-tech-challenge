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
