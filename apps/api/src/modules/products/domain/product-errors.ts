import { type AppError } from '../../../shared/domain/app-error';

export const productNotFound: AppError = {
  kind: 'NOT_FOUND',
  code: 'PRODUCT_NOT_FOUND',
  message: 'The product does not exist.',
};
