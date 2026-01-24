# Webhook Receiver Service (Improved)

A robust, TypeScript-based Webhook Receiver capable of handling high-throughput webhooks with multiple sources, signature verification, and idempotency.

## Features

-   **Multi-Source Support**: Manage multiple webhook sources with unique secrets.
-   **Security**:
    -   HMAC SHA-256 Signature Verification (`X-Webhook-Signature`).
    -   Supports `X-Source-ID` header for efficient lookup.
-   **Reliability**: Idempotency check via `Idempotency-Key` header.
-   **Persistence**: Supports SQLite (default) and PostgreSQL via Prisma ORM.
-   **Admin UI**:
    -   Zero-configuration "Setup" page.
    -   Dashboard with real-time stats.
    -   Source management (Create/List) with auto-generated secrets.
    -   Event inspector (View JSON payloads & headers).

## Summary of Improvements

This "Improved" version addresses the limitations of the original minimal implementation by introducing:
1.  **Architecture**: Shifted to a Controller-Service-Repository pattern for testability and separation of concerns.
2.  **Database**: Replaced in-memory storage (or basic file I/O) with **Prisma ORM**, supporting SQLite (local dev) and PostgreSQL (production).
3.  **UI/UX**: Added a robust **Server-Side Rendered (SSR) Dashboard** (EJS) for managing sources and viewing events, replacing raw JSON responses.
4.  **Security**: Implemented `X-Source-ID` routing along with standard HMAC verification.
5.  **Reliability**: Added `Idempotency-Key` support to prevent duplicate processing.
6.  **Testing**: Added a comprehensive test suite (Unit & Integration) with **supertest**.

## Getting Started

### Prerequisites
-   Node.js (v18+)
-   npm

### Installation

1.  Clone the repository and navigate to the folder:
    ```bash
    cd improved
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Run the development server:
    ```bash
    npm run dev
    ```

4.  Open `http://localhost:3000` in your browser.
    -   You will be redirected to the **Setup Page**.
    -   Click **Initialize Database** (defaults to SQLite `dev.db`).

### Production Build

For production environments:
```bash
npm run build
npm start
```

### Usage Guide

1.  **Create a Source**:
    -   Go to **Sources** tab.
    -   Click **New Source**.
    -   Copy the **Source ID** and **Secret Key**.

2.  **Send a Webhook**:
    -   Endpoint: `POST http://localhost:3000/webhooks`
    -   Required Headers:
        -   `X-Webhook-Signature`: HMAC SHA-256 hex digest of the raw body using your Secret Key.
    -   Optional Headers:
        -   `X-Source-ID`: Your Source ID (optimizes lookup).
        -   `Idempotency-Key`: Unique string to prevent duplicate processing.

    **Example (cURL)**:
    ```bash
    # Calculate signature for body '{"test":true}' and secret 'whsec_...'
    curl -X POST http://localhost:3000/webhooks \
      -H "Content-Type: application/json" \
      -H "X-Webhook-Signature: <calculated_signature>" \
      -H "X-Source-ID: <source_id>" \
      -d '{"test":true}'
    ```

3.  **API Access**:
    retrieve your webhooks programmatically:
    -   **List Webhooks**: `GET /webhooks`
    -   **Get Details**: `GET /webhooks/:id`

## Testing

Run the automated test suite to verify functionality:

1.  **Run All Tests**:
    ```bash
    npm test
    ```

2.  **Run Integration Tests** (Full Flow):
    ```bash
    npx jest tests/integration/webhook.test.ts
    ```

## Architecture

-   **Framework**: Express.js + TypeScript
-   **ORM**: Prisma (SQLite/Postgres)
-   **Views**: EJS + Custom CSS
-   **Pattern**: Controller-Service-Repository

## Project Structure

```
src/
├── config/         # Environment variables
├── controllers/    # Request handlers
├── middlewares/    # Auth & State checks
├── models/         # Type definitions
├── repositories/   # DB Access Layer
├── services/       # Business Logic
├── routes/         # Express Routers
├── utils/          # Helpers (HMAC, ID)
└── views/          # SSR Frontend
```
