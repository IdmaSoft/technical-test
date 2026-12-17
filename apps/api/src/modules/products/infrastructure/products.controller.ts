import { Controller, Get, Param } from '@nestjs/common';
import { ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ErrorBody } from '../../../shared/infrastructure/http/error-response';
import { unwrapResult } from '../../../shared/infrastructure/http/unwrap-result';
import { GetProduct } from '../application/get-product';
import { ListProducts } from '../application/list-products';
import { ProductResponse } from './product-response';

@ApiTags('products')
@Controller('products')
export class ProductsController {
  constructor(
    private readonly listProducts: ListProducts,
    private readonly getProduct: GetProduct,
  ) {}

  @Get()
  @ApiOperation({ summary: 'List the products with their available units' })
  @ApiOkResponse({ type: [ProductResponse] })
  list(): Promise<ProductResponse[]> {
    return this.listProducts.execute();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Read one product' })
  @ApiOkResponse({ type: ProductResponse })
  @ApiNotFoundResponse({ type: ErrorBody })
  async get(@Param('id') id: string): Promise<ProductResponse> {
    return unwrapResult(await this.getProduct.execute(id));
  }
}
