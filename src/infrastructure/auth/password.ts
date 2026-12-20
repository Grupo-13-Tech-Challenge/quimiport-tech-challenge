import type { IPasswordHasher } from '@/domain/services/password-hasher'
import bcrypt from 'bcryptjs'

const SALT_ROUNDS = 10

export class BcryptPasswordHasher implements IPasswordHasher {
  hash(password: string): Promise<string> {
    return hashPassword(password)
  }

  compare(password: string, storedPassword: string): Promise<boolean> {
    return comparePassword(password, storedPassword)
  }
}

export function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS)
}

export function comparePassword(
  password: string,
  passwordHash: string,
): Promise<boolean> {
  return bcrypt.compare(password, passwordHash)
}
