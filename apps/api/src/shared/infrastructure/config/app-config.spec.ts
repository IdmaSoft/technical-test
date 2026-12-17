import { Test } from '@nestjs/testing';
import { type AppConfig, loadAppConfig } from './app-config';
import { ConfigModule } from './config.module';

const required = { NODE_ENV: 'test', DATA_SOURCE: 'memory' };

describe('loadAppConfig', () => {
  it('reads valid settings', () => {
    const config = loadAppConfig({ ...required, NODE_ENV: 'production', PORT: '8080' });

    expect(config).toMatchObject({ NODE_ENV: 'production', PORT: 8080 });
  });

  it('uses port 3000 when it is not set', () => {
    expect(loadAppConfig(required).PORT).toBe(3000);
  });

  it('ignores variables that are not declared', () => {
    const config = loadAppConfig({ ...required, OTHER_SECRET: 'x' });

    expect(config).not.toHaveProperty('OTHER_SECRET');
  });

  it('names a required setting that is missing', () => {
    expect(() => loadAppConfig({})).toThrow(/Invalid configuration: NODE_ENV/);
  });

  it('requires the table name only with DynamoDB', () => {
    const dynamo = { ...required, DATA_SOURCE: 'dynamodb' };

    expect(() => loadAppConfig(dynamo)).toThrow(/TABLE_NAME/);
    expect(loadAppConfig({ ...dynamo, TABLE_NAME: 'store' }).TABLE_NAME).toBe('store');
  });

  it.each(['abc', '', '0', '70000', '80.5'])('rejects the port "%s"', (PORT) => {
    expect(() => loadAppConfig({ ...required, PORT })).toThrow(/PORT/);
  });

  it('names every invalid setting without showing its value', () => {
    const load = (): AppConfig => loadAppConfig({ NODE_ENV: 'secret-a', PORT: 'secret-b' });

    expect(load).toThrow(/NODE_ENV.*PORT/);
    expect(load).not.toThrow(/secret/);
  });
});

describe('ConfigModule', () => {
  const originalEnvironment = process.env.NODE_ENV;

  afterEach(() => {
    process.env.NODE_ENV = originalEnvironment;
  });

  it('stops the startup when the configuration is invalid', async () => {
    process.env.NODE_ENV = 'unknown';

    const startup = Test.createTestingModule({ imports: [ConfigModule] }).compile();

    await expect(startup).rejects.toThrow(/NODE_ENV/);
  });
});
