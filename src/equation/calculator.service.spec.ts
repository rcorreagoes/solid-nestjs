import { CalculatorService } from './calculator.service.js';
import { InvalidCoefficientError } from './errors/invalid-coefficient.error.js';

describe('CalculatorService', () => {
  const calculator = new CalculatorService();

  describe('calcFirstDegree', () => {
    it('solves 2x - 8 = 0', () => {
      expect(calculator.calcFirstDegree(2, -8)).toBe(4);
    });

    it('returns 0 instead of -0', () => {
      expect(calculator.calcFirstDegree(2, 0)).toBe(0);
    });

    it('rejects a = 0', () => {
      expect(() => calculator.calcFirstDegree(0, 3)).toThrow(
        InvalidCoefficientError,
      );
    });
  });

  describe('calculateRoots', () => {
    it('returns two roots when delta is positive', () => {
      expect(calculator.calculateRoots(1, -5, 6)).toEqual([3, 2]);
    });

    it('returns a single root when delta is zero', () => {
      expect(calculator.calculateRoots(1, -4, 4)).toEqual([2]);
    });

    it('returns 0 instead of -0 when delta is zero', () => {
      expect(calculator.calculateRoots(1, 0, 0)).toEqual([0]);
    });

    it('returns no roots when delta is negative', () => {
      expect(calculator.calculateRoots(1, 1, 1)).toEqual([]);
    });

    it('rejects a = 0', () => {
      expect(() => calculator.calculateRoots(0, 1, 1)).toThrow(
        InvalidCoefficientError,
      );
    });
  });
});
