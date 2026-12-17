import { configureStore } from '@reduxjs/toolkit';
import { checkoutReducer } from '../features/checkout/checkout-slice';

/** Creates an isolated store, so each test can have its own. */
export function createStore() {
  return configureStore({
    reducer: { checkout: checkoutReducer },
  });
}

export type AppStore = ReturnType<typeof createStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
