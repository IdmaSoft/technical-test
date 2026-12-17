# Spec Delta

## Purpose

Defines the behavior that every API endpoint shares, so clients can rely on the same health signal, error format, validation rules and security headers across the whole service.

## ADDED Requirements

### Requirement: Health reporting
The API SHALL expose `GET /api/health`, without authentication, to report that the service is able to answer requests.

#### Scenario: Service is running
- **WHEN** a client sends `GET /api/health`
- **THEN** the API responds with status 200 and a JSON body whose `status` is `ok`

### Requirement: Uniform error format
The API SHALL return every error as JSON with a stable machine-readable `code` and a human-readable `message`, using the HTTP status that matches the failure.

#### Scenario: Unknown route
- **WHEN** a client requests a route that does not exist
- **THEN** the API responds with status 404 and a body containing `code` and `message`

#### Scenario: Unexpected failure
- **WHEN** an unexpected error happens while handling a request
- **THEN** the API responds with status 500 and a generic message
- **AND** the body contains no stack trace or internal detail

### Requirement: Input validation
The API SHALL reject request bodies that have missing, malformed or undeclared fields before running any business logic.

#### Scenario: Invalid field
- **WHEN** a client sends a body with a field that breaks its declared rules
- **THEN** the API responds with status 400 and names the invalid field

#### Scenario: Undeclared field
- **WHEN** a client sends a body with a field the endpoint does not declare
- **THEN** the API responds with status 400

### Requirement: Security headers
The API SHALL include security headers in its responses and MUST NOT reveal the technology that serves them.

#### Scenario: Headers on a response
- **WHEN** a client receives any response from the API
- **THEN** it includes `Strict-Transport-Security` and `X-Content-Type-Options: nosniff`
- **AND** it does not include `X-Powered-By`

### Requirement: Configuration checks at startup
The API SHALL refuse to start when required configuration is missing or invalid, and MUST NOT print the configured values.

#### Scenario: Invalid configuration
- **WHEN** the API starts with a required setting that is missing or invalid
- **THEN** startup fails with a message that names the setting
- **AND** the message does not include its value
