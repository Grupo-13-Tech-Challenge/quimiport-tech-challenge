import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { comparePassword } from '@/infrastructure/auth/password'

describe('seed administrator password', () => {
  it('matches the development password stored as a hash', async () => {
    const seed = readFileSync(
      new URL('../../../seed.sql', import.meta.url),
      'utf8',
    )
    const passwordHash = seed.match(/\$2[ab]\$\d{2}\$[./A-Za-z0-9]{53}/)?.[0]

    expect(passwordHash).toBeDefined()
    await expect(comparePassword('admin123', passwordHash!)).resolves.toBe(true)
  })
})
