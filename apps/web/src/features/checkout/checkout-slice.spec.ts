import { createStore } from '../../app/store';
import { selectStep, stepChanged } from './checkout-slice';

describe('checkout', () => {
  it('starts on the product page', () => {
    expect(selectStep(createStore().getState())).toBe('product');
  });

  it('moves to another step', () => {
    const store = createStore();

    store.dispatch(stepChanged('summary'));

    expect(selectStep(store.getState())).toBe('summary');
  });
});
