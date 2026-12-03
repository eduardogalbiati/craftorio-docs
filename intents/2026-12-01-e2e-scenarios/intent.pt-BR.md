---
item: 2026-12-01-e2e-scenarios
issue: "ainda nenhuma (estudo; relacionada: #9, os 64 cenários em quarentena)"
doc_stage: plan
status: proposed          # um estudo para o dono escolher; nada está decidido
author: Claude (sessão do Code), a partir do pedido do dono de 01/12/2026
approver: Eduardo Galbiati (product owner)
date: 2026-12-01
source: intent.md (English)
---

# Intent: menos cenários E2E, agrupados por tela

## Problema

A suíte E2E cresce cerca de três cenários por issue, e cada um abre o app de novo para olhar uma tela que outro cenário já abriu.

![Cenários na suíte: hoje e as três opções](images/scenarios.pt-BR.svg)

- **817 cenários em 134 arquivos de feature**, vindos de 329 issues. 192 dessas issues têm exatamente 3 cenários: o test writer acrescenta "os cenários da issue" e nunca mexe nos que existem. 66 dos 134 arquivos têm o nome de um número de issue, não de uma tela.
- **Cresceu 33% em cinco dias**: 562 cenários na v1.5.0 (15/11/2026), 614 em 26/11/2026, 817 em 01/12/2026.
- **O mesmo caminho, de novo e de novo.** 660 cenários começam com o mesmo `the app is open`; 711 passos são `I open "…" in the sidebar`. 320 cenários têm os quatro primeiros passos de ação iguais aos de outro (98 grupos); 74 têm a sequência de ações idêntica à de outro cenário e só mudam o que verificam.
- **Abrir o app é 39% do tempo.** Na execução da suíte inteira de 26/11/2026 (614 cenários, 21,2 min, 4 workers) a abertura levou 3,0 s dos 7,8 s de um cenário; chegar até a tela levou outros 19%. A suíte de hoje é estimada em 28 min (25,5 min sem os em quarentena).
- **Os passos são escritos uma vez e nunca reaproveitados.** 2.434 definições de passo em 130 arquivos (29.020 linhas); 1.397 (57%) são usadas por um único cenário, 2.022 (83%) por um único arquivo de feature, 21 por nenhum.
- **A mesma coisa é testada duas vezes.** 290 das 329 issues também têm um arquivo de teste unitário com o seu número (68 com teste no nível do DOM: 195 cenários). 59 cenários verificam textos em português, ao lado de 27 arquivos de teste unitário de i18n.
- **Nenhum cenário percorre uma jornada inteira.** Um cenário de 817 vai do Setup do primeiro uso, pelo wizard, até uma run; nenhum conclui o wizard e inicia uma run. É o que o dono ainda verifica à mão antes de cada release ([exploratory.md](../../agents/testing/exploratory.md): 54 variantes, 8 caminhos inteiros, 16 verificações de run).
- **Uma run protege só a própria issue.** Ela roda os cenários `@issue-<n>` dela e os 13 `@smoke` (cerca de 30 s); os outros cenários da tela só rodam na release, onde uma falha custa uma rodada de correção. 64 cenários estão em quarentena desde a v1.5.0 (#9).

![Para onde vai o tempo de um cenário](images/time-shares.pt-BR.svg)

![Como a suíte cresceu](images/growth.pt-BR.svg)

Por que agora: nesse ritmo a suíte passa de 1.000 cenários ainda este mês, e a #9 consertaria um a um 64 cenários que um reagrupamento reescreve de qualquer forma.

## Resultado proposto

- Todo cenário pertence a **uma de 24 suítes de tela** (uma pasta por tela dentro do seu front), e um mapa diz quais arquivos de código cada suíte cobre.
- Uma run que muda uma tela roda **o conjunto smoke e a suíte daquela tela**; a suíte inteira roda na release e à noite.
- Uma issue **estende os cenários da tela** em vez de acrescentar três novos; o `npm run check` guarda um teto por suíte que só diminui.
- Os cenários que compartilham abertura e caminho são **fundidos em jornadas**: cerca de 525 cenários em vez de 817, cerca de 22 min em vez de 28.
- Uma **suíte exploratória** separada, com cerca de 20 jornadas longas, codifica a bateria manual do dono (o Setup, as Configurações, os oito caminhos inteiros) em simulação; roda só na release. A bateria manual fica com o que precisa de modelos reais ou de um celular.
- Os **64 cenários em quarentena** são resolvidos pelo reagrupamento: reescritos nas jornadas da sua tela, movidos para uma faixa que tem GPU, ou removidos.
- O ganho é **medido**: cenários, definições de passo, tempo da suíte inteira e tempo de E2E por run, antes e depois de cada passo.

![Cenários por tela: hoje e opção B](images/suites.pt-BR.svg)

## Usuários e sistemas afetados

- **O dono**: uma suíte de release mais curta, uma bateria manual menor, falhas que dizem qual é a tela.
- **O test writer e o healer** (agentes dos workflows): um arquivo de feature por tela para ler e estender, em vez de um arquivo novo por issue.
- **Os arquivos**: `features/`, `fronts/<id>/features/` e seus `steps/` (134 arquivos de feature, 130 de passos), `playwright.config.js`, `scripts/e2e.js`, `scripts/source-tree.js`.
- **Os workflows e skills**: o passo de E2E de `workflows/*.yaml` (hoje `@issue-<n>` mais `@smoke`), os skills `e2e-test-writer-*`, o workflow de release de E2E.
- **Os docs**: `docs/agents/testing/`.
- **Não afetados**: o comportamento do app, a seleção dos testes unitários (o item do monólito modular, #172), o contrato dos canais.

## Restrições

- **Nenhuma cobertura se perde em silêncio.** Todo cenário fundido ou removido é listado com o destino das suas verificações (uma jornada, um teste unitário, ou removido com o motivo).
- **`@issue-<n>` continua** como tag no cenário fundido, para que as verificações de uma issue ainda possam ser achadas e rodadas.
- **Tela por tela.** Cada suíte entra no seu próprio PR, com a suíte verde antes e depois; o roadmap continua rodando enquanto isso.
- **Só simulação.** Nenhum cenário chama um modelo real, nem os da suíte exploratória.
- **Nenhuma ferramenta nova**: Playwright e playwright-bdd, tags e projetos do Playwright como hoje.
- **Nunca mais verde do que a verdade.** A suíte inteira continua rodando antes de uma release.

## Questões em aberto

**D1. Até onde ir?**
**Recomendado:** a opção B do [plano](plan.pt-BR.md): reagrupar por tela e fundir em jornadas. A sozinha não para o crescimento; C reescreve cerca de 700 cenários como testes de DOM, uma mudança grande e arriscada.

**D2. O que uma run executa?**
**Recomendado:** o conjunto smoke, mais a suíte de cada tela que a run mudou (pelo mapa), com teto de cerca de 2 min; as duas suítes grandes (roadmap, wizard de projeto) são divididas em subsuítes para que nenhuma passe de 25 cenários. Hoje uma run executa só os cenários da própria issue e o smoke.

**D3. Quando a suíte exploratória roda?**
**Recomendado:** na tag de release, bloqueando, depois da suíte inteira; à noite sem bloquear (abre uma issue), como a D2 do monólito modular.

**D4. Onde rodam os cenários de WebGL?**
**Recomendado:** numa faixa `@webgl` que roda só onde a cidade desenha (a máquina Windows, ou WebGL por software no host do engine), na release. 34 dos 64 cenários em quarentena estão ali.

**D5. Os cenários de textos em português ficam no E2E?**
**Recomendado:** um tour por front em português (cerca de 8 cenários); os outros 51 viram verificações de catálogo nos testes unitários de i18n que já existem.

**D6. A #9 espera por isto?**
**Recomendado:** sim. A #9 passa a ser "nenhum cenário em quarentena", fechada pelos passos deste plano.
