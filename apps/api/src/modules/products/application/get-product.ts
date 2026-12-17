import { type AppError } from '../../../shared/domain/app-error';
import { Result } from '../../../shared/domain/result';
import { type Product } from '../domain/product';
import { productNotFound } from '../domain/product-errors';
import { type ProductRepository } from '../domain/product-repository';

export class GetProduct {
  constructor(private readonly products: ProductRepository) {}

  async execute(id: string): Promise<Result<Product, AppError>> {
    const product = await this.products.findById(id);
    return product ? Result.ok(product) : Result.err(productNotFound);
  }
}
