import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

/** Screens of the purchase. After `result` the customer returns to `product`. */
export type CheckoutStep = 'product' | 'details' | 'summary' | 'result';

interface CheckoutState {
  step: CheckoutStep;
}

const initialState: CheckoutState = { step: 'product' };

const checkoutSlice = createSlice({
  name: 'checkout',
  initialState,
  reducers: {
    stepChanged(state, action: PayloadAction<CheckoutStep>) {
      state.step = action.payload;
    },
  },
  selectors: {
    selectStep: (state) => state.step,
  },
});

export const { stepChanged } = checkoutSlice.actions;
export const { selectStep } = checkoutSlice.selectors;
export const checkoutReducer = checkoutSlice.reducer;
