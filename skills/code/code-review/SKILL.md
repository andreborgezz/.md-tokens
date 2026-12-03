---
name: code-review
description: Perform a thorough senior-level code review focused on correctness, security, edge cases, maintainability, and test adequacy. Use when reviewing PRs, diffs, or self-checking changes before finalizing.
category: code
tags: [review, quality, security, pr, checklist]
complexity: medium
version: 1.0.0
---

# Code Review

## When to Use
- Reviewing a pull request, diff, or branch before merge.
- Self-reviewing non-trivial changes before reporting completion.

## Review Priority Order
1. **Correctness & Edge Cases**
   - Does it satisfy all requirements?
   - Check boundaries: empty/null inputs, zero/negative values, concurrency/races, error paths, partial failures.
2. **Security & Data Integrity**
   - Injection risks (SQL, command, XSS, path traversal), auth/permission checks, secret exposure, unvalidated external input.
   - Destructive operations: idempotency, transactions, rollback safety.
3. **Architecture & Maintainability**
   - Unnecessary duplication, tight coupling, leaky abstractions, or overly complex control flow.
   - Are new helpers/modules named clearly and placed in the right layer?
4. **Tests & Observability**
   - Do tests verify *behavior and edge cases*, not just mock wiring?
   - Are errors logged with actionable context without leaking secrets?
5. **Performance (only where it matters)**
   - N+1 queries, unbounded loops/memory, blocking I/O in hot paths.

## Feedback Rules
- Distinguish **Blocking** (bugs, security, broken contracts) from **Suggestion** (style, minor cleanup).
- Explain *why* an issue matters and propose a concrete fix.
- Praise nothing generically; focus on high-signal findings.

## Output Format
- **Verdict**: Approve / Request Changes / Needs Discussion.
- **Blocking Issues**: `[file:line]` description + fix.
- **Suggestions**: Optional improvements.
- **Missing Tests / Verification**: Gaps observed.
