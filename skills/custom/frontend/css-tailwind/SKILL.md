---
name: css-tailwind
description: Build responsive, maintainable UI layouts using Tailwind CSS and modern CSS primitives without specificity battles or arbitrary overrides. Use when styling components, layouts, or design systems.
category: frontend
tags: [css, tailwind, responsive, layout, styling]
complexity: low
version: 1.0.0
---

# CSS & Tailwind CSS

## When to Use
- Building responsive layouts, component styles, and design tokens with Tailwind or modern CSS.
- Fixing overflow, alignment, z-index, or mobile responsiveness issues.

## Core Standards
1. **Layout Primitives First**
   - Use Flexbox (`flex`, `gap-*`) for 1D alignment and CSS Grid (`grid`, `grid-cols-*`, `gap-*`) for 2D layouts.
   - Prefer `gap-*` over child margin hacks (`mr-4 last:mr-0`).
2. **Mobile-First Responsive Design**
   - Write base styles for mobile, then layer `sm:`, `md:`, `lg:` breakpoints upward.
   - Avoid fixed pixel widths/heights on text containers; use `min-h-*`, `max-w-*`, and `w-full`.
3. **Design Tokens Over Magic Numbers**
   - Use Tailwind's scale (`p-4`, `text-sm`, `rounded-lg`) and theme CSS variables instead of arbitrary values (`w-[347px]`, `text-[#1a2b3c]`).
   - Extract repeated UI patterns into **components** (React/HTML partials) rather than heavy `@apply` abstractions.
4. **No Dynamic Class Concatenation**
   - Tailwind scans static strings at build time. Never write `` `bg-${color}-500` ``; map variants with complete class strings (`const variants = { danger: 'bg-red-500' }`).

## Guardrails
- Never use `!important` (`!`) to fight specificity unless overriding third-party widget CSS.
- Check focus rings (`focus-visible:ring-*`) and color contrast for keyboard/accessibility compliance.
