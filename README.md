# Andina Store

Online store where a customer buys a product with a credit card through an external payment gateway, always in sandbox mode.

> Work in progress. The product catalog is ready. Payments, checkout and public deployment are being added in separate branches.

## Stack

| Part           | Technology                                                   |
| -------------- | ------------------------------------------------------------ |
| Web            | React, Vite, Redux Toolkit                                   |
| API            | NestJS, hexagonal architecture, Railway Oriented Programming |
| Infrastructure | AWS CDK                                                      |
| Tests          | Jest, Testing Library, Supertest                             |

## Structure

```
apps/
  api/src/
    modules/<name>/     one folder per business module
      domain/           entities, rules and ports
      application/      use cases
      infrastructure/   controllers, persistence and external clients
    shared/             Result type, configuration and HTTP errors
  web/src/
    app/                store and layout
    features/           one folder per feature
    shared/             API client, configuration and styles
infra/                  cloud resources defined as code
openspec/               plan and specifications of each change
```

Dependencies only point inward: `infrastructure → application → domain`. The linter fails when a business rule imports a framework or the cloud SDK.

## Getting started

Requires Node.js 22.12 or later. Docker is not needed.

```bash
npm install
cp apps/api/.env.example apps/api/.env
```

Start the API and the web app in two terminals:

```bash
npm run dev -w apps/api
npm run dev -w apps/web
```

The web app opens at <http://localhost:5173> and forwards `/api` to the API at <http://localhost:3000>.

## Commands

| Command                  | Purpose                                           |
| ------------------------ | ------------------------------------------------- |
| `npm test`               | Unit tests with coverage. Fails below 80%         |
| `npm run lint`           | Code quality and architecture rules               |
| `npm run format`         | Formats the code                                  |
| `npm run format:check`   | Checks the format                                 |
| `npm run typecheck`      | TypeScript checks                                 |
| `npm run build`          | Builds the API and the web app                    |
| `npm run synth -w infra` | Generates the cloud template without deploying it |

## API

| Method | Path                | Purpose                                 |
| ------ | ------------------- | --------------------------------------- |
| GET    | `/api/health`       | Reports that the API is running         |
| GET    | `/api/products`     | Products with price and available units |
| GET    | `/api/products/:id` | One product                             |

The interactive reference (Swagger) is at `/api/docs` and its JSON at `/api/docs-json`.

Every error has the same format. `details` appears only when fields are not valid:

```json
{
  "code": "VALIDATION_ERROR",
  "message": "Some fields are not valid.",
  "details": [{ "field": "units", "message": "units must not be less than 1" }]
}
```

## Data model

One DynamoDB table, `pk` as partition key and `sk` as sort key. Amounts are integers in cents.

| Entity  | pk        | sk         | Attributes                                                 |
| ------- | --------- | ---------- | ---------------------------------------------------------- |
| Product | `PRODUCT` | product id | name, description, priceInCents, currency, imageUrl, stock |

With `DATA_SOURCE=memory`, the default of `.env.example`, the API starts with sample products and needs no cloud access. To load them into a table, set `TABLE_NAME` and run `npm run seed -w apps/api`. Running it again keeps the current stock.

## Deployment

```
browser -> CloudFront (HTTPS) -> /        S3, private bucket with the web app
                              -> /api/*   API Gateway -> Lambda (NestJS) -> DynamoDB
```

Requires AWS CLI 2.32 or later and an AWS account. Sign in with `aws login`, then:

```bash
npm run build
cd infra
npx cdk bootstrap   # only the first time in an account
npx cdk diff        # shows the changes without applying them
npx cdk deploy      # prints StoreUrl and TableName
```

Load the sample products once, from the root, with the `TableName` of the deployment:

```bash
TABLE_NAME=<TableName> npm run seed -w apps/api
```

`npx cdk destroy` removes everything, including the data.

## Test coverage

| Application | Statements | Branches | Functions | Lines |
| ----------- | ---------- | -------- | --------- | ----- |
| API         | 100%       | 85.96%   | 100%      | 100%  |
| Web         | 96.15%     | 100%     | 100%      | 96.1% |

## Security

- Secrets live in environment variables and are never committed.
- The API sends security headers, rejects undeclared fields and hides internal errors.
- The API refuses to start with an invalid configuration and never prints its values.
