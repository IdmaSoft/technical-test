import { configureStore } from '@reduxjs/toolkit';
import { checkoutReducer } from '../features/checkout/checkout-slice';
import { storeApi } from '../shared/api/store-api';

/** Creates an isolated store, so each test can have its own. */
export function createStore() {
  return configureStore({
    reducer: { checkout: checkoutReducer, [storeApi.reducerPath]: storeApi.reducer },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(storeApi.middleware),
  });
}

export type AppStore = ReturnType<typeof createStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
