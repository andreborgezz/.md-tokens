---
name: agent-memory-setup
description: Bootstrap a token-efficient layered memory and model-routing setup (AGENTS.md, MEMORIA.md, CONTEXTO.md, and tiered subagents) in any repository. Use when initializing a new project for AI agents or reducing per-turn context overhead.
category: token-economy
tags: [memory, agents, model-routing, onboarding, context]
complexity: low
version: 1.0.0
---

# Agent Memory & Model-Routing Setup

## When to Use
- Initializing a repository for AI coding assistants (Claude Code, Antigravity, Cursor).
- Per-turn token usage is high because large docs or full histories are loaded every session.

## Layered Memory Architecture
1. **`AGENTS.md` (Always loaded — keep < 60 lines)**
   - One-line project goal, non-negotiable rules, run/test commands, and a directory map.
   - Pointer to `MEMORIA.md` (start) and `CONTEXTO.md` (on-demand only).
2. **`.agents/MEMORIA.md` (Loaded at session start — keep < 80 lines)**
   - Current project state + brief log of recent sessions (date, done, decisions, pending).
   - Compress old sessions into 1-line summaries when the file grows.
3. **`.agents/CONTEXTO.md` (On-demand — read specific sections only)**
   - Deep architecture, schemas, conventions, and design rationale.
4. **Entrypoint Pointers (`CLAUDE.md`, `GEMINI.md`)**
   - Single-line redirect to `AGENTS.md` so rules live in one source of truth.

## Tiered Model Routing
- **Default / Cheap (`haiku` / `flash`)**: questions, targeted reads, markdown edits, renaming, summarizing.
- **Medium (`sonnet` / `hydrogen`)**: multi-file features, non-trivial bug fixes, refactoring, code review.
- **High (`opus` / `carbon`)**: system architecture, migrations, security-critical changes, unresolved hard bugs.
- Reference `claude-config/` in this repo for ready-to-copy `settings.json` and `dificil`/`muito-dificil` agent definitions.

## Guardrails
- Never dump full `CONTEXTO.md` into `AGENTS.md`.
- Never store session logs inside `AGENTS.md`.
- Update `MEMORIA.md` at the end of every meaningful work session.
