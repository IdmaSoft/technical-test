import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { jsonResponse, mockFetch, renderWithStore } from '../../test-utils';
import { Catalog } from './catalog';
import { type Product } from './products-api';

const product = (changes: Partial<Product>): Product => ({
  id: 'clay-mug',
  name: 'Clay Mug',
  description: 'Holds 350 ml',
  priceInCents: 3_800_000,
  currency: 'COP',
  imageUrl: '/images/clay-mug.svg',
  stock: 12,
  ...changes,
});

describe('Catalog', () => {
  const fetchMock = mockFetch();

  it('shows every product with its price and units', async () => {
    fetchMock.mockResolvedValue(
      jsonResponse(200, [
        product({}),
        product({ id: 'palm-hat', name: 'Palm Hat', priceInCents: 13_900_000, stock: 1 }),
      ]),
    );

    renderWithStore(<Catalog />);
    expect(screen.getByRole('status', { name: 'Loading products' })).toBeInTheDocument();

    const [mug, hat] = await screen.findAllByRole('article');
    expect(mug).toHaveTextContent(/Clay Mug.*Holds 350 ml.*\$\s?38\.000.*12 units available/);
    expect(hat).toHaveTextContent(/Palm Hat.*\$\s?139\.000.*1 unit available/);
    expect(within(mug as HTMLElement).getByRole('img', { name: 'Clay Mug' })).toHaveAttribute(
      'src',
      '/images/clay-mug.svg',
    );
  });

  it('shows a product without units as sold out', async () => {
    fetchMock.mockResolvedValue(jsonResponse(200, [product({ stock: 0 })]));

    renderWithStore(<Catalog />);

    expect(await screen.findByText('Sold out')).toBeInTheDocument();
  });

  it('loads at once only the images that are visible when the page opens', async () => {
    fetchMock.mockResolvedValue(
      jsonResponse(
        200,
        ['a', 'b', 'c'].map((id) => product({ id, name: id })),
      ),
    );

    renderWithStore(<Catalog />);

    const images = await screen.findAllByRole('img');
    expect(images.map((image) => image.getAttribute('loading'))).toEqual([
      'eager',
      'eager',
      'lazy',
    ]);
  });

  it('explains a failure and lets the customer try again', async () => {
    fetchMock.mockRejectedValueOnce(new TypeError('Failed to fetch'));
    renderWithStore(<Catalog />);
    expect(await screen.findByRole('alert')).toHaveTextContent('We could not connect');

    fetchMock.mockResolvedValue(jsonResponse(200, [product({})]));
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }));

    expect(await screen.findByRole('article')).toHaveTextContent('Clay Mug');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});
