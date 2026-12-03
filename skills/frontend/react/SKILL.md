---
name: react
description: Build predictable, accessible, and performant React components with clean state management, hook hygiene, and minimal re-renders. Use when creating UI components, custom hooks, or fixing React state/effect bugs.
category: frontend
tags: [react, hooks, components, state, frontend]
complexity: medium
version: 1.0.0
---

# React

## When to Use
- Creating or refactoring React components, custom hooks, and client state flows.
- Fixing stale closures, infinite `useEffect` loops, or unnecessary re-renders.

## Core Principles
1. **Minimize State & Derive Values**
   - Never mirror props or derivable values into `useState` + `useEffect`. Compute derived values directly during render (or `useMemo` only if measurably expensive).
   - Keep state as local as possible; lift up only when siblings genuinely share it.
2. **`useEffect` Discipline**
   - `useEffect` is for synchronizing with external systems (subscriptions, DOM APIs, timers), **not** for transforming data or handling user events.
   - Always clean up subscriptions/timers/abort controllers in the return function.
   - Never suppress `exhaustive-deps`; fix the underlying dependency (extract helper, use functional state updates `setX(prev => ...)`).
3. **Component Boundaries & Keys**
   - Keep components small and single-purpose; extract custom hooks when stateful logic grows complex.
   - Never use array index as `key` for dynamic/reorderable lists; use stable unique IDs.
4. **Accessibility & Resilience**
   - Use semantic HTML (`<button>`, `<label>`, `<nav>`) before `div` + `onClick`.
   - Handle loading, empty, and error states explicitly in data-fetching UIs.

## Guardrails
- Never mutate state objects/arrays in place.
- Do not wrap every component in `React.memo`/`useCallback` prematurely—profile first or apply only at proven hot boundaries.
