import {
  Controller,
  DefaultValuePipe,
  Get,
  Header,
  Inject,
  ParseFloatPipe,
  Query,
  UseFilters,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiOkResponse,
  ApiProduces,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { InvalidCoefficientFilter } from './filters/invalid-coefficient.filter.js';
import {
  CALCULATOR,
  type ICalculator,
} from './interfaces/calculator.interface.js';

// A missing coefficient counts as 0; text that is not a number is a 400.
const Coefficient = (name: string) =>
  Query(name, new DefaultValuePipe(0), ParseFloatPipe);

@ApiTags('Equation')
@Controller('api/equation')
@UseFilters(InvalidCoefficientFilter)
export class EquationController {
  constructor(@Inject(CALCULATOR) private readonly calculator: ICalculator) {}

  @Get()
  @Header('Content-Type', 'text/plain')
  @ApiProduces('text/plain')
  @ApiOkResponse({ type: String })
  getEquation(): string {
    return 'Equation endpoint is working';
  }

  @Get('firstdegree')
  @Header('Content-Type', 'application/json')
  @ApiQuery({ name: 'a', type: Number, required: false })
  @ApiQuery({ name: 'b', type: Number, required: false })
  @ApiOkResponse({ type: Number })
  @ApiBadRequestResponse({
    description: 'a is zero or a value is not a number',
  })
  getFirstDegree(
    @Coefficient('a') a: number,
    @Coefficient('b') b: number,
  ): number {
    return this.calculator.calcFirstDegree(a, b);
  }

  @Get('seconddegree')
  @Header('Content-Type', 'text/plain')
  @ApiProduces('text/plain')
  @ApiQuery({ name: 'a', type: Number, required: false })
  @ApiQuery({ name: 'b', type: Number, required: false })
  @ApiQuery({ name: 'c', type: Number, required: false })
  @ApiOkResponse({ type: String })
  @ApiBadRequestResponse({
    description: 'a is zero or a value is not a number',
  })
  getSecondDegree(
    @Coefficient('a') a: number,
    @Coefficient('b') b: number,
    @Coefficient('c') c: number,
  ): string {
    const roots = this.calculator.calculateRoots(a, b, c);

    if (roots.length === 0) return 'The equation has no real roots';

    return roots.map((root, i) => `Value x${i + 1}: ${root}`).join(', ');
  }
}
