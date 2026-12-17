# Spec Delta

## Purpose

Makes the store reachable from the internet through a single secure address that serves both the web app and its API.

## ADDED Requirements

### Requirement: Single HTTPS address
The store SHALL serve the web app and the API from the same HTTPS address and SHALL redirect HTTP requests to HTTPS.

#### Scenario: Open the store
- **WHEN** a customer opens the public address
- **THEN** the web app loads and shows the products returned by the API

#### Scenario: Insecure request
- **WHEN** a client uses HTTP
- **THEN** it is redirected to the same path over HTTPS

### Requirement: Web security headers
The web app SHALL be served with a content security policy and with headers that force HTTPS, block framing and prevent content type guessing.

#### Scenario: Headers of the page
- **WHEN** a browser requests the page
- **THEN** the response includes `Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options` and `X-Content-Type-Options`

### Requirement: Private storage
The files of the web app and the table MUST NOT be publicly reachable except through the public address.

#### Scenario: Direct access to the files
- **WHEN** someone requests a file directly from the storage
- **THEN** the access is denied

### Requirement: Fresh data
The API answers SHALL NOT be cached by the public address.

#### Scenario: Stock changes
- **WHEN** the stock of a product changes
- **THEN** the next request shows the new value
