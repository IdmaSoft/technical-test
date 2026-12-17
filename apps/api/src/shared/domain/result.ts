type State<T, E> = { ok: true; value: T } | { ok: false; error: E };

/**
 * Outcome of an operation that can fail in an expected way.
 *
 * Steps chained on a success keep running. After the first failure the remaining
 * steps are skipped and the error reaches the end (Railway Oriented Programming).
 */
export class Result<T, E> {
  private constructor(private readonly state: State<T, E>) {}

  static ok<T>(value: T): Result<T, never> {
    return new Result<T, never>({ ok: true, value });
  }

  static err<E>(error: E): Result<never, E> {
    return new Result<never, E>({ ok: false, error });
  }

  /** Transforms the value with a step that cannot fail. */
  map<U>(fn: (value: T) => U): Result<U, E> {
    return this.state.ok ? Result.ok(fn(this.state.value)) : Result.err(this.state.error);
  }

  mapError<F>(fn: (error: E) => F): Result<T, F> {
    return this.state.ok ? Result.ok(this.state.value) : Result.err(fn(this.state.error));
  }

  /** Continues with a step that can fail. */
  andThen<U, F>(fn: (value: T) => Result<U, F>): Result<U, E | F> {
    return this.state.ok ? fn(this.state.value) : Result.err(this.state.error);
  }

  /** Leaves the railway: both outcomes must be handled. */
  match<A, B>(onOk: (value: T) => A, onErr: (error: E) => B): A | B {
    return this.state.ok ? onOk(this.state.value) : onErr(this.state.error);
  }

  /** Allows asynchronous steps to follow. */
  toAsync(): ResultAsync<T, E> {
    return ResultAsync.from(Promise.resolve(this));
  }
}

/**
 * A `Result` that is still being computed. Awaiting it gives the `Result`.
 *
 * Rejected promises are not turned into errors: they are unexpected faults and
 * must reach the global error handler.
 */
export class ResultAsync<T, E> implements PromiseLike<Result<T, E>> {
  private constructor(private readonly promise: Promise<Result<T, E>>) {}

  static from<T, E>(promise: Promise<Result<T, E>>): ResultAsync<T, E> {
    return new ResultAsync(promise);
  }

  map<U>(fn: (value: T) => U | Promise<U>): ResultAsync<U, E> {
    return this.andThen(async (value) => Result.ok(await fn(value)));
  }

  mapError<F>(fn: (error: E) => F): ResultAsync<T, F> {
    return new ResultAsync(this.promise.then((result) => result.mapError(fn)));
  }

  andThen<U, F>(fn: (value: T) => Result<U, F> | PromiseLike<Result<U, F>>): ResultAsync<U, E | F> {
    return new ResultAsync<U, E | F>(
      this.promise.then((result) =>
        result.match<Result<U, E | F> | PromiseLike<Result<U, E | F>>, Result<U, E | F>>(
          fn,
          (error) => Result.err(error),
        ),
      ),
    );
  }

  match<A, B>(onOk: (value: T) => A, onErr: (error: E) => B): Promise<A | B> {
    return this.promise.then((result) => result.match(onOk, onErr));
  }

  then<A = Result<T, E>, B = never>(
    onFulfilled?: ((result: Result<T, E>) => A | PromiseLike<A>) | null,
    onRejected?: ((reason: unknown) => B | PromiseLike<B>) | null,
  ): Promise<A | B> {
    return this.promise.then(onFulfilled, onRejected);
  }
}
