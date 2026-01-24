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

## 5. Quick Start (Recommended)

The improved version is designed to run out-of-the-box with minimal setup.

<pre class="overflow-visible! px-0!" data-start="1805" data-end="1852"><div class="contain-inline-size rounded-2xl corner-superellipse/1.1 relative bg-token-sidebar-surface-primary"><div class="sticky top-[calc(--spacing(9)+var(--header-height))] @w-xl/main:top-9"><div class="absolute end-0 bottom-0 flex h-9 items-center pe-2"><div class="bg-token-bg-elevated-secondary text-token-text-secondary flex items-center gap-4 rounded-sm px-2 font-sans text-xs"></div></div></div><div class="overflow-y-auto p-4" dir="ltr"><code class="whitespace-pre! language-bash"><span><span>cd</span><span> improved
npm install
npm run dev
</span></span></code></div></div></pre>

By default, the service uses a local **SQLite** database and does not require any external dependencies. This allows reviewers to run and evaluate the service immediately.

## 6. Running the Legacy Service

To observe the behavior and limitations of the original implementation:

<pre class="overflow-visible! px-0!" data-start="2139" data-end="2184"><div class="contain-inline-size rounded-2xl corner-superellipse/1.1 relative bg-token-sidebar-surface-primary"><div class="sticky top-[calc(--spacing(9)+var(--header-height))] @w-xl/main:top-9"><div class="absolute end-0 bottom-0 flex h-9 items-center pe-2"><div class="bg-token-bg-elevated-secondary text-token-text-secondary flex items-center gap-4 rounded-sm px-2 font-sans text-xs"></div></div></div><div class="overflow-y-auto p-4" dir="ltr"><code class="whitespace-pre! language-bash"><span><span>cd</span><span> original
npm install
npm start
</span></span></code></div></div></pre>

The legacy service runs on port `3000` and uses in-memory storage.

## 7. API Endpoints

**Receive a Webhook**

<pre class="overflow-visible! px-0!" data-start="2303" data-end="2329"><div class="contain-inline-size rounded-2xl corner-superellipse/1.1 relative bg-token-sidebar-surface-primary"><div class="sticky top-[calc(--spacing(9)+var(--header-height))] @w-xl/main:top-9"><div class="absolute end-0 bottom-0 flex h-9 items-center pe-2"><div class="bg-token-bg-elevated-secondary text-token-text-secondary flex items-center gap-4 rounded-sm px-2 font-sans text-xs"></div></div></div><div class="overflow-y-auto p-4" dir="ltr"><code class="whitespace-pre! language-http"><span>POST /webhooks
</span></code></div></div></pre>

Example:

<pre class="overflow-visible! px-0!" data-start="2341" data-end="2502"><div class="contain-inline-size rounded-2xl corner-superellipse/1.1 relative bg-token-sidebar-surface-primary"><div class="sticky top-[calc(--spacing(9)+var(--header-height))] @w-xl/main:top-9"><div class="absolute end-0 bottom-0 flex h-9 items-center pe-2"><div class="bg-token-bg-elevated-secondary text-token-text-secondary flex items-center gap-4 rounded-sm px-2 font-sans text-xs"></div></div></div><div class="overflow-y-auto p-4" dir="ltr"><code class="whitespace-pre! language-bash"><span><span>curl -X POST http://localhost:3000/webhooks \
  -H </span><span>"Content-Type: application/json"</span><span> \
  -d </span><span>'{"source":"test","event":"ping","payload":{"foo":"bar"}}'</span><span>
</span></span></code></div></div></pre>

**Retrieve All Webhooks**

<pre class="overflow-visible! px-0!" data-start="2531" data-end="2556"><div class="contain-inline-size rounded-2xl corner-superellipse/1.1 relative bg-token-sidebar-surface-primary"><div class="sticky top-[calc(--spacing(9)+var(--header-height))] @w-xl/main:top-9"><div class="absolute end-0 bottom-0 flex h-9 items-center pe-2"><div class="bg-token-bg-elevated-secondary text-token-text-secondary flex items-center gap-4 rounded-sm px-2 font-sans text-xs"></div></div></div><div class="overflow-y-auto p-4" dir="ltr"><code class="whitespace-pre! language-http"><span>GET /webhooks
</span></code></div></div></pre>

**Retrieve a Webhook by ID**

<pre class="overflow-visible! px-0!" data-start="2588" data-end="2617"><div class="contain-inline-size rounded-2xl corner-superellipse/1.1 relative bg-token-sidebar-surface-primary"><div class="sticky top-[calc(--spacing(9)+var(--header-height))] @w-xl/main:top-9"><div class="absolute end-0 bottom-0 flex h-9 items-center pe-2"><div class="bg-token-bg-elevated-secondary text-token-text-secondary flex items-center gap-4 rounded-sm px-2 font-sans text-xs"></div></div></div><div class="overflow-y-auto p-4" dir="ltr"><code class="whitespace-pre! language-http"><span>GET /webhooks/:id
</span></code></div></div></pre>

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
