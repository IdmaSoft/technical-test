import 'reflect-metadata';
import { Expose, plainToInstance, Type } from 'class-transformer';
import { IsIn, IsInt, Max, Min, validateSync } from 'class-validator';

const ENVIRONMENTS = ['development', 'test', 'production'] as const;

/** Settings of the API. Property names match the environment variables. */
export class AppConfig {
  @Expose()
  @IsIn(ENVIRONMENTS)
  readonly NODE_ENV!: (typeof ENVIRONMENTS)[number];

  @Expose()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(65535)
  readonly PORT: number = 3000;
}

/**
 * Reads the settings from the environment or throws naming every invalid one.
 * Values are never part of the message because they can be secrets.
 */
export function loadAppConfig(env: NodeJS.ProcessEnv): AppConfig {
  const config = plainToInstance(AppConfig, env, {
    excludeExtraneousValues: true,
    exposeDefaultValues: true,
  });
  const problems = validateSync(config).flatMap((error) => Object.values(error.constraints ?? {}));

  if (problems.length > 0) {
    throw new Error(`Invalid configuration: ${problems.join('; ')}`);
  }
  return config;
}
