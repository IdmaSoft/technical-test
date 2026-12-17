import { Stack, type StackProps, Tags } from 'aws-cdk-lib';
import { type Construct } from 'constructs';

/** Resources of the store. The deployment change adds the hosting, the API and the table. */
export class StoreStack extends Stack {
  constructor(scope: Construct, id: string, props: StackProps) {
    super(scope, id, props);

    Tags.of(this).add('project', 'store');
  }
}
