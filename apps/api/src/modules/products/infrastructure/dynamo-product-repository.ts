import { ConditionalCheckFailedException } from '@aws-sdk/client-dynamodb';
import {
  type DynamoDBDocumentClient,
  GetCommand,
  PutCommand,
  QueryCommand,
} from '@aws-sdk/lib-dynamodb';
import { type Product } from '../domain/product';
import { ProductRepository } from '../domain/product-repository';

const PARTITION = 'PRODUCT';

type ProductItem = Omit<Product, 'id'> & { pk: string; sk: string };

function toProduct({ pk: _pk, sk, ...attributes }: ProductItem): Product {
  return { id: sk, ...attributes };
}

export class DynamoProductRepository extends ProductRepository {
  constructor(
    private readonly client: DynamoDBDocumentClient,
    private readonly tableName: string,
  ) {
    super();
  }

  async findAll(): Promise<Product[]> {
    const { Items = [] } = await this.client.send(
      new QueryCommand({
        TableName: this.tableName,
        KeyConditionExpression: 'pk = :pk',
        ExpressionAttributeValues: { ':pk': PARTITION },
      }),
    );
    return (Items as ProductItem[]).map(toProduct);
  }

  async findById(id: string): Promise<Product | undefined> {
    const { Item } = await this.client.send(
      new GetCommand({ TableName: this.tableName, Key: { pk: PARTITION, sk: id } }),
    );
    return Item && toProduct(Item as ProductItem);
  }

  /** Adds a product and returns false, without changes, when it already exists. */
  async addIfMissing({ id, ...attributes }: Product): Promise<boolean> {
    try {
      await this.client.send(
        new PutCommand({
          TableName: this.tableName,
          Item: { pk: PARTITION, sk: id, ...attributes },
          ConditionExpression: 'attribute_not_exists(pk)',
        }),
      );
      return true;
    } catch (error) {
      if (error instanceof ConditionalCheckFailedException) {
        return false;
      }
      throw error;
    }
  }
}
