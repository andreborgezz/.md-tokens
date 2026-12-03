---
name: test-strategy
description: Design and write high-signal automated tests covering happy paths, edge cases, and failure modes with minimal mocking. Use when adding tests to new features, fixing coverage gaps, or practicing TDD.
category: code
tags: [testing, tdd, unit-tests, integration, edge-cases]
complexity: medium
version: 1.0.0
---

# Test Strategy

## When to Use
- Writing tests for new functionality or closing coverage gaps.
- Deciding between unit, integration, and end-to-end tests.

## Core Principles
1. **Test Behavior, Not Implementation**
   - Assert observable outputs, state changes, and side effects—not internal private calls.
   - Tests should survive internal refactoring without breaking.
2. **Right Level of the Pyramid**
   - **Unit**: Pure logic, edge cases, state machines, parsers (fast, isolated).
   - **Integration**: DB queries, HTTP handlers, filesystem/external adapters (real or lightweight local doubles).
   - **E2E**: Critical user journeys only (keep count small to avoid flakiness).
3. **Minimal Mocking**
   - Mock only true external boundaries (network, clock, third-party APIs, non-deterministic I/O).
   - Never mock the unit under test or over-mock internal collaborators so much that tests only prove mock configuration.
4. **Cover the Matrix**
   - Happy path (typical valid input).
   - Boundaries (empty, 0, max, single item, duplicates).
   - Failure/invalid paths (bad input, timeouts, permission errors).

## Guardrails
- Every test must be deterministic (no real network, no unseeded randomness, no wall-clock sleeps).
- Never weaken or skip assertions to make a suite pass.
- Clean up test fixtures/temp state so tests are order-independent.
