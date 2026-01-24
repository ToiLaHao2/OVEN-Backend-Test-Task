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
