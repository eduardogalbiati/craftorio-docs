---
item: 2026-12-01-e2e-scenarios
issue: "ainda nenhuma (estudo; relacionada: #9)"
doc_stage: plan
status: proposed          # opções para o dono escolher; nenhuma issue foi aberta
author: Claude (sessão do Code), a partir do pedido do dono de 01/12/2026
date: 2026-12-01
source: plan.md (English)
---

# Plan: menos cenários E2E, agrupados por tela

Três opções, uma recomendação (B) e oito passos que podem virar uma issue cada. Os números vêm do [inventory.md](inventory.md): todos os arquivos de feature e cenários, com a suíte proposta para cada um.

![Tempo da suíte inteira: hoje e as três opções](images/suite-time.pt-BR.svg)

## Hoje e proposto

| | Hoje | A · reagrupar | B · jornadas (recomendada) | C · camada fina |
|---|---:|---:|---:|---:|
| Cenários | 817 | 817 | cerca de 525 | cerca de 130 |
| Arquivos de feature | 134 | 24 pastas, cerca de 60 arquivos | cerca de 30 | cerca de 30 |
| Definições de passo | 2.434 | 2.434 | menos de 1.500 (catraca) | cerca de 400 |
| Suíte inteira, 4 workers | 28 min | 28 min | 22 min | cerca de 11 min |
| Suíte exploratória (só na release) | à mão | à mão | cerca de 20 jornadas, 7 min | cerca de 20 jornadas, 7 min |
| Em quarentena | 64 | 64 | 0 | 0 |
| Uma run executa | a issue dela + smoke | as telas dela + smoke | as telas dela + smoke | as telas dela + smoke |
| Cenários reescritos | 0 | 0 (movidos) | cerca de 450 fundidos | cerca de 700 movidos para testes de DOM |

## As 24 suítes

Uma suíte é uma pasta no seu front (`fronts/build/features/roadmap/`), com a tag `@screen-roadmap`. O tempo é o de relógio com 4 workers.

| Front | Suíte | Arquivos hoje | Cenários hoje | Em quarentena | Cenários na B | Tempo hoje → B |
|---|---|---:|---:|---:|---:|---:|
| ai | agents-and-oracle | 6 | 33 | 2 | 23 | 59 → 47 s |
| ai | night-watch | 1 | 13 | 0 | 8 | 22 → 17 s |
| analyser | city-and-quality | 3 | 56 | 25 | 32 | 202 → 169 s |
| analyser | reports-and-analyses | 3 | 16 | 2 | 9 | 41 → 30 s |
| analyser | security | 1 | 17 | 0 | 7 | 38 → 25 s |
| build | artifacts | 1 | 10 | 0 | 6 | 16 → 11 s |
| build | backlog | 6 | 32 | 1 | 23 | 77 → 67 s |
| build | product-owner | 3 | 25 | 0 | 14 | 46 → 33 s |
| build | project-wizard | 18 | 118 | 1 | 72 | 220 → 168 s |
| build | projects | 1 | 8 | 0 | 6 | 13 → 11 s |
| build | releases | 2 | 22 | 2 | 16 | 41 → 32 s |
| build | roadmap | 14 | 110 | 9 | 69 | 309 → 259 s |
| build | run | 13 | 70 | 10 | 49 | 145 → 124 s |
| build | run-pull-requests | 5 | 13 | 0 | 13 | 26 → 26 s |
| build | runs-list | 6 | 20 | 0 | 15 | 35 → 30 s |
| build | workflows | 6 | 25 | 0 | 17 | 41 → 32 s |
| plan | discovery | 1 | 13 | 0 | 12 | 18 → 17 s |
| plan | documents | 1 | 13 | 1 | 9 | 17 → 14 s |
| plan | inbox | 1 | 6 | 0 | 5 | 6 → 5 s |
| plan | mockups | 1 | 20 | 0 | 15 | 31 → 27 s |
| shell | language | 10 | 35 | 0 | 8 | 61 → 17 s |
| shell | settings | 12 | 65 | 2 | 36 | 102 → 68 s |
| shell | setup-and-clis | 6 | 24 | 1 | 20 | 42 → 39 s |
| shell | shell-and-home | 13 | 53 | 8 | 41 | 86 → 75 s |
| | **Total** | **134** | **817** | **64** | **525** | **28 → 22 min** |

Roadmap e wizard de projeto são divididos em subsuítes (roadmap: quadro, ações do estágio, entradas do item, estados; wizard: origens, passo de análise, revisão) para que nenhuma suíte que uma run executa passe de 25 cenários.

## O que se funde em quê

A regra: cenários de uma suíte que compartilham a abertura e os primeiros passos do caminho viram um cenário só, que percorre o caminho uma vez e verifica cada coisa por vez, com no máximo quatro originais por cenário; cada um mantém a sua tag `@issue-<n>`. A coluna "Shared path" do [inventory.md](inventory.md) é o grupo.

| Hoje | Vira |
|---|---|
| 24 cenários que abrem Settings › General e trocam a interface para português, em 10 arquivos | 8 tours, um por front e um do shell; os outros textos vão para os testes de catálogo de i18n |
| 32 cenários que abrem o wizard em "importar um repositório" com um repositório local (21 + 11) | 8 jornadas em `project-wizard/sources` e `project-wizard/analysis` |
| 9 cenários com o caminho idêntico `Backlog › Roadmap`, em `backlog.feature` e `roadmap.feature` | 3 em `roadmap/board` |
| 7 cenários que abrem o menu de ações do estágio 3 | 2 em `roadmap/stage-actions` |
| 26 cenários no projeto semeado "billing-service" (City, Quality, Reports) | 8 em `city-and-quality` e `reports-and-analyses` |
| 5 cenários que abrem o painel Start no workflow "feature", em `run.feature` e `secret-scan.feature` | 2 em `run` |
| 14 arquivos de três cenários cada em volta do roadmap (`roadmap-skip-next-804`, `roadmap-waiting-merge-797`, …) | seções das subsuítes do roadmap |

Sobreposições contadas: 74 cenários com sequência de ações idêntica à de outro (49 removíveis), 78 quase duplicados (60% dos passos em comum, 42 removíveis), 320 com os quatro primeiros passos de ação iguais (98 grupos), 62 que só abrem uma tela e olham.

## Opções

### D1 · Até onde ir

- [ ] **A · Reagrupar por tela, sem fundir nada**
  - **+** Mecânico: os arquivos mudam de pasta, uma tag `@screen-<nome>`, um mapa dos arquivos de código para as suítes. Uma semana de PRs pequenos.
  - **+** Uma run já consegue executar a suíte da sua tela.
  - **−** Continuam 817 cenários e 28 min; o crescimento de três por issue segue.
  - **−** A quarentena fica como está.
- [x] **B · Reagrupar e depois fundir em jornadas por tela** · recommended
  - **+** Cerca de 525 cenários (−36%), 22 min (−21%), menos definições de passo, a quarentena resolvida no caminho.
  - **+** A regra do test writer muda (estender o cenário da tela), então a suíte para de crescer três por issue.
  - **−** Cerca de 450 cenários são reescritos, suíte por suíte; um cenário mais longo para na primeira falha e esconde as verificações seguintes (por isso o teto de quatro).
  - **−** O ganho de tempo é modesto: a abertura do app ainda é paga cerca de 525 vezes.
- [ ] **C · Uma camada E2E fina: smoke, poucas jornadas por tela, a suíte exploratória**
  - **+** Cerca de 130 cenários e 11 min; a pirâmide como os livros desenham.
  - **−** As verificações de cerca de 700 cenários vão para testes de DOM; muitas precisam do app de verdade (o clone do wizard, os gates da run, a cidade) e perderiam o que provam.
  - **−** A mudança maior e mais cara, com o maior risco de perder cobertura sem perceber.

> [!TIP]
> **Recomendação:** B, com a A como os seus dois primeiros passos. A A já é útil sozinha, e cada suíte da B pode parar ali. A C pode ser reavaliada por suíte quando a B mostrar quais verificações nunca precisaram do app.

## O que roda quando

| Faixa | Conteúdo | Numa run | À noite | Na release |
|---|---|---|---|---|
| smoke | 13 cenários, 30 s | sim | sim | sim |
| suítes de tela | 24 suítes, cerca de 485 cenários | as telas que ela mudou | todas | todas |
| só na release (`@slow`, `@webgl`, `@visual`) | 15 cenários acima de 20 s (13% do tempo), 34 cenários de cidade e 3D, 12 visuais | não | sim | sim |
| exploratória (`@exploratory`) | cerca de 20 jornadas | não | sim, sem bloquear | sim, bloqueando |

O `playwright.config.js` já deixa `@quarantine` de fora com `grepInvert`; `@exploratory`, `@slow` e `@webgl` funcionam do mesmo jeito, cada um com a sua variável (`npm run test:e2e:exploratory`). O passo de E2E da run troca o `--grep` de `@issue-<n>|@smoke` para `@screen-<nome>|@smoke`, com as telas vindas do mapa.

## A suíte exploratória

Ela codifica o [exploratory.md](../../agents/testing/exploratory.md) onde a simulação basta. Cada cenário começa com a pasta de dados vazia (um primeiro uso de verdade) e é longo de propósito.

| Jornadas | Cobre | Cenários |
|---|---|---:|
| O Setup e suas variantes | C1 a C10 (IAs prontas ou não, Git ausente, Gitleaks ausente, os dois idiomas, voltar e reabrir) | 4 |
| As Configurações: mudar, reiniciar, conferir que salvou | C11 a C20, C22 | 6 |
| Os oito caminhos inteiros, do Setup até a cidade e uma primeira run simulada | P1 a P8, que cobrem O1 a O4, N1 a N4, G1 a G4, L1 a L4, U1, U2, A1 a A9, R1 a R5 | 8 |
| Depois do onboarding, em simulação | F1 (merge local), F2 (PR numa cópia bare), F13 (roadmap pelo Product Owner), F14 (a Vigília noturna tenta de novo) | 3 |
| **Total** | 52 das 54 variantes, os 8 caminhos, 4 das 16 verificações de run | **cerca de 21** |

Fica manual (a bateria encolhe para isto): C4 (entrar na conta de uma CLI), C21 (gates no celular), a análise real do P3, e F3 a F12, F15, F16, que precisam de modelos reais e de projetos com defeitos plantados (cerca de US$ 12 por bateria). Tempo estimado: 60 a 90 s por jornada, cerca de 7 min com 4 workers.

## Os 64 cenários em quarentena

| Causa (#9) | Cenários | Onde | Na B |
|---|---:|---|---|
| Sem WebGL no host do engine | 34 | `architecture` 25, `run-3d-view` 5, `city-map-modal` 3, `onboarding` 1 | Fundir em cerca de 12 em `city-and-quality` e `run`, com a tag `@webgl`, rodando na faixa de release onde a cidade desenha. Saem da quarentena sem correção no host. |
| Desatualizados: esperam um gate que não abre mais (feature agora é Automatic por padrão) | cerca de 25 | `roadmap` 6, `run` 5, `navigation` 3, `releases` 2, `ways-of-working` 2, um em cada um de 8 arquivos | Reescrever ao fundir: a jornada escolhe "Validated" antes, como o `run.feature` já faz. Cerca de 8 jornadas. |
| Desatualizado: o modelo padrão do Reviewer mudou | 1 | `agent-providers` | Sai do E2E: um padrão é dado, verificado por teste unitário. |
| O header quebra em duas linhas a 1400 px | 1 | `header` | É uma questão real de layout: fica, como cenário `@visual` de `shell-and-home`. |
| Sem keyring D-Bus no host | 1 | `engine-connection-security` | Faixa de release no Windows, com `@serial`. |
| Instável sob carga | 1 | `live-updates` | Reescrever a espera quando `shell-and-home` for fundida. |
| Não classificado na #9 | 1 | | Visto junto com a sua suíte. |

## Ordem do trabalho

```mermaid
flowchart LR
  A[1 · Mapa e linha de base] --> B[2 · Mover para suítes de tela]
  B --> C[3 · A run executa as suas telas]
  B --> D[4 · O writer estende, teto por suíte]
  D --> E[5 · Fundir as suítes pequenas]
  E --> F[6 · Fundir as cinco suítes grandes]
  A --> G[7 · Suíte exploratória]
  F -.-> H[8 · Medir de novo, fechar a #9]
  G -.-> H
```

1. **Mapa e linha de base.** `scripts/e2e-inventory.js` (o parser deste estudo, mantido): cada cenário, sua suíte, as definições dos seus passos, seu tempo pelo `results.json`. Um mapa `e2e-suites.json` (suíte → pasta de features, globs de código). Os números desta página viram a linha de base. Nenhum cenário muda.
2. **Mover para suítes de tela.** Os 134 arquivos vão para as 24 pastas, cada cenário ganha `@screen-<nome>`; as 21 definições de passo sem uso saem. Um PR por front, com a suíte verde antes e depois. Esta é a opção A.
3. **A run executa as suas telas.** O passo de E2E seleciona `@screen-<nome>|@smoke` pelos arquivos mudados; faixas `@slow`, `@webgl` e `@exploratory` no `playwright.config.js`; a suíte inteira na release e à noite.
4. **O writer estende, com teto.** Os skills `e2e-test-writer-*`: acrescentar uma verificação ao cenário da tela, cenário novo só para caminho novo. O `npm run check` recusa uma suíte acima da sua contagem de cenários e de definições de passo (uma lista que só diminui).
5. **Fundir as suítes pequenas.** As 19 suítes menores, um PR cada, a partir dos grupos de "Shared path"; cada PR lista todos os cenários originais e para onde foram as suas verificações. Idioma: 59 cenários viram 8 tours mais verificações de catálogo.
6. **Fundir as grandes.** Wizard de projeto (118), roadmap (110), run (70), settings (65) e city-and-quality (56), em subsuítes; os cenários em quarentena desatualizados e os de WebGL são reescritos aqui.
7. **A suíte exploratória.** Os scripts auxiliares da bateria manual vão para `scripts/exploratory/`; as 21 jornadas; o `exploratory.md` fica só com o que continua manual. Independente dos passos 2 a 6.
8. **Medir de novo, fechar a #9.** Os mesmos números da linha de base; nenhuma tag `@quarantine` sobrando.

> [!NOTE]
> **Pronto quando:** todo cenário está numa suíte de tela, nenhuma suíte que uma run executa passa de 25 cenários, nenhum está em quarentena, a suíte exploratória roda na release, e os números medidos estão publicados contra os desta página.

## Riscos

> [!WARNING]
> **Um cenário fundido esconde as verificações depois da primeira falha.** O teto de quatro originais por cenário, e soft assertions para verificações independentes de uma mesma tela.

> [!WARNING]
> **O passo 2 move 134 arquivos.** Runs abertas que acrescentam um cenário entram em conflito. Um front por PR, com o roadmap quieto, como o passo 2 do monólito modular.

> [!WARNING]
> **O passo 3 deixa o E2E de uma run mais longo numa tela grande** (até cerca de 2 min em vez de 30 s). O teto de 25 cenários por suíte limita isso; rodar só o smoke continua sendo uma opção por workflow.

> [!WARNING]
> **As estimativas vêm de uma regra de fusão, não de cenários reescritos.** O passo 5 mede as primeiras suítes; se uma suíte fundida economizar menos de 15% do seu tempo, os passos 5 e 6 param nos grupos com caminho idêntico.

## Como os números foram feitos

- **Contado** (main local `10fb10e5`, 01/12/2026): os arquivos de feature lidos com `@cucumber/gherkin`, cada passo casado com a sua definição com `@cucumber/cucumber-expressions`. 18 passos de 8.189 não casaram (aspas e barras no padrão), então 3 das 24 definições "sem uso" são falsas.
- **Medido**: o `results.json` da execução da suíte inteira de 26/11/2026 no WSL (614 cenários, 611 aprovados, 1.274 s, 4 workers), com a duração de cada passo. 584 dos cenários de hoje têm tempo medido; os outros são estimados pela duração média dos seus passos.
- **Estimado**: a opção B agrupa os cenários de uma suíte pelos três primeiros passos de ação, no máximo quatro por cenário fundido, e economiza o tempo dos passos compartilhados uma vez por cenário que some. A opção C supõe um conjunto smoke, quatro jornadas por suíte e a suíte exploratória, a 20 s por cenário.
- **Pelo nome do arquivo**: uma issue "também tem teste unitário" quando um arquivo de teste termina com o seu número; números de issue do repositório antigo podem coincidir, então 290 de 329 é um teto.

## Progresso

| Passo | Status | Run | Commit / PR |
|---|---|---|---|
| 1. Mapa e linha de base | not started | | |
| 2. Mover para suítes de tela | not started | | |
| 3. A run executa as suas telas | not started | | |
| 4. O writer estende, teto por suíte | not started | | |
| 5. Fundir as suítes pequenas | not started | | |
| 6. Fundir as grandes | not started | | |
| 7. A suíte exploratória | not started | | |
| 8. Medir de novo, fechar a #9 | not started | | |
