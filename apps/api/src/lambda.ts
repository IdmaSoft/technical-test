import serverlessExpress from '@codegenie/serverless-express';
import { NestFactory } from '@nestjs/core';
import {
  type APIGatewayProxyEventV2,
  type APIGatewayProxyResultV2,
  type Context,
} from 'aws-lambda';
import { type Express } from 'express';
import { AppModule } from './app.module';
import { configureApp } from './configure-app';

type Server = (event: APIGatewayProxyEventV2, context: Context) => Promise<APIGatewayProxyResultV2>;

async function createServer(): Promise<Server> {
  const app = await NestFactory.create(AppModule, { logger: ['error', 'warn'] });
  configureApp(app);
  await app.init();
  // The published type still asks for the callback that Node.js 24 functions do not receive.
  return serverlessExpress({
    app: app.getHttpAdapter().getInstance() as Express,
  }) as unknown as Server;
}

let server: Promise<Server> | undefined;

/** Answers API Gateway events. The application is created once per Lambda instance. */
export async function handler(
  event: APIGatewayProxyEventV2,
  context: Context,
): Promise<APIGatewayProxyResultV2> {
  server ??= createServer();
  return (await server)(event, context);
}
