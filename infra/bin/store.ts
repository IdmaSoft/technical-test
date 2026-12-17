import { App } from 'aws-cdk-lib';
import { StoreStack } from '../lib/store-stack';

const app = new App();

new StoreStack(app, 'Store', {
  description: 'Online store: web app, API and database',
  env: { region: 'us-east-2' },
});
