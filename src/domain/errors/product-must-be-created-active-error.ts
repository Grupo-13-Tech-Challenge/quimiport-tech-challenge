export class ProductMustBeCreatedActiveError extends Error {
  constructor() {
    super('Chemical product must be created with status ACTIVE')
  }
}
