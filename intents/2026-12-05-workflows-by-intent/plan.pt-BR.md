---
item: 2026-12-05-workflows-by-intent
issue: "eduardogalbiati/craftorio#276"
doc_stage: build
status: accepted          # a ordem de trabalho da spec aprovada, aceita pelo product owner em 05/12/2026
author: Claude (sessão do Code)
approver: Eduardo Galbiati (product owner)
date: 2026-12-05
source: plan.md (English)
---

# Plan: workflows por intenção

A spec ([spec.md](spec.md)) foi aprovada em 05/12/2026. Cada passo abaixo é uma issue do épico [#276](https://github.com/eduardogalbiati/craftorio/issues/276), rodada no workflow feature em modo Local, com merge na main local e entregue numa release por fase. Os passos de uma fase podem rodar em paralelo (um stage do roadmap com 2–3 itens); uma fase começa quando a anterior estiver mergeada.

## Order of work

```mermaid
flowchart LR
  A[Fase 1<br/>tipo, kinds, commits] --> B[Fase 2<br/>releases, tela de Workflows]
  B --> C[Fase 3<br/>perf, chore/style, test, deps]
  C --> D[Fase 4<br/>ci, análise da release]
  D --> E[Fase 5<br/>revert, breaking]
```

| Passo | Issue | Fase | Complexidade | Estimativa | Depende de |
|---|---|---|---|---|---|
| 1. O tipo da issue (`type:*`, criação e triagem) | #277 | 1 | 3 | 1,5–2 h | — |
| 2. O mapa de tipos para todos os tipos | #278 | 1 | 3 | 1,5–2 h | 1 |
| 3. Commits Conventional Commits, a skill `commit-message` e a guarda | #279 | 1 | 3 | 1,5–2 h | — (o tipo do passo 1 quando existir) |
| 3b. Os padrões por tipo no wizard e nas Configurações (mockups em `images/`) | #291 | 1 | 3 | 1,5–2 h | 2 |
| 4. As releases leem os tipos (versão, notas) | #280 | 2 | 3 | 1,5–2 h | 1, 3 |
| 5. Tela de Workflows por categoria (mockup antes) | #289 | 2 | 3 | 1,5–2 h | 2 |
| 6. Workflow perf | #281 | 3 | 4 | 3–4 h | 2 |
| 7. Workflows chore e style | #282 | 3 | 3 | 1,5–2 h | 2 |
| 8. Workflow test | #283 | 3 | 3 | 1,5–2 h | 2 |
| 9. Workflow build/deps | #284 | 3 | 3 | 1,5–2 h | 2 |
| 10. Workflow ci e modelos de fluxo de release | #285 | 4 | 4 | 3–4 h | 2 |
| 11. Análise da release na importação | #286 | 4 | 4 | 3–4 h | 10 |
| 12. Workflow revert | #287 | 5 | 2 | 45–60 min | 2 |
| 13. Modificador de breaking change | #288 | 5 | 3 | 1,5–2 h | 3, 4 |

Cerca de 25–32 h de runs; 3–4 dias de trabalho em stages de 2–3 itens. Fora do roadmap até o dono agendar.

> [!NOTE]
> Antes de ligar a guarda do passo 3 neste repositório, o `CONTRIBUTING.md` registra a troca para `type(área): assunto (#n)` (spec D8).

## Risks

> [!WARNING]
> - **Projetos existentes**: projetos sem etiquetas de tipo precisam continuar funcionando como hoje (R2); um teste com um projeto só com `bug`/`enhancement` garante isso.
> - **A guarda bloqueando runs**: um projeto com convenção própria não pode ser forçado ao Conventional Commits (R3: a convenção do projeto vence).
> - **O workflow ci precisa de um remote**: projetos só Local recebem a análise (passo 11), mas nenhuma mudança de pipeline até terem um.

## Progress

| Passo | Status | Run | Commit / PR |
|---|---|---|---|
| 1. O tipo da issue | not started | — | — |
| 2. O mapa de tipos para todos os tipos | not started | — | — |
| 3. Conventional Commits, skill e guarda | not started | — | — |
| 3b. Os padrões por tipo, wizard e Configurações | not started | — | — |
| 4. As releases leem os tipos | not started | — | — |
| 5. Tela de Workflows por categoria | not started | — | — |
| 6. Workflow perf | not started | — | — |
| 7. Workflows chore e style | not started | — | — |
| 8. Workflow test | not started | — | — |
| 9. Workflow build/deps | not started | — | — |
| 10. Workflow ci | not started | — | — |
| 11. Análise da release na importação | not started | — | — |
| 12. Workflow revert | not started | — | — |
| 13. Modificador de breaking change | not started | — | — |
