import { type INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { type App } from 'supertest/types';
import { AppModule } from '../../../app.module';
import { configureApp } from '../../../configure-app';
import { ProductRepository } from '../domain/product-repository';
import { SAMPLE_PRODUCTS } from './sample-products';

describe('products API', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication();
    app.useLogger(false);
    configureApp(app);
    await app.init();
  });

  afterEach(() => jest.restoreAllMocks());

  afterAll(async () => {
    await app.close();
  });

  it('lists every product with its price and stock', async () => {
    const response = await request(app.getHttpServer()).get('/api/products');

    expect(response.status).toBe(200);
    expect(response.body).toEqual(SAMPLE_PRODUCTS);
  });

  it('hides the detail when the storage fails', async () => {
    jest.spyOn(app.get(ProductRepository), 'findAll').mockRejectedValue(new Error('table missing'));

    const response = await request(app.getHttpServer()).get('/api/products');

    expect(response.status).toBe(500);
    expect(response.body).toMatchObject({ code: 'INTERNAL_ERROR' });
    expect(response.text).not.toContain('table missing');
  });

  it('reads one product', async () => {
    const response = await request(app.getHttpServer()).get('/api/products/clay-mug');

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({ id: 'clay-mug', priceInCents: 3_800_000, stock: 12 });
  });

  it('answers 404 for an unknown product', async () => {
    const response = await request(app.getHttpServer()).get('/api/products/unknown');

    expect(response.status).toBe(404);
    expect(response.body).toMatchObject({ code: 'PRODUCT_NOT_FOUND' });
  });

  it('describes the endpoints in the API reference', async () => {
    const response = await request(app.getHttpServer()).get('/api/docs-json');

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty(['paths', '/api/products', 'get']);
    expect(response.body).toHaveProperty(['paths', '/api/products/{id}', 'get']);
  });
});
