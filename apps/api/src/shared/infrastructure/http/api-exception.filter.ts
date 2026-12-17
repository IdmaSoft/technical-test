import {
  type ArgumentsHost,
  Catch,
  type ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { type Response } from 'express';
import { ApiException, type ErrorResponse } from './error-response';

const INTERNAL_ERROR: ErrorResponse = {
  code: 'INTERNAL_ERROR',
  message: 'Something went wrong. Please try again later.',
};

/** Status of an error caused by the request, raised by NestJS or by the body parser. */
function clientErrorStatus(exception: unknown): number | undefined {
  const status =
    exception instanceof HttpException
      ? exception.getStatus()
      : (exception as { statusCode?: unknown } | null)?.statusCode;
  return typeof status === 'number' && status >= 400 && status < 500 ? status : undefined;
}

/** Gives every error the same format and keeps internal details in the logs. */
@Catch()
export class ApiExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(ApiExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const response = host.switchToHttp().getResponse<Response>();

    if (exception instanceof ApiException) {
      response.status(exception.getStatus()).json(exception.body);
      return;
    }
    const status = clientErrorStatus(exception);
    if (status !== undefined && exception instanceof Error) {
      response
        .status(status)
        .json({ code: HttpStatus[status] ?? 'REQUEST_ERROR', message: exception.message });
      return;
    }
    this.logger.error(exception instanceof Error ? exception.stack : exception);
    response.status(HttpStatus.INTERNAL_SERVER_ERROR).json(INTERNAL_ERROR);
  }
}
