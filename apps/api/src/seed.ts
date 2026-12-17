import { DynamoProductRepository } from './modules/products/infrastructure/dynamo-product-repository';
import { SAMPLE_PRODUCTS } from './modules/products/infrastructure/sample-products';
import { seedProducts } from './modules/products/infrastructure/seed-products';
import { createDocumentClient } from './shared/infrastructure/dynamodb/document-client';

async function seed(tableName: string | undefined): Promise<void> {
  if (!tableName) {
    throw new Error('TABLE_NAME is required');
  }
  const repository = new DynamoProductRepository(createDocumentClient(), tableName);
  const added = await seedProducts(repository, SAMPLE_PRODUCTS);
  process.stdout.write(`${added} products added, ${SAMPLE_PRODUCTS.length - added} kept\n`);
}

void seed(process.env.TABLE_NAME);
