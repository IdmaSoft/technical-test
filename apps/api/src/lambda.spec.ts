import { type APIGatewayProxyEventV2, type Context } from 'aws-lambda';
import { NestFactory } from '@nestjs/core';
import { handler } from './lambda';

function getEvent(path: string): APIGatewayProxyEventV2 {
  return {
    version: '2.0',
    routeKey: '$default',
    rawPath: path,
    rawQueryString: '',
    headers: { host: 'example.com' },
    requestContext: {
      http: { method: 'GET', path, protocol: 'HTTP/1.1', sourceIp: '127.0.0.1', userAgent: 'test' },
      stage: '$default',
    },
    isBase64Encoded: false,
  } as unknown as APIGatewayProxyEventV2;
}

describe('Lambda entry point', () => {
  it('answers API Gateway events with a single application', async () => {
    const create = jest.spyOn(NestFactory, 'create');

    const health = await handler(getEvent('/api/health'), {} as Context);
    const product = await handler(getEvent('/api/products/clay-mug'), {} as Context);

    expect(health).toMatchObject({ statusCode: 200, body: '{"status":"ok"}' });
    expect(product).toMatchObject({ statusCode: 200 });
    expect(health).toHaveProperty(['headers', 'x-content-type-options'], 'nosniff');
    expect(create).toHaveBeenCalledTimes(1);
  });
});
