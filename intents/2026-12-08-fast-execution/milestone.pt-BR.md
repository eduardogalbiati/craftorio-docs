---
item: 2026-12-08-fast-execution
title: Execução rápida e escalável
summary: "Mais issues entregues por hora e por dólar: testes, módulos, workers, agendamento, custo por passo, modelos."
issue: "eduardogalbiati/craftorio#457"
doc_stage: plan
status: proposed
author: Claude (sessão do Code), a partir da ideia do dono em 2026-12-08
approver: Eduardo Galbiati (product owner)
date: 2026-12-08
source: milestone.md (English)
depends_on:
  - 2026-12-08-tests-tab
  - 2026-11-29-modular-monolith
  - 2026-12-06-horizontal-scaling
  - 2026-12-02-project-templates
stage: intent
stage_guess: false
visibility: public
kind: milestone
issues:
  - eduardogalbiati/craftorio#457
  - eduardogalbiati/craftorio#454
  - eduardogalbiati/craftorio#373
  - eduardogalbiati/craftorio#172
  - eduardogalbiati/craftorio#450
  - eduardogalbiati/craftorio#456
prs: []
release: null
roadmap: null
state_note: "Uma iniciativa que agrupa vários intents como um só conceito (dono, 2026-12-08)."
---

# Marco: execução rápida e escalável

O Craftorio deve rodar mais trabalho, mais rápido e mais barato, em qualquer projeto, começando pelo próprio repositório.

## Por que uma iniciativa só

Os limites são os mesmos em todo lugar:

- **A suíte de testes é o gargalo.** 27 minutos num job de CI; cerca de 22% do tempo de trabalho de uma run.
- **Uma máquina faz tudo.** Agentes e suítes disputam CPU e memória; três suítes ao mesmo tempo deixaram a fábrica sem memória.
- **Runs em paralelo mexem nos mesmos arquivos.** Duas runs mudaram o mesmo botão em sentidos opostos na noite de 07/12.
- **Os modelos são escolhidos por passo sem medição.** Um modelo responde por 82% do custo de uma noite.
- **Projetos importados não foram feitos para agentes.** Os testes atravessam módulos, então todo atalho acaba rodando tudo.

Cada um desses pontos tem o seu intent. Juntos, eles são um objetivo só: mais issues entregues por hora e por dólar, sem perder segurança.

## Os pilares

| Pilar | O que entrega | Iniciativa |
|---|---|---|
| **Ver e melhorar os testes** | Uma aba Testes com a cobertura e um passo a passo para refatorar e organizar os testes, um agente que propõe melhorias com os ganhos, testes novos isolados por regra | [Aba Testes](../2026-12-08-tests-tab/intent.pt-BR.md) · #454, #455 |
| **Módulos com contrato** | O Craftorio em módulos, testes por módulo; o formato que os modelos de projeto seguem | [Monólito modular](../2026-11-29-modular-monolith/intent.md) · #172 |
| **Workers** | Passos determinísticos em outras máquinas, com os agentes locais | [Escala horizontal](../2026-12-06-horizontal-scaling/intent.md) · #373, #380 |
| **Agendamento sem conflito** | Links de dependência, nada de runs em paralelo nos mesmos arquivos, todas as vagas ocupadas | #381, #379 (dentro da #373); [Fluxo contínuo](../2026-12-08-continuous-flow/intent.pt-BR.md) · #464 |
| **Custo por passo** | O modelo de melhor custo por passo, medido; o desenvolvimento no Opus | #450 |
| **Projetos novos já otimizados** | Modelos com módulos, testes prontos para rodar em paralelo e a aba Testes funcionando | [Modelos de projeto](../2026-12-02-project-templates/intent.md) · #456 |

## Ordem sugerida

1. **Agendamento** (a #381 está rodando): acaba com os conflitos entre runs em paralelo.
2. **Testes novos já saem isolados** (#455): o test writer e o revisor garantem testes unitários com dependências mockadas e E2E por módulo, para nada piorar.
3. **A aba Testes** (#454): a cobertura e depois a refatoração guiada dos testes existentes mantendo a cobertura, com os ganhos previstos.
4. **Workers para os passos determinísticos** (#380, depois a #373).
5. **Modelos de projeto** (#456).

A refatoração em módulos (#172) corre em paralelo, como a aplicação no próprio Craftorio. A ordem é uma proposta para o dono confirmar.

## Como medir

A partir dos registros das runs, antes e depois de cada pilar:

- minutos de suíte por run;
- runs por dia por máquina;
- custo por issue entregue;
- runs travadas por conflito ou por memória.
