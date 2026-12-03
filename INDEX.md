# Skills Index

Catálogo de skills por categoria. Todas seguem o padrão `skills/<categoria>/<skill>/SKILL.md` com frontmatter YAML (`name`, `description`, `category`, `tags`, `complexity`, `version`).

## `token-economy`
| Skill | Complexity | Tags | Summary |
| :--- | :--- | :--- | :--- |
| [agent-memory-setup](skills/custom/token-economy/agent-memory-setup/SKILL.md) | `low` | `memory`, `agents`, `model-routing`, `onboarding`, `context` | Layered memory (`AGENTS.md`, `MEMORIA.md`, `CONTEXTO.md`) + tiered model routing. |
| [context-budgeting](skills/custom/token-economy/context-budgeting/SKILL.md) | `low` | `tokens`, `search`, `reading`, `editing`, `efficiency` | Search-before-read, surgical edits, and subagent offloading. |

## `code`
| Skill | Complexity | Tags | Summary |
| :--- | :--- | :--- | :--- |
| [code-architecture](skills/custom/code/code-architecture/SKILL.md) | `high` | `architecture`, `design`, `boundaries`, `adr`, `tradeoffs` | Modular design, boundary contracts, trade-off analysis, and ADRs. |
| [systematic-debugging](skills/custom/code/systematic-debugging/SKILL.md) | `medium` | `debugging`, `root-cause`, `triage`, `incident`, `fix` | Minimal reproduction, single-hypothesis testing, and root-cause fixes. |
| [safe-refactoring](skills/custom/code/safe-refactoring/SKILL.md) | `medium` | `refactoring`, `clean-code`, `modularity`, `tech-debt` | Behavior-preserving cleanup in small verified steps. |
| [code-review](skills/custom/code/code-review/SKILL.md) | `medium` | `review`, `quality`, `security`, `pr`, `checklist` | Senior review checklist: correctness, security, maintainability, tests. |
| [test-strategy](skills/custom/code/test-strategy/SKILL.md) | `medium` | `testing`, `tdd`, `unit-tests`, `integration`, `edge-cases` | High-signal tests covering behavior, edge cases, and minimal mocking. |

## `backend`
| Skill | Complexity | Tags | Summary |
| :--- | :--- | :--- | :--- |
| [node-express](skills/custom/backend/node-express/SKILL.md) | `medium` | `nodejs`, `express`, `api`, `rest`, `middleware` | Express layering, boundary validation, async error handling, timeouts. |
| [typescript](skills/custom/backend/typescript/SKILL.md) | `medium` | `typescript`, `types`, `strict`, `generics`, `type-safety` | Strict TS, discriminated unions, runtime parsing, exhaustiveness checks. |
| [java-spring](skills/custom/backend/java-spring/SKILL.md) | `high` | `java`, `spring-boot`, `jpa`, `rest`, `transactions` | Constructor injection, DTO boundaries, `@Transactional`, JPA N+1 hygiene. |

## `frontend`
| Skill | Complexity | Tags | Summary |
| :--- | :--- | :--- | :--- |
| [react](skills/custom/frontend/react/SKILL.md) | `medium` | `react`, `hooks`, `components`, `state`, `frontend` | Minimal derived state, `useEffect` discipline, keys, accessibility. |
| [css-tailwind](skills/custom/frontend/css-tailwind/SKILL.md) | `low` | `css`, `tailwind`, `responsive`, `layout`, `styling` | Flexbox/Grid primitives, mobile-first tokens, static variant classes. |

## `database`
| Skill | Complexity | Tags | Summary |
| :--- | :--- | :--- | :--- |
| [postgresql](skills/custom/database/postgresql/SKILL.md) | `medium` | `postgresql`, `sql`, `indexing`, `migrations`, `performance` | Strict types, `EXPLAIN ANALYZE`, concurrent indexes, safe migrations. |
| [sql-server](skills/custom/database/sql-server/SKILL.md) | `medium` | `sql-server`, `t-sql`, `indexing`, `locking`, `performance` | SARGable predicates, deadlock prevention, RCSI/NOLOCK hygiene, `sp_executesql`. |

## `devops-cloud`
| Skill | Complexity | Tags | Summary |
| :--- | :--- | :--- | :--- |
| [docker](skills/custom/devops-cloud/docker/SKILL.md) | `medium` | `docker`, `dockerfile`, `compose`, `containers`, `devops` | Multi-stage builds, layer caching, non-root runtime, Compose healthchecks. |
| [aws](skills/custom/devops-cloud/aws/SKILL.md) | `high` | `aws`, `iam`, `cloud`, `s3`, `ecs`, `lambda`, `iac` | Least-privilege IAM, IaC-first, S3/RDS security, log retention & DLQs. |

## `automations`
| Skill | Complexity | Tags | Summary |
| :--- | :--- | :--- | :--- |
| [python](skills/custom/automations/python/SKILL.md) | `medium` | `python`, `automation`, `cli`, `scripting`, `etl` | Idempotent scripts, `pathlib`, explicit timeouts/retries, typed CLIs. |
