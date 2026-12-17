# Spec Delta

## Purpose

Shows customers what the store sells, how much it costs and how many units are left, so they can choose a product that is available.

## ADDED Requirements

### Requirement: List products
The API SHALL return every product with its identifier, name, description, price in cents, currency, image and available units.

#### Scenario: Products exist
- **WHEN** a client sends `GET /api/products`
- **THEN** the API responds with status 200 and the list of products

#### Scenario: Storage is not reachable
- **WHEN** a client sends `GET /api/products` and the storage fails
- **THEN** the API responds with an error in the uniform format without internal details

### Requirement: Read one product
The API SHALL return a single product by its identifier.

#### Scenario: Product exists
- **WHEN** a client sends `GET /api/products/{id}` with a known identifier
- **THEN** the API responds with status 200 and that product

#### Scenario: Product does not exist
- **WHEN** a client sends `GET /api/products/{id}` with an unknown identifier
- **THEN** the API responds with status 404 and the code `PRODUCT_NOT_FOUND`

### Requirement: Seeded products
The store SHALL be loaded with sample products, and loading them again MUST NOT change the stock of those that already exist.

#### Scenario: Seed runs twice
- **WHEN** the seed runs again after some units were sold
- **THEN** the available units stay as they were

### Requirement: Product page
The web app SHALL show each product with its image, name, description, price in Colombian pesos and available units.

#### Scenario: Products are shown
- **WHEN** the customer opens the store
- **THEN** every product appears with its price and units available

#### Scenario: Product without stock
- **WHEN** a product has no units left
- **THEN** it is shown as sold out

#### Scenario: Products cannot be loaded
- **WHEN** the API does not answer
- **THEN** the page explains the problem and offers to try again
