# Como usar este modelo

1. Copie **tudo desta pasta** (inclusive a pasta oculta `.agents`) pra raiz do projeto.
2. Preencha:
   - `AGENTS.md` — curto, lido em toda conversa (regras e onde está cada coisa).
   - `.agents/CONTEXTO.md` — detalhado, lido só quando precisa.
   - `.agents/MEMORIA.md` — estado atual e decisões; o agente atualiza no fim de cada sessão.
3. Apague este `LEIA-ME.md`.

- Claude Code lê o `CLAUDE.md`, que puxa o `AGENTS.md`.
- Antigravity lê o `AGENTS.md` / `GEMINI.md`.
- Não precisa instalar nada.
- Pasta `.claude/`: Claude Code começa no Haiku e delega tarefas difíceis pro agente `dificil` (Sonnet) e muito difíceis pro `muito-dificil` (Opus).
- Antigravity: escolha **Orchestrator** no seletor de modelo (alterna Carbon e Hydrogen sozinho).

Dica: quanto menor o `AGENTS.md` e a `MEMORIA.md`, menos tokens por conversa.
