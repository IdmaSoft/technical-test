import { type Product } from '../domain/product';
import { type DynamoProductRepository } from './dynamo-product-repository';

/** Adds the products that are missing and returns how many. Existing stock is kept. */
export async function seedProducts(
  repository: Pick<DynamoProductRepository, 'addIfMissing'>,
  products: readonly Product[],
): Promise<number> {
  const results = await Promise.all(products.map((product) => repository.addIfMissing(product)));
  return results.filter(Boolean).length;
}
