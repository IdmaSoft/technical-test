import { storeApi } from '../../shared/api/store-api';

export interface Product {
  id: string;
  name: string;
  description: string;
  priceInCents: number;
  currency: 'COP';
  imageUrl: string;
  stock: number;
}

const productsApi = storeApi.injectEndpoints({
  endpoints: (build) => ({
    getProducts: build.query<Product[], void>({
      query: () => ({ path: '/products' }),
      providesTags: ['Products'],
    }),
  }),
});

export const { useGetProductsQuery } = productsApi;
