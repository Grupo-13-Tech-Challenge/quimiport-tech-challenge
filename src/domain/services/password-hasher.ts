export interface IPasswordHasher {
  hash(password: string): Promise<string>
  compare(password: string, storedPassword: string): Promise<boolean>
}
