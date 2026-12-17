# Design

## Context

See proposal.md for the motivation. The storage is DynamoDB in the cloud, and the development machine cannot run it locally.

## Goals / Non-Goals

**Goals:**

- The same use cases run against memory or DynamoDB, selected by configuration.
- A table design that also fits customers, transactions and deliveries.

**Non-Goals:**

- Changing stock. The payment change adds that operation and its rules.

## Decisions

### One table with generic keys
All entities share one table with a partition key `pk` and a sort key `sk`. A payment must change stock, the transaction and the delivery at once, and a single table keeps that in one atomic write.

| Entity  | pk        | sk         | Attributes                                                |
| ------- | --------- | ---------- | --------------------------------------------------------- |
| Product | `PRODUCT` | product id | name, description, priceInCents, currency, imageUrl, stock |

Listing products is one query on a small partition. A separate table per entity was discarded because it only adds resources to manage.

### Memory adapter for development
`DATA_SOURCE=memory` starts the API with the sample products and no cloud access. `DATA_SOURCE=dynamodb` requires `TABLE_NAME`. The setting has no default, so production cannot use memory by mistake.

### Money in cents
Prices are integers in cents, the unit the payment gateway expects. Only the web app formats them.

### Own illustrations
Product images are small SVG files in the web app. They load fast, stay sharp on any screen and have no license issues.

## Risks / Trade-offs

- [Memory data is lost when the API restarts] → It is only for development and tests.
- [A single partition holds every product] → Enough for a small catalog. A larger one would need another key.
