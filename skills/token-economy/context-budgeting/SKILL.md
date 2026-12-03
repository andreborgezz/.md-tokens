---
name: context-budgeting
description: Minimize token consumption during codebase exploration, file editing, and subagent delegation without sacrificing accuracy. Use whenever working in large repositories, long sessions, or multi-step tasks.
category: token-economy
tags: [tokens, search, reading, editing, efficiency]
complexity: low
version: 1.0.0
---

# Context Budgeting

## When to Use
- Exploring unfamiliar or large codebases.
- Long-running tasks where context window bloat degrades reasoning.

## Workflow
1. **Locate Before Reading**
   - Run targeted searches (`rg -n`, `grep`, `Select-String`) for symbols, routes, or error strings before opening files.
   - Read only the relevant line range (`StartLine`..`EndLine`, <= 150 lines). Never read full files > 200 lines unless explicitly required.
2. **Skip Noise**
   - Never open lock files (`package-lock.json`, `pnpm-lock.yaml`, `uv.lock`), minified bundles, generated artifacts, or raw dumps.
3. **Surgical Edits**
   - Use targeted diff/patch edits instead of rewriting whole files.
   - Do not re-read lines already in context unless the file changed.
4. **Offload Heavy Exploration**
   - Delegate broad codebase surveys or multi-file log analysis to a read-only subagent on a fast model, requesting a structured summary with file paths and line numbers only.
5. **Concise Output**
   - Report only changed files, verification results, and open decisions. Avoid repeating user prompts or tool output verbatim.

## Guardrails
- Never guess file contents or symbol names to save a search; a 1-line grep is cheaper than a hallucinated edit.
- Never sacrifice correctness or skip verification tests to save tokens.
