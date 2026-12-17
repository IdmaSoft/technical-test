import { HttpStatus, ValidationPipe, type ValidationError } from '@nestjs/common';
import { ApiException, type FieldError } from './error-response';

function toFieldErrors(errors: ValidationError[], parent = ''): FieldError[] {
  return errors.flatMap(({ property, constraints = {}, children = [] }) => {
    const field = `${parent}${property}`;
    const own = Object.values(constraints).map((message) => ({ field, message }));
    return [...own, ...toFieldErrors(children, `${field}.`)];
  });
}

/** Rejects missing, malformed and undeclared fields before any business logic runs. */
export function createValidationPipe(): ValidationPipe {
  return new ValidationPipe({
    transform: true,
    whitelist: true,
    forbidNonWhitelisted: true,
    exceptionFactory: (errors) =>
      new ApiException(
        {
          code: 'VALIDATION_ERROR',
          message: 'Some fields are not valid.',
          details: toFieldErrors(errors),
        },
        HttpStatus.BAD_REQUEST,
      ),
  });
}
