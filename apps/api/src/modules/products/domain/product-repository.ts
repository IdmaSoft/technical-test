import { type Product } from './product';

/** Port to the storage of products. */
export abstract class ProductRepository {
  abstract findAll(): Promise<Product[]>;
  abstract findById(id: string): Promise<Product | undefined>;
}
