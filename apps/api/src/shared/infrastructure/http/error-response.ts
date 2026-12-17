import { HttpException, type HttpStatus } from '@nestjs/common';

export interface FieldError {
  field: string;
  message: string;
}

/** Body of every error returned by the API. */
export interface ErrorResponse {
  code: string;
  message: string;
  details?: FieldError[];
}

/** HTTP error whose body already follows the format of the API. */
export class ApiException extends HttpException {
  constructor(
    readonly body: ErrorResponse,
    status: HttpStatus,
  ) {
    super(body, status);
  }
}
