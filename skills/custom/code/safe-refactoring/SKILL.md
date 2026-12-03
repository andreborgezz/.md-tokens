---
name: safe-refactoring
description: Improve code structure, readability, and modularity while strictly preserving external behavior. Use when eliminating duplication, simplifying complex functions, or cleaning up technical debt.
category: code
tags: [refactoring, clean-code, modularity, tech-debt]
complexity: medium
version: 1.0.0
---

# Safe Refactoring

## When to Use
- Duplicated logic, overly long functions, deep nesting, or tangled responsibilities.
- Preparing code for a new feature without mixing structural cleanup and behavior changes.

## When Not to Use
- Changing external behavior or fixing bugs -> do behavior changes separately, or use `systematic-debugging`.

## Workflow
1. **Establish a Safety Net**
   - Verify existing tests pass *before* touching code.
   - If coverage around the target area is missing, add characterization tests first.
2. **Identify the Target Smell**
   - **Duplication**: Extract a shared helper or parameterize differences via data/mapping.
   - **Deep nesting**: Use early returns / guard clauses.
   - **God function/class**: Split into single-purpose units with clear names.
   - **Special-case branching**: Unify variants via lookup tables, polymorphism, or shared pipelines.
3. **Refactor in Small, Verifiable Steps**
   - Keep each step behavior-preserving and atomic.
   - Run tests after each logical step so any breakage is immediately localized.
4. **Keep Scope Local**
   - Do not rewrite unrelated files, reformat untouched code, or alter public APIs unless requested.
   - Preserve existing comments/docstrings unless they describe removed code.

## Guardrails
- Never mix a large refactor with a feature change in the same step.
- Avoid premature abstraction: three similar lines are sometimes clearer than a forced helper with 5 flags.
