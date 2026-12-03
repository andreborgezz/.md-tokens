---
name: sql-server
description: Write performant, deadlock-resistant T-SQL queries, design indexes, and manage schemas in Microsoft SQL Server. Use when authoring T-SQL, stored procedures, or tuning SQL Server workloads.
category: database
tags: [sql-server, t-sql, indexing, locking, performance]
complexity: medium
version: 1.0.0
---

# Microsoft SQL Server (T-SQL)

## When to Use
- Writing T-SQL queries, views, stored procedures, or migrations for SQL Server.
- Diagnosing blocking, deadlocks, parameter sniffing, or table scans.

## Core Standards
1. **SARGable Predicates**
   - Keep indexed columns bare in `WHERE`/`JOIN` clauses so indexes can seek.
   - Rewrite `WHERE YEAR(created_at) = 2026` -> `WHERE created_at >= '2026-01-01' AND created_at < '2027-01-01'`.
2. **Types & Strings**
   - Use `DATETIMEOFFSET` or `DATETIME2` (avoid legacy `DATETIME`).
   - Match `NVARCHAR` vs `VARCHAR` to the column type; mismatched parameter types trigger implicit conversions that kill index seeks.
   - Use `DECIMAL(p, s)` for currency/exact numbers.
3. **Concurrency & Locking**
   - Keep transactions short; access tables in a consistent order across procedures to prevent deadlocks.
   - Use `SET NOCOUNT ON;` at the start of stored procedures to avoid extra network chatter.
   - Avoid `WITH (NOLOCK)` in business/financial logic (causes dirty reads, missed rows, or duplicates); prefer `READ_COMMITTED_SNAPSHOT` (RCSI) at DB level when appropriate.
4. **Query Hygiene**
   - Always schema-qualify objects (`dbo.Orders`, not `Orders`).
   - Avoid `SELECT *`; use `EXISTS` instead of `COUNT(*) > 0` for existence checks.

## Guardrails
- Never concatenate strings for dynamic SQL; use `sp_executesql` with typed parameters.
- Avoid cursors/row-by-row loops when a set-based operation works.
