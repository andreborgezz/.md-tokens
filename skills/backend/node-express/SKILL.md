---
name: node-express
description: Build and maintain Node.js and Express REST APIs with clean layering, input validation, centralized error handling, and async safety. Use when creating routes, middleware, controllers, or debugging Express services.
category: backend
tags: [nodejs, express, api, rest, middleware]
complexity: medium
version: 1.0.0
---

# Node.js & Express

## When to Use
- Designing or extending Express routes, middleware, and service layers.
- Fixing unhandled async rejections, middleware ordering bugs, or validation gaps.

## Architecture & Layering
- Keep `routes` thin (HTTP mapping + validation only), `services` pure/testable (business logic), and `repositories` responsible for DB queries.
- Never put SQL/ORM calls or complex business branching directly inside route handlers.

## Workflow & Standards
1. **Validate at the Boundary**
   - Validate `req.params`, `req.query`, and `req.body` with a schema validator (e.g., Zod/Joi) before entering services.
   - Strip unknown fields; never pass raw `req.body` straight into DB inserts/updates.
2. **Async Error Propagation**
   - In Express 4, wrap async handlers or use `express-async-errors` so rejected promises reach the error middleware.
   - Use a single centralized error-handling middleware `(err, req, res, next)` at the end of the chain; map domain errors to HTTP status codes consistently without leaking stack traces in production.
3. **Middleware Order Matters**
   - Security headers (`helmet`), CORS, body size limits (`express.json({ limit: '1mb' })`), request ID/logging -> auth -> routes -> 404 handler -> error handler.
4. **Graceful Shutdown & Timeouts**
   - Set explicit timeouts on outbound HTTP/DB calls; handle `SIGTERM`/`SIGINT` to drain connections before exit.

## Guardrails
- Never block the event loop with synchronous crypto, `fs.*Sync` in request paths, or unbounded `JSON.parse` on huge payloads.
- Never trust `req.headers` or `req.ip` behind a proxy without configuring `trust proxy` intentionally.
