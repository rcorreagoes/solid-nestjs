import { Test } from '@nestjs/testing';
import { EquationController } from './equation.controller.js';
import {
  CALCULATOR,
  type ICalculator,
} from './interfaces/calculator.interface.js';

// The controller only knows ICalculator, so any implementation can replace the real one.
describe('EquationController', () => {
  const calculator = {
    calcFirstDegree: vi.fn<ICalculator['calcFirstDegree']>(),
    calculateRoots: vi.fn<ICalculator['calculateRoots']>(),
  };
  let controller: EquationController;

  beforeEach(async () => {
    vi.resetAllMocks();
    const module = await Test.createTestingModule({
      controllers: [EquationController],
      providers: [{ provide: CALCULATOR, useValue: calculator }],
    }).compile();
    controller = module.get(EquationController);
  });

  it('delegates the first degree equation to the calculator', () => {
    calculator.calcFirstDegree.mockReturnValue(42);

    expect(controller.getFirstDegree(1, 2)).toBe(42);
    expect(calculator.calcFirstDegree).toHaveBeenCalledWith(1, 2);
  });

  it.each([
    [[], 'The equation has no real roots'],
    [[7], 'Value x1: 7'],
    [[7, 8], 'Value x1: 7, Value x2: 8'],
  ])('formats the roots %j', (roots, expected) => {
    calculator.calculateRoots.mockReturnValue(roots);

    expect(controller.getSecondDegree(1, 2, 3)).toBe(expected);
    expect(calculator.calculateRoots).toHaveBeenCalledWith(1, 2, 3);
  });
});
