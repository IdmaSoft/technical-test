# Design

## Context

See proposal.md for the motivation. The account uses the AWS free plan in `us-east-2`. Docker is not available.

## Goals / Non-Goals

**Goals:**

- No cost while nobody uses the store.
- One address for the web app and the API, so CORS is not needed.

**Non-Goals:**

- Several environments. One stack is enough for this project.

## Decisions

### Serverless resources
CloudFront is the only public door. It reads the web app from a private S3 bucket and sends `/api/*` to API Gateway, which runs NestJS on Lambda. DynamoDB stores the data. Containers on ECS were discarded because they cost money while idle.

### NestJS on Lambda
`lambda.ts` creates the application once per instance and reuses it. It applies the same `configureApp` as the local server. TypeScript compiles first, because the decorators need their metadata, and then esbuild bundles the result into one small file that starts faster. The Swagger files are copied next to it because they are read from disk.

### Caching
Files with a hash in their name are cached for a year. `index.html` and the images are revalidated. `/api/*` is never cached.

### Minimum permissions
The function can only read and write its own table. The bucket blocks public access and accepts only the distribution.

## Risks / Trade-offs

- [The first request after a pause is slower] → 1024 MB of memory and a single bundled file shorten the start.
- [Deleting the stack deletes the data] → Accepted, because the products are samples and can be loaded again.
- [The API Gateway address is public too] → It exposes the same API with the same validations.

## Migration Plan

Run `npm run build`, then `npx cdk deploy` in `infra/`, then the seed. To go back, deploy the previous commit. `npx cdk destroy` removes everything.
