# AGENTS.md — knowledge-skills

## Ao começar
1. Leia este arquivo.
2. Leia `.agents/MEMORIA.md` (estado atual e o que foi feito por último).
3. Só abra `.agents/CONTEXTO.md` ou `INDEX.md` na seção que precisar.

## Ao terminar
Escreva no fim do `.agents/MEMORIA.md`: data, o que foi feito, decisões, pendências. Atualize "Estado atual" se mudou.

## Em uma frase
Biblioteca modular de skills organizadas por origem (`custom/` e `imported/`) e categoria (`skills/<origem>/<categoria>/<skill>/SKILL.md`), com CLI global `k-skill`.

## Regras que nunca podem ser quebradas
- Skills ficam em `skills/<custom|imported>/<categoria>/<skill>/SKILL.md` e são escritas em **inglês** (economia de tokens e melhor aderência).
- Documentação do repo (`AGENTS.md`, `.agents/`) e respostas no chat são em **português**.
- Todo `SKILL.md` deve seguir o frontmatter padrão de `skills/_template/SKILL.md`.
- Ao adicionar/remover/mover uma skill, atualizar `INDEX.md`.
- Perguntar antes de decisão nova. Ressalvas vão no chat, não dentro dos arquivos.

## Onde está cada coisa
- `skills/custom/<categoria>/<skill>/`: skills autorais criadas na biblioteca
- `skills/imported/<categoria>/<skill>/`: skills importadas de repositórios externos
- `skills/_template/SKILL.md`: molde oficial de skill
- `bin/k-skill.mjs`: CLI global (`k-skill list|search|use|import`)
- `scripts/import-skill.mjs`: importador de skills de repositórios Git externos
- `INDEX.md`: catálogo completo por categoria, tags e complexidade
- `claude-config/`: configuração original de economia de tokens (Claude Code)
- Memória: `.agents/MEMORIA.md` · Contexto completo: `.agents/CONTEXTO.md`

## Escolha de modelo (economia)
Use o modelo mais barato que resolve. Classifique a tarefa antes de começar:
- **Fácil** (pergunta, consulta, ler um trecho, editar .md, renomear, resumir): faça direto.
- **Difícil** (analisar vários pontos, corrigir algo que deu errado, mudança em mais de um lugar, revisar): no Claude Code, delegue ao agente `dificil` (Sonnet).
- **Muito difícil / alto risco** (regra nova que afeta tudo, erro grave, mudança grande, "dificil" não resolveu): no Claude Code, delegue ao `muito-dificil` (Opus).
- Claude Code começa no **Haiku** (`.claude/settings.json`).
- **Antigravity**: o agente não troca de modelo sozinho. Use **Orchestrator** no seletor (alterna Carbon/Hydrogen sozinho). Sem Orchestrator: Hydrogen por padrão; se a tarefa for muito difícil, avise o André pra trocar pra Carbon; se for trivial, sugira um modelo mais leve (Flash/Flash-Lite, se aparecer no seletor).

## Economia de tokens
- Este arquivo é lido em toda conversa: manter curto. Detalhe vai no CONTEXTO.
- Não abrir arquivos grandes inteiros (gerados, base64, minificados, lock files, dumps). Buscar só o trecho, apenas caso tenha sido pedido.
- Não reescrever arquivo inteiro pra mudar pouca coisa: editar só o trecho.
- MEMORIA curta: resumir sessões antigas em 1 linha.
- Respostas curtas, em português, sem repetir o que já foi dito.
