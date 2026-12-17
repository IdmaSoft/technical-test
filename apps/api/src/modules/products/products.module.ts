import { Module } from '@nestjs/common';
import { AppConfig } from '../../shared/infrastructure/config/app-config';
import { createDocumentClient } from '../../shared/infrastructure/dynamodb/document-client';
import { GetProduct } from './application/get-product';
import { ListProducts } from './application/list-products';
import { ProductRepository } from './domain/product-repository';
import { DynamoProductRepository } from './infrastructure/dynamo-product-repository';
import { MemoryProductRepository } from './infrastructure/memory-product-repository';
import { ProductsController } from './infrastructure/products.controller';
import { SAMPLE_PRODUCTS } from './infrastructure/sample-products';

@Module({
  controllers: [ProductsController],
  providers: [
    {
      provide: ProductRepository,
      inject: [AppConfig],
      useFactory: ({ DATA_SOURCE, TABLE_NAME }: AppConfig) =>
        DATA_SOURCE === 'dynamodb'
          ? new DynamoProductRepository(createDocumentClient(), TABLE_NAME)
          : new MemoryProductRepository(SAMPLE_PRODUCTS),
    },
    {
      provide: ListProducts,
      inject: [ProductRepository],
      useFactory: (products: ProductRepository) => new ListProducts(products),
    },
    {
      provide: GetProduct,
      inject: [ProductRepository],
      useFactory: (products: ProductRepository) => new GetProduct(products),
    },
  ],
})
export class ProductsModule {}
