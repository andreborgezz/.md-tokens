# MEMORIA.md

## Estado atual
Biblioteca `knowledge-skills` estruturada com 17 skills autorais em `skills/custom/` (7 categorias) + `skills/imported/` pronta para skills externas + CLI global `k-skill` (`npm link` ativo).

## Sessões
- **2026-12-03**:
  - **Feito**: Criada arquitetura `skills/<custom|imported>/<categoria>/<skill>/SKILL.md` (inglês, frontmatter YAML). Criadas 17 skills autorais em `skills/custom/` (`token-economy`, `code`, `backend`, `frontend`, `database`, `devops-cloud`, `automations`), importador `scripts/import-skill.mjs`, CLI global `bin/k-skill.mjs` (`list`, `search`, `use`, `import`, `doctor` via `npm link`), e detectores portáteis de runtime `skills/_template/runtime/run-skill.{ps1,sh}` (injetados automaticamente por `k-skill use` quando há `scripts/`).
  - **Decisões**: Separar fisicamente `skills/custom/` (autorais) de `skills/imported/` (clonadas do GitHub); `k-skill use` instala por padrão em `.agents/skills/<skill>/` no projeto atual; skills em inglês, docs/chat em português; `claude-config/` preservado na raiz.
  - **Pendências**: Adicionar futuras categorias sob demanda (ex: `video`, `research`) e detalhar contrato de consumo do orquestrador quando for a hora.
