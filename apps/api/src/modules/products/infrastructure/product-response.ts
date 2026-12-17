import { ApiProperty } from '@nestjs/swagger';
import { type Product } from '../domain/product';

export class ProductResponse implements Product {
  @ApiProperty({ example: 'clay-mug' })
  id!: string;

  @ApiProperty({ example: 'Clay Mug' })
  name!: string;

  @ApiProperty()
  description!: string;

  @ApiProperty({ example: 3_800_000, description: 'Integer amount in cents' })
  priceInCents!: number;

  @ApiProperty({ enum: ['COP'] })
  currency!: 'COP';

  @ApiProperty({ example: '/images/clay-mug.svg' })
  imageUrl!: string;

  @ApiProperty({ example: 12, description: 'Units available' })
  stock!: number;
}
