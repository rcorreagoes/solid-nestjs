export class InvalidCoefficientError extends Error {
  constructor() {
    super("Coefficient 'a' must not be zero.");
    this.name = 'InvalidCoefficientError';
  }
}
