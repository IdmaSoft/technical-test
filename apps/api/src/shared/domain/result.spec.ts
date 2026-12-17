import { Result, ResultAsync } from './result';

const half = (value: number): Result<number, 'ODD'> =>
  value % 2 === 0 ? Result.ok(value / 2) : Result.err('ODD');

const halfAsync = (value: number): Promise<Result<number, 'ODD'>> => Promise.resolve(half(value));

const describeOutcome = (result: Result<number, string>): string =>
  result.match(
    (value) => `value ${value}`,
    (error) => `error ${error}`,
  );

describe('Result', () => {
  it('runs every step while they succeed', () => {
    const result = Result.ok(12)
      .andThen(half)
      .map((value) => value + 2)
      .andThen(half);

    expect(describeOutcome(result)).toBe('value 4');
  });

  it('skips the remaining steps after the first failure', () => {
    const nextStep = jest.fn(half);

    const result = Result.ok(3).andThen(half).andThen(nextStep).map(nextStep);

    expect(nextStep).not.toHaveBeenCalled();
    expect(
      result.match(
        () => 'ok',
        (error) => error,
      ),
    ).toBe('ODD');
  });

  it('transforms the error and leaves a success untouched', () => {
    const toMessage = (error: string): string => `code ${error}`;

    expect(describeOutcome(half(3).mapError(toMessage))).toBe('error code ODD');
    expect(describeOutcome(half(4).mapError(toMessage))).toBe('value 2');
  });
});

describe('ResultAsync', () => {
  it('chains synchronous and asynchronous steps', async () => {
    const result = await Result.ok(16)
      .toAsync()
      .andThen(halfAsync)
      .andThen(half)
      .andThen((value) => ResultAsync.from(halfAsync(value)))
      .map((value) => Promise.resolve(value + 1));

    expect(describeOutcome(result)).toBe('value 3');
  });

  it('skips the remaining steps after the first failure', async () => {
    const nextStep = jest.fn(halfAsync);

    const outcome = await ResultAsync.from(halfAsync(3))
      .andThen(nextStep)
      .mapError((error) => `code ${error}`)
      .match(
        () => 'ok',
        (error) => error,
      );

    expect(nextStep).not.toHaveBeenCalled();
    expect(outcome).toBe('code ODD');
  });

  it('keeps unexpected faults as rejections', async () => {
    const fault = new Error('connection lost');

    const result = Result.ok(1)
      .toAsync()
      .andThen(() => Promise.reject<Result<number, 'ODD'>>(fault));

    await expect(result).rejects.toBe(fault);
  });
});
