import { type BaseQueryFn } from '@reduxjs/toolkit/query';
import { API_URL } from '../config/env';
import { type ApiError, isApiError, NETWORK_ERROR, UNEXPECTED_ERROR } from './api-error';

export interface ApiRequest {
  path: string;
  method?: 'GET' | 'POST';
  body?: unknown;
  headers?: Record<string, string>;
}

/** Calls the API and reports every failure as an `ApiError`. */
export const baseQuery: BaseQueryFn<ApiRequest, unknown, ApiError> = async (
  { path, method = 'GET', body, headers },
  { signal },
) => {
  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      signal,
      headers: {
        ...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
        ...headers,
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    return { error: NETWORK_ERROR };
  }

  try {
    const content: unknown = await response.json();
    if (response.ok) {
      return { data: content };
    }
    return { error: isApiError(content) ? content : UNEXPECTED_ERROR };
  } catch {
    return { error: UNEXPECTED_ERROR };
  }
};
