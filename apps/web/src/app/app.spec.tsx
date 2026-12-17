import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { App } from './app';
import { createStore } from './store';

describe('App', () => {
  it('opens on the product page of the store', () => {
    render(
      <Provider store={createStore()}>
        <App />
      </Provider>,
    );

    expect(screen.getByRole('banner')).toHaveTextContent('Andina Store');
    expect(screen.getByRole('heading', { level: 1, name: 'Our products' })).toBeInTheDocument();
    expect(screen.getByRole('main')).toHaveAttribute('data-step', 'product');
  });
});
