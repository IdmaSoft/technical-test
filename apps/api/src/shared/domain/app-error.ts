/** Kinds of expected failures, independent of the protocol that reports them. */
export type ErrorKind = 'INVALID' | 'NOT_FOUND' | 'CONFLICT' | 'UNAVAILABLE';

/** Expected failure of a use case. The message can be shown to the customer. */
export interface AppError {
  readonly kind: ErrorKind;
  /** Stable identifier that clients can rely on, for example `OUT_OF_STOCK`. */
  readonly code: string;
  readonly message: string;
}
