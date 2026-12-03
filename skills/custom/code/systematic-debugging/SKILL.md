---
name: systematic-debugging
description: Diagnose and fix bugs via root-cause analysis, minimal reproduction, hypothesis testing, and regression verification. Use whenever investigating errors, failing tests, unexpected behavior, or production incidents.
category: code
tags: [debugging, root-cause, triage, incident, fix]
complexity: medium
version: 1.0.0
---

# Systematic Debugging

## When to Use
- Failing tests, runtime exceptions, incorrect outputs, or flaky behavior.

## Workflow
1. **Reproduce & Isolate**
   - Capture the exact error, stack trace, inputs, and environment.
   - Reduce to the smallest deterministic reproduction (ideally a failing unit test).
   - If non-reproducible, inspect recent changes (`git log`/`git diff`), state mutations, concurrency, or external I/O.
2. **Trace Data & Control Flow**
   - Follow execution backward from the symptom to the first point where state diverges from expectation.
   - Check boundary assumptions: null/undefined, off-by-one, encoding, timezone, async ordering, stale cache.
3. **Form & Test One Hypothesis at a Time**
   - State what you expect to observe *before* running a check or adding a log.
   - Never apply speculative "shotgun" edits across multiple places simultaneously.
4. **Fix the Root Cause**
   - Fix the underlying invariant violation, not just the downstream symptom (e.g., don't silence an exception without knowing why it happened).
5. **Verify & Prevent Regression**
   - Keep the minimal reproduction as a permanent automated test.
   - Run the full relevant test suite after the final edit.

## Guardrails
- Never declare a bug fixed based on code reading alone; observe the reproduction pass.
- Never bypass failing checks, relax assertions, or suppress errors to make tests green.
- If 2–3 hypotheses fail, stop and re-read the assumptions from scratch.
