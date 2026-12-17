export interface FieldError {
  field: string;
  message: string;
}

/** Error shown by the app. `code` comes from the API or is one of the local codes below. */
export interface ApiError {
  code: string;
  message: string;
  details?: FieldError[];
}

export const NETWORK_ERROR: ApiError = {
  code: 'NETWORK_ERROR',
  message: 'We could not connect. Check your internet connection and try again.',
};

export const UNEXPECTED_ERROR: ApiError = {
  code: 'UNEXPECTED_ERROR',
  message: 'Something went wrong. Please try again later.',
};

export function isApiError(value: unknown): value is ApiError {
  return (
    typeof value === 'object' &&
    value !== null &&
    'code' in value &&
    typeof value.code === 'string' &&
    'message' in value &&
    typeof value.message === 'string'
  );
}
