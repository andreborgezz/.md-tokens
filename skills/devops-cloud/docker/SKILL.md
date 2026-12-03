---
name: docker
description: Write small, secure, cache-friendly Dockerfiles and Docker Compose setups for local dev and production. Use when containerizing apps, optimizing image builds, or debugging container networking/volumes.
category: devops-cloud
tags: [docker, dockerfile, compose, containers, devops]
complexity: medium
version: 1.0.0
---

# Docker & Containers

## When to Use
- Creating or optimizing `Dockerfile` and `compose.yaml` / `docker-compose.yml`.
- Fixing slow rebuilds, bloated images, permission errors, or container networking issues.

## Core Standards
1. **Multi-Stage Builds & Minimal Base Images**
   - Separate build dependencies (compilers, SDKs) from runtime using multi-stage builds (`AS builder` -> slim/distroless/alpine runtime).
   - Pin major/minor image tags (e.g., `node:22-alpine`), never `:latest` in production.
2. **Layer Caching Order**
   - Always copy `.dockerignore` first in mind (exclude `node_modules`, `.git`, `dist`, `.env`, caches).
   - Copy dependency manifests (`package*.json`, `pom.xml`, `requirements.txt`) and install dependencies **before** copying application source code.
3. **Security & Runtime Hygiene**
   - Run as a non-root `USER` in the final stage.
   - Never bake secrets, `.env` files, or API keys into `ENV`/`COPY` layers (pass at runtime or use build secrets).
   - Use `exec` form `CMD ["node", "dist/index.js"]` so PID 1 receives `SIGTERM` cleanly.
4. **Compose for Local Stacks**
   - Define `healthcheck` + `depends_on: { condition: service_healthy }` for databases/queues so apps don't crash-loop on startup.
   - Use named volumes for DB persistence.

## Guardrails
- Never store mutable application state inside a container's writable layer.
- Combine `apt-get update && apt-get install -y ... && rm -rf /var/lib/apt/lists/*` in a single `RUN` layer when using Debian/Ubuntu bases.
