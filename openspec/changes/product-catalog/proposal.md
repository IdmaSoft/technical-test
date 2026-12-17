# Proposal

## Why

The purchase starts on a page that shows what the store sells, its price and the units left. The payment and checkout changes need those products and that stock to exist first.

## What Changes

- Add API endpoints to list the products and to read one of them, including price and available units.
- Seed the database with sample products. There is no endpoint to create them.
- Add the product page of the web app, with loading, error and sold-out states.
- Publish the API reference at `/api/docs`.

Out of scope: buying, changing stock, search, pagination and product management.

## Capabilities

### New Capabilities

- `product-catalog`: what the store sells, its price and its available units, through the API and on the product page.

### Modified Capabilities

None.

## Impact

- **API**: `GET /api/products`, `GET /api/products/:id` and `/api/docs`.
- **Configuration**: new `DATA_SOURCE` and `TABLE_NAME` settings.
- **Data**: first items of the store table.
- **Dependencies**: DynamoDB client and NestJS Swagger.
