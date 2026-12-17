import { CfnOutput, RemovalPolicy, Stack, type StackProps, Tags } from 'aws-cdk-lib';
import { AttributeType, BillingMode, Table } from 'aws-cdk-lib/aws-dynamodb';
import { type Construct } from 'constructs';
import { Api } from './api';
import { Website } from './website';

export class StoreStack extends Stack {
  constructor(scope: Construct, id: string, props: StackProps) {
    super(scope, id, props);

    const table = new Table(this, 'Table', {
      partitionKey: { name: 'pk', type: AttributeType.STRING },
      sortKey: { name: 'sk', type: AttributeType.STRING },
      billingMode: BillingMode.PAY_PER_REQUEST,
      removalPolicy: RemovalPolicy.DESTROY,
    });
    const api = new Api(this, 'Api', { table });
    const website = new Website(this, 'Website', { api: api.http });

    Tags.of(this).add('project', 'store');
    new CfnOutput(this, 'StoreUrl', {
      value: `https://${website.distribution.distributionDomainName}`,
    });
    new CfnOutput(this, 'TableName', { value: table.tableName });
  }
}
