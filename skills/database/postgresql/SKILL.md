---
name: postgresql
description: Design PostgreSQL schemas, write performant queries, choose indexes, and manage safe zero-downtime migrations. Use when writing SQL, tuning slow queries, or altering tables in PostgreSQL.
category: database
tags: [postgresql, sql, indexing, migrations, performance]
complexity: medium
version: 1.0.0
---

# PostgreSQL

## When to Use
- Designing tables, constraints, and indexes in PostgreSQL.
- Diagnosing slow queries or writing production schema migrations.

## Core Standards
1. **Schema & Types**
   - Prefer `timestamptz` over `timestamp`, `text` over arbitrary `varchar(n)` (add `CHECK (length(col) <= n)` if needed), and `numeric` for money/exact decimals (never `float`/`double precision`).
   - Enforce invariants in the DB: `NOT NULL`, `FOREIGN KEY`, `UNIQUE`, and `CHECK` constraints.
2. **Indexing & Query Tuning**
   - Always inspect slow queries with `EXPLAIN (ANALYZE, BUFFERS)` before adding indexes.
   - Index foreign keys on child tables when joined or deleted frequently.
   - Use composite indexes with equality columns first, range/sort columns last; consider partial indexes (`WHERE deleted_at IS NULL`) and `GIN` for `jsonb`/full-text.
3. **Safe Migrations**
   - Avoid long `ACCESS EXCLUSIVE` locks on hot tables: use `CREATE INDEX CONCURRENTLY`, add nullable columns first, and set `lock_timeout` + `statement_timeout` in migration scripts.
   - Never rewrite/backfill millions of rows in a single transaction; batch updates.
4. **Query Safety**
   - Always use parameterized queries; never concatenate user input into SQL.
   - Prefer keyset/cursor pagination (`WHERE (created_at, id) < ($1, $2)`) over large `OFFSET` on big tables.

## Guardrails
- Never use `SELECT *` in application queries.
- Beware `NOT IN (subquery)` when the subquery can return `NULL` (use `NOT EXISTS` instead).
