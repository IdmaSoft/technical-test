import { createStore } from '../../app/store';
import { type ApiRequest } from './base-query';
import { storeApi } from './store-api';

const testApi = storeApi.injectEndpoints({
  endpoints: (build) => ({
    send: build.mutation<unknown, ApiRequest>({ query: (request) => request }),
  }),
});

const fetchMock = jest.fn();

function respond(status: number, json: () => Promise<unknown>): void {
  fetchMock.mockResolvedValue({ ok: status < 400, status, json });
}

const send = (request: ApiRequest) =>
  createStore().dispatch(testApi.endpoints.send.initiate(request));

describe('API client', () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    fetchMock.mockReset();
    globalThis.fetch = fetchMock;
  });

  afterAll(() => {
    globalThis.fetch = originalFetch;
  });

  it('returns the content of a successful answer', async () => {
    respond(200, () => Promise.resolve({ status: 'ok' }));

    const { data } = await send({ path: '/health' });

    expect(data).toEqual({ status: 'ok' });
    expect(fetchMock).toHaveBeenCalledWith(
      '/api/health',
      expect.objectContaining({ method: 'GET', body: undefined, headers: {} }),
    );
  });

  it('sends the body as JSON together with extra headers', async () => {
    respond(201, () => Promise.resolve({}));

    await send({ path: '/orders', method: 'POST', body: { units: 1 }, headers: { 'X-Key': 'a' } });

    expect(fetchMock).toHaveBeenCalledWith(
      '/api/orders',
      expect.objectContaining({
        method: 'POST',
        body: '{"units":1}',
        headers: { 'Content-Type': 'application/json', 'X-Key': 'a' },
      }),
    );
  });

  it('keeps the error described by the API', async () => {
    const error = { code: 'OUT_OF_STOCK', message: 'No units left' };
    respond(409, () => Promise.resolve(error));

    expect((await send({ path: '/orders' })).error).toEqual(error);
  });

  it('reports a connection failure', async () => {
    fetchMock.mockRejectedValue(new TypeError('Failed to fetch'));

    expect((await send({ path: '/health' })).error).toMatchObject({ code: 'NETWORK_ERROR' });
  });

  it.each([
    ['an error with another format', 502, () => Promise.resolve({ reason: 'gateway' })],
    ['an answer that is not JSON', 200, () => Promise.reject(new SyntaxError('Unexpected token'))],
  ])('reports %s as unexpected', async (_case, status, json) => {
    respond(status, json);

    expect((await send({ path: '/health' })).error).toMatchObject({ code: 'UNEXPECTED_ERROR' });
  });
});
