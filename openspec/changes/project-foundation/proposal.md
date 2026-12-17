# Proposal

## Why

The repository only contains planning files. Every later feature (catalog, payments, checkout, deployment) needs a shared base where the web app, the API and the infrastructure build, test and pass quality checks in the same way. Setting the 80% coverage threshold and the secret rules now is cheaper than adding them at the end.

## What Changes

- Add a monorepo with three workspaces: `apps/web`, `apps/api` and `infra`.
- Add an API that starts, reports its health, validates its configuration and input, and returns errors in one format.
- Add a web app shell with its global state store, ready to receive the checkout screens.
- Add an infrastructure workspace that synthesizes, without deploying anything.
- Add linting, formatting, type checking and unit tests, with coverage above 80% required in the web app and the API.
- Add a CI workflow that runs those checks on every pull request.
- Add an `.env.example` without real values and a first README.

Out of scope: products, stock, payments, checkout screens, database tables and any deployment.

## Capabilities

### New Capabilities

- `api-platform`: behavior shared by every API endpoint: health reporting, error format, input validation, security headers and configuration checks.

### Modified Capabilities

None.

## Impact

- **Code**: new `apps/`, `infra/` and `.github/` directories, plus root configuration files.
- **API**: first endpoint, `GET /api/health`.
- **Dependencies**: NestJS, React, Vite, Redux Toolkit, AWS CDK, Jest and ESLint.
- **External systems**: none. No cloud resources are created and the payment gateway is not called.
