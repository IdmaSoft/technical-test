# Tasks

## 1. Workspace

- [x] 1.1 Add `.gitignore` as the first commit; verify with `git check-ignore` that the PDF and `.env` files are ignored
- [x] 1.2 Create the npm workspaces `apps/web`, `apps/api` and `infra` with a shared strict TypeScript configuration; verify `npm install` succeeds and creates one lockfile
- [x] 1.3 Add ESLint and Prettier for all workspaces; verify `npm run lint` and `npm run format:check` pass

## 2. API

- [x] 2.1 Create the NestJS application with `GET /api/health`; verify with a test of the Health reporting scenario
- [x] 2.2 Add the `Result` type with sync and async chaining; verify with unit tests of the success and failure tracks
- [x] 2.3 Add environment validation and `.env.example`; verify with tests that a missing or invalid setting stops startup without printing its value
- [x] 2.4 Add the uniform error filter, the `Result` to HTTP mapper and strict input validation; verify with tests of the Uniform error format and Input validation scenarios
- [x] 2.5 Add security headers; verify with a test of the Security headers scenario
- [x] 2.6 Add the lint rule that protects the hexagonal boundaries; verify that a forbidden import makes lint fail
- [x] 2.7 Require 80% coverage; verify `npm test -w apps/api` passes with the threshold active

## 3. Web

- [x] 3.1 Create the React and Vite application with the Redux Toolkit store and a mobile-first base layout; verify it builds and a test renders it with the store
- [x] 3.2 Add the API client with typed errors and the single environment file; verify with unit tests of success, API error and network failure
- [x] 3.3 Require 80% coverage; verify `npm test -w apps/web` passes with the threshold active

## 4. Infrastructure and CI

- [x] 4.1 Create the CDK application with a minimal stack; verify `npm run synth -w infra` succeeds without contacting AWS
- [x] 4.2 Add a GitHub Actions workflow for lint, format, type check, tests and build on pull requests to `develop` and `main`; verify every command it uses passes locally
- [ ] 4.3 Write the README with structure, requirements and commands; verify each documented command runs as written

## 5. Integration check

- [ ] 5.1 Run the API and the web app together; verify the web app gets a successful answer from `/api/health` through the development proxy
- [ ] 5.2 Review all tracked files; verify none contains credentials or the payment company name
