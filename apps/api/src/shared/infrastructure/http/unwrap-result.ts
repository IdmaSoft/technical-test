import { HttpStatus } from '@nestjs/common';
import { type AppError, type ErrorKind } from '../../domain/app-error';
import { type Result } from '../../domain/result';
import { ApiException } from './error-response';

const STATUS_BY_KIND: Record<ErrorKind, HttpStatus> = {
  INVALID: HttpStatus.UNPROCESSABLE_ENTITY,
  NOT_FOUND: HttpStatus.NOT_FOUND,
  CONFLICT: HttpStatus.CONFLICT,
  UNAVAILABLE: HttpStatus.SERVICE_UNAVAILABLE,
};

/** Ends a use case in a controller: returns its value or the matching HTTP error. */
export function unwrapResult<T>(result: Result<T, AppError>): T {
  return result.match(
    (value) => value,
    ({ kind, code, message }) => {
      throw new ApiException({ code, message }, STATUS_BY_KIND[kind]);
    },
  );
}
