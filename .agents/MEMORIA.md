# MEMORIA.md

## Estado atual
Biblioteca `knowledge-skills` estruturada com 17 skills em 7 categorias (`token-economy`, `code`, `backend`, `frontend`, `database`, `devops-cloud`, `automations`), mais template padrão em `skills/_template/SKILL.md`.

## Sessões
- **2026-12-03**:
  - **Feito**: Criada arquitetura `skills/<categoria>/<skill>/SKILL.md` (inglês, frontmatter YAML com `category`, `tags`, `complexity`, `version`). Configurados `AGENTS.md`, `README.md`, `.agents/CONTEXTO.md`, `INDEX.md`, `skills/_template/SKILL.md`. Criadas 17 skills: `token-economy` (2), `code` (5), `backend` (3: `node-express`, `typescript`, `java-spring`), `frontend` (2: `react`, `css-tailwind`), `database` (2: `postgresql`, `sql-server`), `devops-cloud` (2: `docker`, `aws`), `automations` (1: `python`). Criada CLI `scripts/import-skill.mjs` para importar skills de repositórios Git externos mantendo todos os arquivos/softwares originais, normalizando frontmatter (`source`) e atualizando `INDEX.md`.
  - **Decisões**: Skills em inglês; docs do repo e chat em português; categorias transversais (`code`, `token-economy`) convivendo com categorias de stack (`backend`, `frontend`, `database`, `devops-cloud`, `automations`); `claude-config/` preservado na raiz.
  - **Pendências**: Adicionar futuras categorias sob demanda (ex: `video`, `research`) e detalhar contrato de consumo do orquestrador quando for a hora.
