import { Body, Controller, Get, type INestApplication, Param, Post } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { Type } from 'class-transformer';
import { IsInt, IsNotEmpty, Min, ValidateNested } from 'class-validator';
import request from 'supertest';
import { type App } from 'supertest/types';
import { configureApp } from '../../../configure-app';
import { type AppError, type ErrorKind } from '../../domain/app-error';
import { Result } from '../../domain/result';
import { unwrapResult } from './unwrap-result';

class Address {
  @IsNotEmpty()
  city!: string;
}

class Order {
  @IsInt()
  @Min(1)
  units!: number;

  @ValidateNested()
  @Type(() => Address)
  @IsNotEmpty()
  address!: Address;
}

const businessLogic = jest.fn();

@Controller('samples')
class SampleController {
  @Post()
  create(@Body() order: Order): { units: number } {
    businessLogic();
    return { units: order.units };
  }

  @Get('fault')
  fault(): void {
    throw new Error('database password is wrong');
  }

  @Get('success')
  success(): string {
    return unwrapResult(Result.ok('done'));
  }

  @Get('failure/:kind')
  failure(@Param('kind') kind: ErrorKind): void {
    const error: AppError = { kind, code: 'SAMPLE_FAILURE', message: 'It failed' };
    unwrapResult(Result.err(error));
  }
}

describe('HTTP contract of the API', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [SampleController],
    }).compile();
    app = moduleRef.createNestApplication();
    app.useLogger(false);
    configureApp(app);
    await app.init();
  });

  beforeEach(() => businessLogic.mockClear());

  afterAll(async () => {
    await app.close();
  });

  const post = (body: object): request.Test =>
    request(app.getHttpServer()).post('/api/samples').send(body);

  describe('security headers', () => {
    it.each([
      ['a successful response', '/api/samples/success'],
      ['an unknown route', '/api/unknown'],
      ['an unexpected failure', '/api/samples/fault'],
    ])('protects %s', async (_case, path) => {
      const { headers } = await request(app.getHttpServer()).get(path);

      expect(headers).toHaveProperty('strict-transport-security');
      expect(headers).toHaveProperty('x-content-type-options', 'nosniff');
      expect(headers).not.toHaveProperty('x-powered-by');
    });
  });

  describe('errors', () => {
    it('describes an unknown route', async () => {
      const response = await request(app.getHttpServer()).get('/api/unknown');

      expect(response.status).toBe(404);
      expect(response.body).toEqual({
        code: 'NOT_FOUND',
        message: expect.any(String) as string,
      });
    });

    it('hides the detail of an unexpected failure', async () => {
      const response = await request(app.getHttpServer()).get('/api/samples/fault');

      expect(response.status).toBe(500);
      expect(response.body).toEqual({
        code: 'INTERNAL_ERROR',
        message: 'Something went wrong. Please try again later.',
      });
    });

    it('rejects a body that is not valid JSON', async () => {
      const response = await request(app.getHttpServer())
        .post('/api/samples')
        .type('json')
        .send('{"units":');

      expect(response.status).toBe(400);
      expect(response.body).toMatchObject({ code: 'BAD_REQUEST' });
    });

    it('rejects a body that is too large', async () => {
      const response = await post({ units: 1, note: 'x'.repeat(200_000) });

      expect(response.status).toBe(413);
      expect(response.body).toMatchObject({ code: 'PAYLOAD_TOO_LARGE' });
    });

    it.each([
      ['INVALID', 422],
      ['NOT_FOUND', 404],
      ['CONFLICT', 409],
      ['UNAVAILABLE', 503],
    ])('maps the failure %s of a use case to status %i', async (kind, status) => {
      const response = await request(app.getHttpServer()).get(`/api/samples/failure/${kind}`);

      expect(response.status).toBe(status);
      expect(response.body).toEqual({ code: 'SAMPLE_FAILURE', message: 'It failed' });
    });

    it('returns the value of a successful use case', async () => {
      const response = await request(app.getHttpServer()).get('/api/samples/success');

      expect(response.status).toBe(200);
      expect(response.text).toBe('done');
    });
  });

  describe('input validation', () => {
    it('accepts a valid body', async () => {
      const response = await post({ units: 2, address: { city: 'Cali' } });

      expect(response.status).toBe(201);
      expect(response.body).toEqual({ units: 2 });
    });

    it('names the invalid fields, including nested ones', async () => {
      const response = await post({ units: 0, address: { city: '' } });

      expect(response.status).toBe(400);
      expect(response.body).toEqual({
        code: 'VALIDATION_ERROR',
        message: 'Some fields are not valid.',
        details: [
          { field: 'units', message: 'units must not be less than 1' },
          { field: 'address.city', message: 'city should not be empty' },
        ],
      });
      expect(businessLogic).not.toHaveBeenCalled();
    });

    it('rejects missing fields', async () => {
      const response = await post({});

      expect(response.status).toBe(400);
      expect(businessLogic).not.toHaveBeenCalled();
    });

    it('rejects an undeclared field', async () => {
      const response = await post({ units: 1, address: { city: 'Cali' }, price: 1 });

      expect(response.status).toBe(400);
      expect(response.body).toMatchObject({ details: [{ field: 'price' }] });
      expect(businessLogic).not.toHaveBeenCalled();
    });
  });
});
