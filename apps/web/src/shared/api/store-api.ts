import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from './base-query';

/** Server state of the app. Each feature injects its own endpoints. */
export const storeApi = createApi({
  reducerPath: 'api',
  baseQuery,
  tagTypes: ['Products'],
  endpoints: () => ({}),
});
