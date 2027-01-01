import { Module } from '@nestjs/common';
import { CalculatorService } from './calculator.service.js';
import { EquationController } from './equation.controller.js';
import { CALCULATOR } from './interfaces/calculator.interface.js';

@Module({
  controllers: [EquationController],
  providers: [{ provide: CALCULATOR, useClass: CalculatorService }],
})
export class EquationModule {}
