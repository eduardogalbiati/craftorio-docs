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

## Files that change

Dos arquivos esperados de cada issue (cada uma lista os seus):

- `packages/shared/default-workflow.js`, `packages/engine/domains/project/project-manifest.js`, `packages/engine/domains/project/projects.js`: os tipos, o mapa de tipos e a resolução (#277, #278).
- `packages/engine/domains/po/product-owner.js`, as telas de criação e triagem de issues, `skills/` (uma skill `commit-message`): o tipo na criação e na triagem, a convenção de commit (#277, #279).
- `workflows/*.yaml`: o prefixo de commit e a guarda `commit_check` (#279); os workflows novos `perf`, `chore`, `style`, `test`, `deps`, `ci`, `revert` (#281–#285, #287).
- `packages/shared/release-version.js`, `packages/engine/domains/releases/`: versão e notas por tipo, a análise da release (#280, #286).
- `fronts/analyser/views/project/project-settings.js`, o passo 3 do wizard, `fronts/build/views/workflows/`: as configurações por tipo e a tela de Workflows (#291, #289).
- `packages/shared/i18n/en.json`, `pt-BR.json`; testes em `packages/engine/test/`, `fronts/*/test/`.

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

Cerca de 25–32 h de runs; 3–4 dias de trabalho em stages de 2–3 itens. Agendado pelo dono em 05/12/2026 (abaixo).

Roadmap de 05/12/2026: a fase 1 (passos 1–3b) rodou primeiro; o stage A rodou os passos 7–9 (#282–#284, com a #306: este repositório só com os workflows padrão); o stage B roda os passos 6, 10 e 12 (#281, #285, #287), e depois o stage C o passo 11 (#286). Os passos 4, 5 e 13 (#280, #289, #288) esperam a revisão dos mockups pelo dono.

> [!NOTE]
> Antes de ligar a guarda do passo 3 neste repositório, o `CONTRIBUTING.md` registra a troca para `type(área): assunto (#n)` (spec D8).

## Risks

> [!WARNING]
> - **Projetos existentes**: projetos sem etiquetas de tipo precisam continuar funcionando como hoje (R2); um teste com um projeto só com `bug`/`enhancement` garante isso.
> - **A guarda bloqueando runs**: um projeto com convenção própria não pode ser forçado ao Conventional Commits (R3: a convenção do projeto vence).
> - **O workflow ci precisa de um remote**: projetos só Local recebem a análise (passo 11), mas nenhuma mudança de pipeline até terem um.

## Proof

- A run de cada passo: os testes de aceitação (escritos antes), a suíte unitária completa e os E2E afetados passam; a revisão aprova.
- Os commits da run usam o padrão Conventional Commits depois do merge da #279 (os da própria #279 já usam).
- Cada passo terminado marca a sua linha na tabela de Progress abaixo (sdlc-record, #290) e o portal mostra.
- Da fase 2 em diante: uma release com versão e notas vindas dos tipos das issues (#280).

## Progress

| Passo | Status | Run | Commit / PR | Issue |
|---|---|---|---|---|
| 1. O tipo da issue | feito | 20261205-123121-ca991810 | c24fe1f4 | #277 |
| 2. O mapa de tipos para todos os tipos | feito | 20261205-153522-6c3f7172 | e719551 | #278 |
| 3. Conventional Commits, skill e guarda | feito | 20261205-123122-5a62acd0 | 0c0123c0 | #279 |
| 3b. Os padrões por tipo, wizard e Configurações | feito | 20261205-153524-9cce0ebf | 24255e8 | #291 |
| 4. As releases leem os tipos | feito | 20261206-013858-7fc4ad1a | 46d160c | #280 |
| 5. Tela de Workflows por categoria | feito | 20261206-030340-a657201d | f6ab314 | #289 |
| 6. Workflow perf | feito | 20261205-211256-22a32532 | 8e3e33e | #281 |
| 7. Workflows chore e style | feito | 20261205-183054-cb104bf5 | 50ed211 | #282 |
| 8. Workflow test | feito | 20261205-183056-7d96f816 | 0786989 | #283 |
| 9. Workflow build/deps | feito | 20261205-183057-3e8d1b57 | 5d70943 | #284 |
| 10. Workflow ci | feito | 20261205-211258-cec34257 | 1466a7a | #285 |
| 11. Análise da release na importação | feito | 20261205-231324-d4f695ba | 5c1eeb4 | #286 |
| 12. Workflow revert | feito | 20261205-211300-f7c76237 | 580ea4c | #287 |
| 13. Modificador de breaking change | not started | — | — | #288 |
