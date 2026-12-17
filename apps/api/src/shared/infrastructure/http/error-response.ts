import { HttpException, type HttpStatus } from '@nestjs/common';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class FieldError {
  @ApiProperty()
  field!: string;

  @ApiProperty()
  message!: string;
}

/** Body of every error returned by the API. */
export class ErrorBody {
  @ApiProperty({ example: 'PRODUCT_NOT_FOUND' })
  code!: string;

  @ApiProperty()
  message!: string;

  @ApiPropertyOptional({ type: [FieldError], description: 'Only when fields are not valid' })
  details?: FieldError[];
}

/** HTTP error whose body already follows the format of the API. */
export class ApiException extends HttpException {
  constructor(
    readonly body: ErrorBody,
    status: HttpStatus,
  ) {
    super(body, status);
  }
}
