import { join } from 'node:path';
import { Duration, RemovalPolicy } from 'aws-cdk-lib';
import { HttpApi } from 'aws-cdk-lib/aws-apigatewayv2';
import { HttpLambdaIntegration } from 'aws-cdk-lib/aws-apigatewayv2-integrations';
import { type ITable } from 'aws-cdk-lib/aws-dynamodb';
import { Architecture, Runtime } from 'aws-cdk-lib/aws-lambda';
import { NodejsFunction } from 'aws-cdk-lib/aws-lambda-nodejs';
import { LogGroup, RetentionDays } from 'aws-cdk-lib/aws-logs';
import { Construct } from 'constructs';

const ROOT = join(__dirname, '../..');

interface ApiProps {
  table: ITable;
}

/** NestJS running on Lambda behind an HTTP API. */
export class Api extends Construct {
  readonly http: HttpApi;

  constructor(scope: Construct, id: string, { table }: ApiProps) {
    super(scope, id);

    const handler = new NodejsFunction(this, 'Function', {
      description: 'API of the store',
      // Compiled by TypeScript first: esbuild drops the decorator metadata NestJS needs.
      entry: join(ROOT, 'apps/api/dist/lambda.js'),
      projectRoot: ROOT,
      depsLockFilePath: join(ROOT, 'package-lock.json'),
      runtime: Runtime.NODEJS_24_X,
      architecture: Architecture.ARM_64,
      memorySize: 1024,
      timeout: Duration.seconds(28),
      logGroup: new LogGroup(this, 'Logs', {
        retention: RetentionDays.ONE_WEEK,
        removalPolicy: RemovalPolicy.DESTROY,
      }),
      environment: {
        NODE_ENV: 'production',
        DATA_SOURCE: 'dynamodb',
        TABLE_NAME: table.tableName,
      },
      bundling: {
        minify: true,
        keepNames: true,
        // Optional NestJS packages that this API does not use.
        externalModules: [
          '@nestjs/microservices',
          '@nestjs/websockets',
          '@fastify/static',
          'class-transformer/storage',
          'swagger-ui-dist',
        ],
        commandHooks: {
          beforeInstall: () => [],
          beforeBundling: () => [],
          afterBundling: (input, output) => [
            `node "${input}/infra/assets/copy-swagger.mjs" "${input}/node_modules/swagger-ui-dist" "${output}/node_modules/swagger-ui-dist"`,
          ],
        },
      },
    });
    table.grantReadWriteData(handler);

    this.http = new HttpApi(this, 'Http', {
      apiName: 'store-api',
      defaultIntegration: new HttpLambdaIntegration('Integration', handler),
    });
  }
}
