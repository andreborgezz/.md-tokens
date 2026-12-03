# knowledge-skills

Biblioteca modular de **skills** organizadas por categoria para uso direto em projetos (Antigravity, Claude Code, etc.) e como **knowledge base** filtrável para orquestração de agentes.

## Estrutura
```
knowledge-skills/
├── AGENTS.md                  # Regras do repositório
├── INDEX.md                   # Catálogo completo de skills
├── claude-config/             # Kit base de economia de tokens (Claude Code)
└── skills/
    ├── _template/SKILL.md     # Molde oficial para novas skills
    ├── token-economy/         # Economia de tokens e memória em camadas
    ├── code/                  # Engenharia transversal (arquitetura, debug, review, testes)
    ├── backend/               # node-express, typescript, java-spring
    ├── frontend/              # react, css-tailwind
    ├── database/              # postgresql, sql-server
    ├── devops-cloud/          # docker, aws
    └── automations/           # python
```

## Como usar
- **Em projetos / agentes**: copie a pasta da skill desejada (ex: `skills/code/systematic-debugging/`) para o diretório de skills do seu projeto/ferramenta, ou aponte o agente para ela.
- **Via orquestrador**: filtre por pasta (`skills/<categoria>/`) e faça parse do frontmatter YAML (`name`, `description`, `category`, `tags`, `complexity`, `version`).
- **Kit Claude Code**: `claude-config/` mantém a configuração base (`Haiku` padrão + agentes `dificil` e `muito-dificil`).

## Importando uma skill de outro repositório
Use `scripts/import-skill.mjs` (requer Node.js e Git). Ele clona o repositório, copia **todos** os arquivos/softwares da skill sem alterar sua estrutura, normaliza o frontmatter do `SKILL.md` (salvando `source`) e atualiza o `INDEX.md`:

```bash
node scripts/import-skill.mjs <repo-url|owner/repo> --category <categoria> [--name <nome>] [--subpath <pasta>] [--dry-run]
```

Exemplo:
```bash
node scripts/import-skill.mjs Vincentwei1021/video-shotcraft --category video --dry-run
```

## Criando uma nova skill manualmente
1. Copie `skills/_template/SKILL.md` para `skills/<categoria>/<nome-da-skill>/SKILL.md`.
2. Escreva o conteúdo em **inglês** (maior aderência e economia de tokens), objetivo e acionável.
3. Adicione a entrada correspondente em `INDEX.md`.
