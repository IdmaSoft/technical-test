import { render } from '@testing-library/react';
import { type ReactNode } from 'react';
import { Provider } from 'react-redux';
import { createStore } from './app/store';

/** Renders with its own store, which is returned to inspect the state. */
export function renderWithStore(ui: ReactNode) {
  const store = createStore();
  return { store, ...render(<Provider store={store}>{ui}</Provider>) };
}

/** Replaces `fetch` during a test file. Each call receives the next answer. */
export function mockFetch(): jest.Mock {
  const mock = jest.fn();
  const original = globalThis.fetch;
  beforeEach(() => {
    mock.mockReset();
    globalThis.fetch = mock;
  });
  afterAll(() => {
    globalThis.fetch = original;
  });
  return mock;
}

export function jsonResponse(status: number, content: unknown) {
  return { ok: status < 400, status, json: () => Promise.resolve(content) };
}
