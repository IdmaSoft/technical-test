# Design

## Context

See proposal.md for the motivation. The constraints that shape the approach are:

- The web app must use React or Vue with Redux or Vuex. The API must use NestJS when written in TypeScript. Unit tests must use Jest.
- The development machine has Node 24 and npm 11. It has no Docker, and its `pnpm` command does not work.
- The repository is public and must not name the payment company or contain credentials.

## Goals / Non-Goals

**Goals:**

- One command each to install, lint, type check, test and build everything.
- A module layout where business rules do not depend on NestJS, AWS or the payment gateway.
- The same checks locally and in CI.

**Non-Goals:**

- Choosing table keys or the data model. That belongs to the catalog and payment changes.
- Adding packages shared between the web app and the API before there is something to share.

## Decisions

### npm workspaces
npm ships with Node, so anyone reviewing the project can run it without installing another tool. pnpm is faster and stricter, but it is not working on the development machine and would add a setup step.

### Hexagonal layout by module
```
apps/api/src/
  modules/<name>/
    domain/           entities, rules and ports
    application/      use cases
    infrastructure/   controllers, persistence and external clients
  shared/
    domain/           Result type and base errors
    infrastructure/   configuration, HTTP errors, security headers
```
Dependencies point inward. A lint rule blocks `domain` and `application` from importing `infrastructure`, NestJS, Express, validation libraries or the AWS SDK, so modules wire use cases with factories. Grouping by technical layer was discarded because it spreads each feature across the project.

### A small Result type of our own
Use cases return `Result<T, E>` and chain steps with `map`, `andThen` and their async forms, following Railway Oriented Programming. Expected failures are values, and one HTTP mapper turns them into responses. Exceptions are only for unexpected faults. A library such as `neverthrow` would work, but the type is small and easier to explain without it.

### Versions
- **TypeScript 6.0**, not 7: `ts-jest` requires a version below 7 and `typescript-eslint` one below 6.1.
- **NestJS 11**, not 12: version 12 is published as ES modules, which adds setup and risk with Jest for no benefit to this project.
- Exact versions are fixed by the committed lockfile.

### Jest in both applications
The web app uses Vite to build and Jest with jsdom and Testing Library to test. Jest does not understand `import.meta.env`, so one file reads the environment and tests replace it. Each application fails its test run below 80% of statements, branches, functions or lines. Only entry points, type declarations, test setup and the web environment file are excluded from coverage, so the figure stays honest.

### Configuration through the environment
The API validates its variables once at startup. `.env.example` lists the names with placeholder values, and real values stay in the ignored `.env`. Gateway settings use neutral names that start with `PAYMENT_GATEWAY_`, and are added by the payment change.

### Infrastructure with AWS CDK
The whole project stays in TypeScript. This change only adds a stack that synthesizes. Terraform was discarded because it adds a language and another tool to install.

## Risks / Trade-offs

- [Coverage reached with weak tests] → Review tests by behavior, using the spec scenarios as the base.
- [NestJS on Lambda starts slowly after being idle] → Keep dependencies few and measure in the deployment change.
- [A secret reaches the public repository] → `.gitignore` is the first commit, and staged files are reviewed before each commit.
- [NestJS 11 is not the newest major version] → It can be upgraded later without touching `domain` or `application`.
