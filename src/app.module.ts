import { Module } from '@nestjs/common';
import { EquationModule } from './equation/equation.module.js';

@Module({
  imports: [EquationModule],
})
export class AppModule {}
