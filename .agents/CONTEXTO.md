# Contexto — knowledge-skills

## Arquitetura da Biblioteca
```
knowledge-skills/
├── AGENTS.md                  # Regras globais (curto)
├── CLAUDE.md / GEMINI.md      # Ponteiros para AGENTS.md
├── README.md                  # Visão geral e como usar
├── INDEX.md                   # Catálogo por categoria/tags/complexidade
├── .agents/
│   ├── MEMORIA.md             # Estado atual e log de sessões
│   └── CONTEXTO.md            # Este arquivo (detalhes estruturais)
├── claude-config/             # Config base Claude Code (Haiku/Sonnet/Opus)
└── skills/
    ├── _template/SKILL.md     # Molde padrão
    ├── token-economy/         # Economia de tokens e memória de agentes
    ├── code/                  # Engenharia transversal (architecture, debugging, refactor, review, tests)
    ├── backend/               # node-express, typescript, java-spring
    ├── frontend/              # react, css-tailwind
    ├── database/              # postgresql, sql-server
    ├── devops-cloud/          # docker, aws
    └── automations/           # python
```

## Schema do Frontmatter (`SKILL.md`)
Pensado para compatibilidade com Antigravity/Claude Skills e indexação pelo futuro orquestrador:
- `name`: kebab-case, igual ao nome da pasta.
- `description`: resumo objetivo + triggers de uso ("Use when...").
- `category`: nome da pasta pai em `skills/`.
- `tags`: array YAML curto (`[tag1, tag2]`) para filtragem.
- `complexity`: `low` | `medium` | `high` (sinal para roteamento de modelo).
- `version`: semver (`1.0.0`).

## Diretrizes de Qualidade das Skills
1. Escritas em **inglês** (maior densidade semântica, menos tokens).
2. Sem preenchimento genérico ("be helpful", "write clean code"): toda instrução deve ser acionável ou verificável.
3. Preferir checklists curtos, árvores de decisão e guardrails objetivos.
4. Scripts/exemplos pesados ficam em `scripts/` ou `references/` dentro da pasta da skill, carregados sob demanda.
