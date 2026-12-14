export interface IPasswordHasher {
  compare(password: string, storedPassword: string): Promise<boolean>
}
