# knowledge-skills

Biblioteca modular de **skills** organizadas por categoria para uso direto em projetos (Antigravity, Claude Code, etc.) e como **knowledge base** filtrável para orquestração de agentes.

## Estrutura
```
knowledge-skills/
├── AGENTS.md                  # Regras do repositório
├── INDEX.md                   # Catálogo completo de skills
├── package.json               # Config da CLI global (k-skill)
├── bin/k-skill.mjs            # CLI global: list, search, use, import
├── scripts/import-skill.mjs   # Importador de repositórios Git externos
├── claude-config/             # Kit base de economia de tokens (Claude Code)
└── skills/
    ├── _template/SKILL.md     # Molde oficial para novas skills
    ├── custom/                # Skills autorais (token-economy, code, backend, frontend, database, devops-cloud, automations)
    └── imported/              # Skills clonadas/importadas do GitHub
```

## CLI Global (`k` / `k-skill`)
Para usar de qualquer pasta do PC, instale globalmente uma única vez na raiz do repo:
```bash
npm link
```

Comandos (pode usar `k` ou `k-skill`):
```bash
k list [--origin custom|imported] [--category <categoria>]
k search <termo> [--origin custom|imported] [--category <categoria>]
k use <skill|categoria/skill> [--target <pasta>] [--force]
k clone <repo-url|owner/repo> [--category <categoria>] [--name <nome>] [--dry-run]
k doctor
```
- `k-skill use` copia a pasta inteira da skill (incluindo `scripts/`, `assets/`, etc.) para `.agents/skills/<skill>/` no diretório atual (ou `--target .claude/skills`). Se a skill possuir `scripts/`, injeta automaticamente os detectores portáteis `run-skill.ps1` (Windows) e `run-skill.sh` (Unix), que escolhem o runtime disponível no PC (`python`, `node`, `java`, `pwsh`, `bash`) ou reportam o que falta.
- `k-skill doctor` verifica quais runtimes estão instalados na máquina.

## Importando uma skill de outro repositório
Você pode usar `k clone <repo>` (ou `k-skill import ...`) de qualquer lugar. Se não passar `--category`, a CLI pergunta a categoria no terminal (ou usa `general`). Ela clona o repositório, copia **todos** os arquivos/softwares da skill para `skills/imported/<categoria>/<nome>/`, normaliza o frontmatter do `SKILL.md` (salvando `source`) e atualiza o `INDEX.md`:

```bash
k clone Vincentwei1021/video-shotcraft --category video --dry-run
```

## Criando uma nova skill manualmente
1. Copie `skills/_template/SKILL.md` para `skills/custom/<categoria>/<nome-da-skill>/SKILL.md`.
2. Escreva o conteúdo em **inglês** (maior aderência e economia de tokens), objetivo e acionável.
3. Adicione a entrada correspondente em `INDEX.md`.
