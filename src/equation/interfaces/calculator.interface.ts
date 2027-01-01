export interface ICalculator {
  calcFirstDegree(a: number, b: number): number;
  calculateRoots(a: number, b: number, c: number): number[];
}

// Interfaces do not exist at run time, so Nest needs this token to inject an ICalculator.
export const CALCULATOR = Symbol('CALCULATOR');
