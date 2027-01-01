import { Injectable } from '@nestjs/common';
import { squared } from '../common/utils/math.util.js';
import { InvalidCoefficientError } from './errors/invalid-coefficient.error.js';
import type { ICalculator } from './interfaces/calculator.interface.js';

@Injectable()
export class CalculatorService implements ICalculator {
  calcFirstDegree(a: number, b: number): number {
    this.validateCoefficientA(a);

    // Adding 0 turns -0 into 0.
    return -b / a + 0;
  }

  calculateRoots(a: number, b: number, c: number): number[] {
    this.validateCoefficientA(a);

    const delta = this.calculateDelta(a, b, c);
    if (delta < 0) return [];
    if (delta === 0) return [-b / (2 * a) + 0];

    return [
      this.calculateRoot(a, b, delta, 1),
      this.calculateRoot(a, b, delta, -1),
    ];
  }

  private calculateDelta(a: number, b: number, c: number): number {
    return squared(b) - 4 * a * c;
  }

  private calculateRoot(
    a: number,
    b: number,
    delta: number,
    sign: 1 | -1,
  ): number {
    return (-b + sign * Math.sqrt(delta)) / (2 * a);
  }

  private validateCoefficientA(a: number): void {
    if (a === 0) throw new InvalidCoefficientError();
  }
}
