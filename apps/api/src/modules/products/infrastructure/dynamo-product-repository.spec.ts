import { ConditionalCheckFailedException } from '@aws-sdk/client-dynamodb';
import { type DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { createDocumentClient } from '../../../shared/infrastructure/dynamodb/document-client';
import { type Product } from '../domain/product';
import { DynamoProductRepository } from './dynamo-product-repository';
import { SAMPLE_PRODUCTS } from './sample-products';
import { seedProducts } from './seed-products';

const [product] = SAMPLE_PRODUCTS as [Product];
const { id, ...attributes } = product;
const item = { pk: 'PRODUCT', sk: id, ...attributes };

describe('DynamoProductRepository', () => {
  const client: DynamoDBDocumentClient = createDocumentClient();
  const send = jest.spyOn(client, 'send') as unknown as jest.Mock;
  const repository = new DynamoProductRepository(client, 'store');

  beforeEach(() => send.mockReset());

  it('lists the products of the table', async () => {
    send.mockResolvedValue({ Items: [item] });

    expect(await repository.findAll()).toEqual([product]);
    expect(send).toHaveBeenCalledWith(
      expect.objectContaining({
        input: expect.objectContaining({
          TableName: 'store',
          ExpressionAttributeValues: { ':pk': 'PRODUCT' },
        }) as unknown,
      }),
    );
  });

  it('returns an empty list when there are no products', async () => {
    send.mockResolvedValue({});

    expect(await repository.findAll()).toEqual([]);
  });

  it('reads one product by its key', async () => {
    send.mockResolvedValue({ Item: item });

    expect(await repository.findById(id)).toEqual(product);
    expect(send).toHaveBeenCalledWith(
      expect.objectContaining({ input: { TableName: 'store', Key: { pk: 'PRODUCT', sk: id } } }),
    );
  });

  it('returns undefined for an unknown product', async () => {
    send.mockResolvedValue({});

    expect(await repository.findById('unknown')).toBeUndefined();
  });

  describe('seed', () => {
    it('adds the missing products without replacing the existing ones', async () => {
      send
        .mockRejectedValueOnce(
          new ConditionalCheckFailedException({ message: 'exists', $metadata: {} }),
        )
        .mockResolvedValue({});

      expect(await seedProducts(repository, SAMPLE_PRODUCTS)).toBe(SAMPLE_PRODUCTS.length - 1);
      expect(send).toHaveBeenCalledWith(
        expect.objectContaining({
          input: expect.objectContaining({
            ConditionExpression: 'attribute_not_exists(pk)',
          }) as unknown,
        }),
      );
    });

    it('reports other storage failures', async () => {
      send.mockRejectedValue(new Error('no access'));

      await expect(seedProducts(repository, [product])).rejects.toThrow('no access');
    });
  });
});
