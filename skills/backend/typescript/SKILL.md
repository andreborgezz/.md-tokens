---
name: typescript
description: Write type-safe, idiomatic TypeScript with strict compiler settings, discriminated unions, narrowing, and zero unsafe escapes. Use when designing types, migrating JS to TS, or resolving complex type errors.
category: backend
tags: [typescript, types, strict, generics, type-safety]
complexity: medium
version: 1.0.0
---

# TypeScript

## When to Use
- Modeling domain types, API contracts, or generic utilities in TypeScript.
- Fixing type errors without resorting to `any` or unsafe casts.

## Core Principles
1. **Strictness by Default**
   - Assume `strict: true`, `noUncheckedIndexedAccess: true`, and `exactOptionalPropertyTypes` where supported.
2. **Model Illegal States as Unrepresentable**
   - Prefer **discriminated unions** (`type Result<T> = { ok: true; data: T } | { ok: false; error: E }`) over bags of optional booleans/fields.
   - Use `satisfies` to validate object literals against a type while preserving narrow literal inference.
3. **Validate External Data at Runtime**
   - TypeScript types vanish at runtime. Parse untrusted inputs (API responses, env vars, `JSON.parse`) with a runtime schema (e.g., Zod) or explicit type guards (`value is Foo`).
4. **Exhaustiveness Checking**
   - Handle union switches with a `never` helper (`assertNever(x)`) so adding a new variant causes a compile-time error.

## Guardrails
- Never use `any` (use `unknown` + narrowing) or `@ts-ignore` (if truly unavoidable, use `@ts-expect-error` with a reason).
- Avoid `as Foo` type assertions except at verified boundaries; prefer type predicates or schema parsing.
- Avoid `enum` when a `as const` object or string literal union suffices (smaller bundle, cleaner interoperability).
