import {
  type ArgumentsHost,
  Catch,
  type ExceptionFilter,
  HttpStatus,
} from '@nestjs/common';
import type { Response } from 'express';
import { InvalidCoefficientError } from '../errors/invalid-coefficient.error.js';

@Catch(InvalidCoefficientError)
export class InvalidCoefficientFilter implements ExceptionFilter {
  catch(error: InvalidCoefficientError, host: ArgumentsHost) {
    host
      .switchToHttp()
      .getResponse<Response>()
      .status(HttpStatus.BAD_REQUEST)
      .type('text/plain')
      .send(error.message);
  }
}
