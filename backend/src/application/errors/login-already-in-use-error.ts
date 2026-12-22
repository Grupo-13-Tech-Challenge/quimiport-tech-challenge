export class LoginAlreadyInUseError extends Error {
  constructor() {
    super('Login is already in use')
  }
}
