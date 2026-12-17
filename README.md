# Andina Store

Online store where a customer buys a product with a credit card through an external payment gateway, always in sandbox mode.

> Work in progress. The base of the project is ready. The catalog, payments, checkout and public deployment are being added in separate pull requests.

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

| Method | Path          | Purpose                         |
| ------ | ------------- | ------------------------------- |
| GET    | `/api/health` | Reports that the API is running |

Every error has the same format. `details` appears only when fields are not valid:

```json
{
  "code": "VALIDATION_ERROR",
  "message": "Some fields are not valid.",
  "details": [{ "field": "units", "message": "units must not be less than 1" }]
}
```

## Test coverage

| Application | Statements | Branches | Functions | Lines |
| ----------- | ---------- | -------- | --------- | ----- |
| API         | 100%       | 90.62%   | 100%      | 100%  |
| Web         | 100%       | 100%     | 100%      | 100%  |

## Security

- Secrets live in environment variables and are never committed.
- The API sends security headers, rejects undeclared fields and hides internal errors.
- The API refuses to start with an invalid configuration and never prints its values.
