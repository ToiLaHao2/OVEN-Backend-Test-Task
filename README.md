# Webhook Receiver Service

## 1. Overview

This project implements a webhook receiver service designed to accept events from external systems, store them reliably, and expose APIs for retrieving received events.

The repository is structured as a technical assessment to demonstrate the ability to:

* Analyze an intentionally flawed legacy codebase.
* Identify issues related to  **security** ,  **reliability** ,  **scalability** , and  **maintainability** .
* Refactor and improve the system toward a more production-ready design.

The project contains two implementations:

* **`original/`** : The legacy implementation provided in the assessment.
* **`improved/`** : A refactored and enhanced version addressing identified issues.

## 2. Project Structure

<pre class="overflow-visible! px-0!" data-start="1127" data-end="1360"><div class="contain-inline-size rounded-2xl corner-superellipse/1.1 relative bg-token-sidebar-surface-primary"><div class="sticky top-[calc(--spacing(9)+var(--header-height))] @w-xl/main:top-9"><div class="absolute end-0 bottom-0 flex h-9 items-center pe-2"><div class="bg-token-bg-elevated-secondary text-token-text-secondary flex items-center gap-4 rounded-sm px-2 font-sans text-xs"></div></div></div><div class="overflow-y-auto p-4" dir="ltr"><code class="whitespace-pre!"><span><span>/
├─ original/       </span><span># Legacy implementation (as provided)</span><span>
├─ improved/       </span><span># Refactored and improved implementation</span><span>
├─ ANALYSIS.md     </span><span># Codebase analysis and issue prioritization</span><span>
└─ README.md       </span><span># Project documentation</span><span>
</span></span></code></div></div></pre>

## 3. Tech Stack

* **Runtime** : Node.js (LTS)
* **Framework** : Express
* **Language** : TypeScript
* **Database (Improved)** :
* Default: SQLite (zero-setup)
* Optional: PostgreSQL / MySQL (via configuration)

## 4. Requirements

* Node.js >= 18
* npm >= 9

(Optional)

* Docker (only if using an external database)

## 5. Quick Start (Evaluation)

The refactored solution is located in the **`improved/`** directory. It is a complete, production-ready implementation.

To run the improved service:

```bash
cd improved
cp .env.example .env
npm install
npm run dev
```

Visit **http://localhost:3000** to see the Dashboard.

## 6. Running the Legacy Service

To observe the behavior and limitations of the original implementation:

```bash
cd original
npm install
npm start
```

The legacy service runs on port `3000` and uses in-memory storage (data is lost on restart).

## 7. API Endpoints

### 7.1. Original (Legacy)

The legacy service (`original/`) exposes unsecured endpoints for demonstration:

**Receive a Webhook**

```bash
curl -X POST http://localhost:3000/webhooks \
  -H "Content-Type: application/json" \
  -d '{"source":"test","event":"ping","payload":{"foo":"bar"}}'
```

**Retrieve All Webhooks and Retrieve A Webhook by id**

```bash
curl http://localhost:3000/webhooks
curl http://localhost:3000/webhooks/:id
```

```

```

---

### 7.2. Improved (Production Ready)

The improved service (`improved/`) requires authentication and supports metadata:

**Receive a Webhook**
Requires `X-Webhook-Signature` (HMAC SHA-256 of raw body).

```bash
# Calculate signature for body '{"event":"paid"}' and secret 'whsec_...'
# Signature: 8b1a... (Hex digest)

curl -X POST http://localhost:3000/webhooks \
  -H "Content-Type: application/json" \
  -H "X-Webhook-Signature: <hex_signature>" \
  -H "X-Source-ID: <source_id>" \
  -H "Idempotency-Key: <unique_id>" \
  -d '{"event":"paid"}'
```

**Retrieve Webhooks (JSON API)**

```bash
# List all
curl http://localhost:3000/webhooks

# Get details
curl http://localhost:3000/webhooks/<event_id>
```

## 8. Database Strategy

The improved implementation introduces a pluggable persistence layer:

* **SQLite (default)**
  * Zero configuration
  * Ideal for local development and assessment review
* **External Databases (optional)**
  * PostgreSQL / MySQL supported via configuration
  * Uses connection pooling to support concurrent workloads

This approach balances **ease of evaluation** with  **production-ready design principles** .

## 9. Environment Variables

The improved service supports configuration via environment variables:

| Variable           | Description                                       | Default    |
| ------------------ | ------------------------------------------------- | ---------- |
| `PORT`           | Server port                                       | `3000`   |
| `DB_TYPE`        | Database type (`sqlite`,`postgres`,`mysql`) | `sqlite` |
| `DB_URL`         | Database connection string                        | -          |
| `WEBHOOK_SECRET` | Secret for webhook signature verification (HMAC)  | -          |

## 10. Development Helper Interface (Optional)

For development and evaluation purposes, the improved service may include a **minimal server-rendered interface** to:

* Configure database connection on first run
* Verify database connectivity
* Inspect received webhook payloads

This interface is intended strictly for **development and debugging** and is not part of the core business logic or production API surface.

## 11. Design Decisions

### Key Dependencies Added (Improved Version)

To achieve the improvements above, the following key libraries were introduced in the `improved/` version:

| Library | Purpose | Benefit |
| :--- | :--- | :--- |
| **Prisma** (`@prisma/client`) | ORM (Object-Relational Mapping). | Type-safe DB access, migrations (`sqlite`/`postgres`). |
| **EJS** (`ejs`, `express-ejs-layouts`) | Template Engine. | Server-Side Rendering for the Admin Dashboard. |
| **Zod** (`zod`) | Schema Validation. | Validates incoming webhook payloads and strictly types data. |
| **Jest & Supertest** | Testing Framework. | Automated Unit and Integration testing for robustness. |
| **Bcrypt** (`bcrypt`) | Cryptography. | Used for Admin User password hashing (if enabled). |
| **Raw Body** (via `express.json`) | HMAC Verification. | Captures exact request buffer for reliable signature checking. |

A detailed breakdown of issues found in the legacy implementation is available in [ANALYSIS.md](./ANALYSIS.md).

Key improvements in the **improved** version include:

* **Security**
  * Webhook authentication (e.g., HMAC signature verification)
  * Input validation and basic abuse protection
* **Reliability**
  * Persistent storage to prevent data loss
  * Idempotency handling for retried webhook deliveries
* **Scalability**
  * Stateless API design to enable horizontal scaling
  * Pagination for data retrieval
* **Architecture**
  * Separation of concerns between routing, services, and persistence layers
  * Database connection pooling for efficient resource usage

**Data Model Overview**

The improved implementation separates webhook metadata from runtime event data:

- **Webhook Sources**: represent external systems and event types, including verification secrets and optional payload schemas.
- **Webhook Events**: store individual webhook deliveries, including raw payloads and metadata such as timestamps and headers.

This separation improves extensibility, querying, and long-term maintainability while keeping the storage model simple.

## 12.Application Flow

- The application checks database availability on startup.
- If the database is not initialized, a setup UI is available at `/setup`.
- After initialization, a dashboard UI allows managing webhook sources and inspecting received events.
- The UI is intended for local development and evaluation purposes only.

## 13. Testing

The improved architecture is designed to support:

* Unit tests for service and persistence layers
* Integration tests for webhook ingestion and retrieval

(Test implementation can be added incrementally.)

## 14. Assumptions & Scope

* The legacy implementation is provided “as-is” with intentional flaws.
* The primary focus is on  **code-level and architectural improvements** .
* Advanced infrastructure components (Kubernetes, managed queues) are considered out of scope unless required to address core scalability concerns.

## 15. Future Improvements

* Asynchronous webhook processing using background workers or message queues
* Dead-letter handling for failed webhook events
* Observability (structured logging, metrics, tracing)
* Enhanced rate limiting and abuse protection

## 16. Notes

* Please refer to `ANALYSIS.md` for issue categorization and prioritization.
* The improved implementation prioritizes  **developer experience** ,  **correctness** , and  **production readiness** , while keeping the evaluation setup lightweight.
