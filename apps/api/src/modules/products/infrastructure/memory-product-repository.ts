import { type Product } from '../domain/product';
import { ProductRepository } from '../domain/product-repository';

export class MemoryProductRepository extends ProductRepository {
  private readonly products: Map<string, Product>;

  constructor(products: readonly Product[]) {
    super();
    this.products = new Map(products.map((product) => [product.id, product]));
  }

  findAll(): Promise<Product[]> {
    return Promise.resolve([...this.products.values()]);
  }

  findById(id: string): Promise<Product | undefined> {
    return Promise.resolve(this.products.get(id));
  }
}
