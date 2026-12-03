---
name: skill-name-kebab-case
description: One-line summary of what this skill does and exact triggers for when an agent or orchestrator should load it.
category: category-name
tags: [tag1, tag2, tag3]
complexity: medium # low | medium | high
version: 1.0.0
---

# Skill Title

## When to Use
- Trigger condition 1
- Trigger condition 2

## When Not to Use
- Out-of-scope case 1 (point to alternative skill if any)

## Workflow
1. **Step 1**: Actionable instruction.
2. **Step 2**: Actionable instruction.
3. **Step 3**: Verification criteria.

## Guardrails
- Non-negotiable rule or common pitfall to avoid.

## Runtime Execution (when `scripts/` exists)
- Prefer running bundled scripts via the portable detector (`scripts/run-skill.ps1 -Script <name>` on Windows, `scripts/run-skill.sh <name>` on Unix) so the available local runtime (Python, Node, Java, shell) is selected automatically.
- If no compatible runtime is installed, report the detected runtimes and either guide installation or adapt to an available runtime.

## Output Format
- Concise structure expected when this skill completes.
