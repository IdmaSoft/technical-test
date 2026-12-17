import { screen } from '@testing-library/react';
import { jsonResponse, mockFetch, renderWithStore } from '../test-utils';
import { App } from './app';

describe('App', () => {
  const fetchMock = mockFetch();

  it('opens on the product page of the store', async () => {
    fetchMock.mockResolvedValue(jsonResponse(200, []));

    renderWithStore(<App />);

    expect(screen.getByRole('banner')).toHaveTextContent('Andina Store');
    expect(screen.getByRole('heading', { level: 1, name: 'Our products' })).toBeInTheDocument();
    expect(await screen.findByRole('list')).toBeInTheDocument();
  });
});
