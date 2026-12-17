# Proposal

## Why

The store must be available on a public HTTPS address. Publishing it now, with only the catalog, reveals cloud problems while there is still time to solve them.

## What Changes

- Describe as code the hosting of the web app, the API and its table.
- Run the API as a serverless function, with the same behavior as the local server.
- Serve the web app and the API from one HTTPS address, with security headers.

Out of scope: custom domain, automatic deployment from CI and payment settings.

## Capabilities

### New Capabilities

- `public-hosting`: how the store is reached from the internet, including HTTPS, security headers and caching.

### Modified Capabilities

None.

## Impact

- **Code**: `infra/` and a new entry point in `apps/api`.
- **Cloud**: S3, CloudFront, API Gateway, Lambda, DynamoDB and their permissions.
- **Operation**: the deployment is started by hand with AWS CDK.
