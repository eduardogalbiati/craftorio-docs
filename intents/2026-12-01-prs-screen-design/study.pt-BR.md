---
item: 2026-12-01-prs-screen-design
source: study.md (English)
---

# Estudo: a tela de PRs, uma proposta visual

A proposta de design da tela de PRs, feita em 2026-12-01, e o frontend simulado que a mostrou no app. Esta nota foi escrita na migração: a proposta vivia num canvas de design e nas notas de uma sessão, não num documento de repositório.

## Duas direções

- **A · Perto do GitHub:** uma lista e depois as abas Conversation, Files changed, Checks e Commits, como no GitHub.
- **B · Do jeito do Craftorio:**
  - uma caixa de entrada ordenada pelo próximo passo, com prévia;
  - o PR contado como a história do seu run, com um inspetor de pedidos;
  - uma revisão escrita como rascunho e enviada aos agentes.

**Recomendado:** B para a lista e o detalhe, com o diff de arquivos de A dentro (reusando o visualizador de diff da #118).
**Decidido (dono, 2026-12-01):** B. A caixa de entrada ganhou a visão "Detalhes do PR" e um botão separado "GitHub ↗".

## O frontend simulado

Uma aba Prévia de laboratório na tela de PRs, com dados de exemplo, escondida a menos que o modo desenvolvedor esteja ligado. Ela está na branch local `feat/prs-screen-mock` (não enviada), em quatro commits:

| Commit | O quê |
|---|---|
| `28fbcee7` | A aba Prévia de laboratório, com a experiência de PR parecida com a do GitHub, sobre dados de exemplo |
| `ce335e7d` | Números de linha do diff legíveis, espaço sob a barra de abas |
| `3967c824` | Cabeçalho numa linha só (título, abas, filtros da Prévia), sem subtítulo |
| `61b737a4` | Itens do cabeçalho a partir da esquerda; os filtros da Prévia cabem na linha das abas |

Os dados de exemplo (`fronts/build/views/pulls/mock-data.js`) documentam o contrato que a tela pede ao motor: lista, detalhe, linha do tempo, threads, revisões, arquivos, diffs, checks, commits, "desde a minha revisão" e o rascunho da revisão.

## O que o motor teve de ganhar

1. A lista com PRs mergeados e fechados, filtros e contagem por estado.
2. Um detalhe para qualquer PR, não só o de um run: corpo, linha do tempo, labels, revisores.
3. Arquivos e diff vindos da plataforma, por commit, e o que mudou desde a última revisão.
4. Threads de revisão completas (todos os comentários, inclusive os resolvidos).
5. Commits com o status dos checks.
6. Checks com o trecho do log do job que falhou, e rodar de novo.
7. Ações de escrita: comentar, responder, resolver uma thread, enviar uma revisão a partir de um rascunho.
8. Um run de correção para um PR que não tem run (Dependabot e afins).
9. Os eventos do run e os do PR numa linha do tempo só.
10. O mesmo no GitLab.

Isso virou as issues #225 a #231, todas fechadas e listadas no changelog da 1.5.0; a #231 fez a experiência nova substituir a lista antiga.
