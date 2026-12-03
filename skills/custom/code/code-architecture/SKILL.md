---
name: code-architecture
description: Design modular software architectures, evaluate trade-offs, define clean module boundaries, and write concise Architecture Decision Records (ADRs). Use when starting a new system, splitting a monolith, or making structural changes across multiple modules.
category: code
tags: [architecture, design, boundaries, adr, tradeoffs]
complexity: high
version: 1.0.0
---

# Code Architecture

## When to Use
- Designing a new service, library, or major feature spanning multiple modules.
- Evaluating structural trade-offs (monolith vs. services, sync vs. async, storage choices).
- Defining interfaces/contracts before implementation.

## When Not to Use
- Local function/file cleanup -> use `safe-refactoring`.

## Workflow
1. **Clarify Constraints First**
   - Identify hard constraints: scale, latency, consistency, team size, deployment target, and time budget.
   - Separate *must-haves now* from *hypothetical future needs* (YAGNI).
2. **Define Boundaries & Contracts**
   - Group by **domain/capability** (high cohesion) rather than technical layer when possible.
   - Keep dependencies acyclic and pointing inward toward core domain logic.
   - Define explicit inputs, outputs, and error contracts at module boundaries.
3. **Evaluate 2–3 Options**
   - Compare the simplest viable design against 1–2 alternatives across: complexity, failure modes, reversibility, and operational cost.
   - Prefer reversible ("two-way door") decisions; document irreversible ("one-way door") decisions explicitly.
4. **Verify Failure Modes**
   - Trace what happens on partial failure, timeouts, retries, and schema evolution.

## Guardrails
- Never introduce abstractions (factories, event buses, microservices) without a concrete second use case or isolation requirement.
- Never design in a vacuum: inspect existing repo patterns and stack constraints first.

## Output Format (ADR / Design Summary)
- **Context & Constraints**: 2–4 bullets.
- **Chosen Design**: Components, data flow, and boundary contracts.
- **Trade-offs & Rejected Alternatives**: Why X over Y.
- **Risks & Mitigations**: Key failure modes and rollback path.
