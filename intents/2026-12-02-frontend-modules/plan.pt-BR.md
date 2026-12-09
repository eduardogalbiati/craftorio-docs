---
item: 2026-12-02-frontend-modules
issue: "#482 (épico: o frontend em módulos, fase 2 do #172; sub-issues #239 a #248)"
doc_stage: build
status: approved          # aprovado pelo dono em 02/12/2026, questões D1 a D4 conforme a recomendação
spec: spec.pt-BR.md (aprovada)
date: 2026-12-02
translation: plan.md
---

# Plano: o frontend em módulos

Dez passos, uma issue cada, sob o épico #482. Todo passo deixa a main verde e pode parar ali. O passo 6
espera o #175 (a seleção por módulo do engine); o #218 (as suítes E2E das telas mudadas), a que o passo 10
se junta, fechou em 02/12/2026 com o `scripts/e2e-screens.js`.

> [!NOTE]
> **Números medidos de novo em 2026-12-08** na main em `acfd41e1`, com as definições da spec: o mapa de 33
> módulos refeito arquivo a arquivo (um módulo de tela é uma suíte-mãe do `e2e-suites.json`), as globais da
> página pela regra do `scripts/dep-map.js` (um nome declarado localmente não é uso), o alcance da seleção
> pelas regras do próprio `affected-tests.js`, as rodadas de UI pelo `selection.changed` em
> `runs/<id>/events.jsonl`. O mesmo método no commit do estudo (`3a96ca2a`) devolve as 56 violações, o ciclo
> de 8, os 234 scripts, as 8.515 chaves e as 86 rodadas de UI; não devolve os 1.109 usos (439), as 986
> globais (722) nem os 469 s por rodada (258 s), então esses três foram refeitos com o método novo. Desde
> 02/12: 308 → 355 arquivos do front, 234 → 280 scripts na página, 714 → 853 testes do front, 56 → 57
> violações, o mesmo ciclo de 8.

```mermaid
flowchart LR
  A[1 · Mapa e relatório] --> B[2 · Regra de globais<br/>e ratchet]
  A --> C[3 · Testes com dono]
  A --> D[4 · Harness por módulo<br/>página gerada]
  A --> E[5 · Namespaces do catálogo]
  C --> F[6 · Seleção por módulo]
  D --> F
  E --> F
  B --> G[7 · Quebrar o app.js<br/>sem ciclo]
  G --> H[8 · Globais públicas tipadas]
  H --> I[9 · Contratos de tela]
  F -.-> J[10 · Medir, um mapa<br/>com o #218]
```

## Decisões depois da nova medição (dono, 09/12)

As cinco perguntas da medição de 08/12, todas como recomendado:

1. **Um módulo é uma suíte E2E-mãe (33 módulos)**, não uma sub-suíte (54): as sub-suítes compartilham arquivos e não podem ser donas deles. O E2E continua usando as sub-suítes.
2. **Os 7 arquivos de tela sem suíte ganham uma antes do passo 1:** #505.
3. **Uma trava para testes novos do front vem antes do passo 3:** #506.
4. **A nova linha de base é aceita** (477 usos, 786 globais, 261 s por rodada de UI) no lugar dos três números do estudo que não se reproduzem.
5. **Estrutura primeiro:** a ordem passa a ser 1 → 2 → 4 → 7, depois 3, 8, 9, 5, 6 e 10. O valor está mais no contexto menor para os agentes e na sub-seleção corrigida do passo 4; o ganho de tempo da suíte (~1,4 min por run de UI) vem depois.

**Onde roda:** numa branch `refactor/frontend` criada a partir da `main` depois que o refactor do engine (`refactor/modules`, #172) for juntado e medido, porque os passos 1, 2 e 6 se apoiam na regra de camadas da #173 e na seleção da #175. O conjunto de ícones do kit para todas as telas (#503) roda por último.

Ordem no roadmap: #505 → #239 → #240 → #242 → #245 → #506 → #241 → #246 → #247 → #243 → #244 → #248 → #503.

## Ordem do trabalho

1. **Mapa de módulos e relatório (#239).** `fronts/modules.json`: o módulo e a camada de cada arquivo do front, os
   arquivos, as globais oferecidas e os canais de cada módulo; o `scripts/dep-map.js` imprime a matriz.
   **Arquivos:** `fronts/modules.json`, `scripts/source-tree.js`, `scripts/dep-map.js`, `scripts/check.js`.
   **Pronto quando:** os 355 arquivos do front caem em 33 módulos (23 suítes de tela mães, não as 44
   sub-suítes do #221); um arquivo sem módulo reprova o `npm run check`; o relatório mostra 477 usos e 57
   contra as camadas. Sete arquivos de tela não batem com o `sources` de nenhuma suíte hoje (o quadro de
   Runs `workflows-runs*`, `backlog-new-issue.js`, `project.js`, `project-summary.js`, `project.css`):
   ganham uma.
2. **Regra de globais com ratchet (#240).** A regra `modules` do #173 passa a ler as globais da página.
   **Arquivos:** `scripts/layers.js`, `apps/desktop/test/layers-345.test.js`.
   **Pronto quando:** um uso novo de global para cima ou de tela para tela reprova o check nomeando
   arquivo, global e módulos; os 57 ficam congelados com motivo; uma entrada velha reprova até sair.
3. **Todo teste do front no seu módulo (#241).** Os 853 testes do front vão para `fronts/<front>/test/<suíte>/` e
   `packages/ui-kit/test/<módulo>/`; uma guarda para teste sem dono. Um PR por front.
   **Arquivos:** as pastas de teste, `test/test-suite-layout-305-306.test.js`, `docs/agents/testing.md`.
   **Pronto quando:** todo teste do front tem um módulo dono; os 153 testes do front que não nomeiam
   arquivo de nenhuma tela (22 deles em `fronts/build`; o estudo contou 48 em `build/home`) têm lugar.
4. **Harness da página por módulo, página gerada (#242).** `loadApp({ modules })` carrega as camadas de base e os
   módulos nomeados; as listas do `index.html` são geradas a partir do mapa; o `test-reads.js` liga um
   teste de página aos arquivos dos seus módulos.
   **Arquivos:** `packages/ui-kit/test/renderer-app-harness.js`, `agent-chat-page-harness.js`,
   `fronts/plan/test/discovery-board-harness.js`, `apps/*/renderer/index.html`,
   `scripts/generated-files.js`, `packages/engine/engine/test-reads.js`.
   **Pronto quando:** mudar o `toast.js` seleciona os testes de página que o carregam (ainda 0; 314
   testes carregam a página por um harness); a página gerada (280 scripts, 54 folhas de estilo) é
   idêntica, byte a byte, à de hoje.
5. **Namespaces do catálogo (#243).** Cada um dos 130 namespaces tem dono no mapa (79 de um módulo, 29 de dois ou
   três, 14 comuns, 8 que nenhum script da página usa); uma chave mudada seleciona os testes dos donos.
   **Arquivos:** `fronts/modules.json`, `packages/engine/engine/affected-tests.js`,
   `apps/desktop/test/i18n-catalog-check-329.test.js`.
   **Pronto quando:** mudar uma chave de `backlog.` seleciona os testes de `build/backlog` e as guardas do
   catálogo, não os 104 testes que uma mudança no `en.json` seleciona hoje (10.540 chaves, 1,6 MB com o
   `pt-BR.json`).
6. **Seleção por módulo nos runs (#244).** O front entra no `scope: module` do #175: testes próprios, contratos
   dos consumidores, telas de um schema de canal mudado, guardas.
   **Arquivos:** `packages/engine/engine/affected-tests.js`, `suite-step.js`, `workflows/*.yaml`.
   **Pronto quando:** o replay das 111 rodadas de UI de 02/12 a 08/12/2026 seleciona os conjuntos
   estimados; a suíte inteira na release e à noite não muda.
7. **Quebrar o `app.js`, sem ciclo (#245).** Um registro de boot para os inits do kit de run; `esc`, `$`, `errMsg`
   para o design kit; navegação para settings e dashboard pela moldura.
   **Arquivos:** `packages/ui-kit/app.js`, `view-registry.js`, o kit de run, os 6 usos de settings e dashboard.
   **Pronto quando:** a lista congelada está vazia; nenhum ciclo de módulos; o `app.js` usado por menos de
   40 arquivos (116 hoje; 986 linhas, abaixo do teto desde o #443).
8. **Globais públicas tipadas (#246).** Uma entrada por módulo com `// @ts-check` e JSDoc, tipada no
   `page-globals.js`; ler uma global não oferecida é violação, com ratchet.
   **Arquivos:** a entrada de cada módulo, `packages/contract/page-globals.js`, `jsconfig.pages.json`.
   **Pronto quando:** os módulos de base e cinco telas estão tipados; o `npm run typecheck` passa (68
   scripts da página já têm `// @ts-check`, eram 31 no estudo).
9. **Contratos de tela (#247).** `contract.test.js` por tela: seus canais existem, as respostas falsas dos seus
   testes de página batem com o schema de cada canal; o hash de schema de um canal seleciona suas telas.
   **Arquivos:** `fronts/*/test/<suíte>/contract.test.js`, `packages/ui-kit/test/helpers/screen-contract.js`,
   `scripts/contract.js`.
   **Pronto quando:** os 54 canais chamados por mais de uma tela (dos 383 que a página chama, 450 no
   contrato) são cobertos primeiro; uma mudança de schema seleciona exatamente as telas que o chamam.
10. **Medir, um mapa com o #218 (#248).** A medição do estudo vira um script do repositório; o mapeamento de
    arquivos mudados → suítes E2E do #218 lê o mapa de módulos, para que os dois nunca discordem.
    **Arquivos:** `scripts/front-module-metrics.js` (novo), `scripts/e2e-screens.js` (#218), `scripts/check.js`.
    **Pronto quando:** o script reproduz a linha de base com até 10% de diferença (1.047 arquivos, 261 s por
    rodada de UI; suíte por run de UI 304 s, mediana, 02/12 a 08/12/2026); números publicados no #482
    depois dos passos 4, 6 e 7.

> [!NOTE]
> **Esperado (estimativa, nas proporções do estudo, sem nova simulação):** as 111 rodadas de UI de 02/12 a
> 08/12/2026 levaram 7,3 h de suíte; −7% só com o passo 6 (6,8 h), −19% com os módulos do engine do #172
> (5,9 h), −28% com o `service` dividido por tela (#179) (5,3 h). Por run de UI, de 304 s para cerca de
> 220 s no melhor caso: cerca de 1,4 minuto. O modelo do estudo (59 s + 0,56 s por arquivo) não vale mais:
> a rodada hoje custa 32 s + 0,27 s por arquivo, então seleciona 14% mais arquivos (918 → 1.047) no mesmo
> tempo (258 s → 261 s). Duas mudanças alteram a divisão: 63% das rodadas de UI também mudaram arquivos do
> engine (91% no estudo), e os modelos compartilhados agora trazem 20% dos arquivos selecionados (12%): um
> modelo compartilhado alcança 927 testes (779), o `i18n.js` 1.713 (1.439).

## Riscos

> [!WARNING]
> **O passo 3 move 853 arquivos** (139 a mais em seis dias, ainda criados na raiz do `test/` de cada front)
> e o passo 4 reescreve as listas da página: entram sozinhos, front por front, com o roadmap calmo.

> [!WARNING]
> **O passo 4 seleciona mais testes de página** (182 por rodada de UI, mediana, no estudo; não medido de
> novo, e os testes de página foram de 240 para 314): fecha um buraco, e custa tempo até o harness menor
> deixar cada teste de página mais rápido.

> [!WARNING]
> **O passo 7 é o trabalho de verdade**: 57 usos a desfazer, 21 deles o `app.js` chamando o kit de run;
> cada módulo de base entra no seu PR.

## Progresso

| Passo | Status | Run | Commit / PR |
|---|---|---|---|
| 1. Mapa de módulos e relatório (#239) | não iniciado | | |
| 2. Regra de globais com ratchet (#240) | não iniciado | | |
| 3. Todo teste do front no seu módulo (#241) | não iniciado | | |
| 4. Harness da página por módulo, página gerada (#242) | não iniciado | | |
| 5. Namespaces do catálogo (#243) | não iniciado | | |
| 6. Seleção por módulo nos runs (#244) | não iniciado | | |
| 7. Quebrar o `app.js`, sem ciclo (#245) | não iniciado | | |
| 8. Globais públicas tipadas (#246) | não iniciado | | |
| 9. Contratos de tela (#247) | não iniciado | | |
| 10. Medir, um mapa com o #218 (#248) | não iniciado | | |
