---
item: 2026-12-03-workflow-schedules
issue: "to be filed"
doc_stage: plan
status: accepted          # aceito pelo product owner em 03/12/2026, questões em aberto Q1 a Q10 decididas
author: Claude (sessão do Code), a partir do pedido do dono de 03/12/2026
approver: Eduardo Galbiati (product owner)
date: 2026-12-03
source: intent.md (English)
stage: intent
state_note: "intent aceito, ainda sem spec; o épico #484 está aberto, próximo no plano do dono (10/12/2026). Migrado do branch não publicado docs/workflow-schedules, sincronizado no commit 0383ebe2 (Q5: uma run que falhou nunca é repetida)"
---

# Intent: rotinas agendadas de workflows

## Problema

As verificações mais lentas deste repositório só rodam quando alguém corta uma release, então o que elas acham já se acumulou até lá, e a release paga por isso.

- **A release é o primeiro lugar onde as suítes lentas rodam.** O `workflows/release.yaml` roda a suíte unitária inteira, depois a suíte E2E inteira (`e2e_lanes: all` passa ao `scripts/e2e.js` a flag `--all-lanes`: os cenários `@slow` e `@webgl` também), depois a bateria exploratória (`exploratory_suite: run`, `npm run test:e2e:exploratory`), antes da varredura de segredos e do gate de Ship. Os runs de feature e de fix do dia selecionam os próprios testes e um conjunto pequeno de E2E, nunca esses.
- **Por isso o desvio aparece na release.** A release 1.5.0 de 03/12/2026 levou três runs e cerca de 6 h (um falhou depois de 1,4 h, dois foram cancelados depois de 1,9 h e 2,7 h; US$ 10,31 em turnos de agentes) enquanto as lanes E2E e a bateria exploratória eram deixadas verdes de novo na `main` à mão (commits `05966468`, `e7a133ec`, `e6cf3a75`, `4e417bf2`). Nenhuma dessas falhas veio da mudança da própria release.
- **Nada no engine inicia um workflow num horário.** Os runs começam por uma pessoa (a gaveta Start, o dispatch de um roadmap), por um evento da plataforma (`packages/engine/domains/triggers/triggers.js`: `issue_labeled`, `pr_comment`, `ci_failed`, consultados a cada 2 min), por uma cadência contada em runs (`packages/engine/domains/refactor/refactor-cadence.js`: um refactor a cada X runs) ou por uma cadeia (`packages/engine/domains/workflow/pipelines.js`, `<workspace>/pipelines/*.yaml`). O único job noturno, `scripts/exploratory/night.js` (`npm run test:e2e:exploratory:night`), diz isso no cabeçalho: é agendado pelo sistema operacional porque o engine não tem comando agendado. Ele roda fora do engine, então não tem pasta de run, registro de custo, tela de relatório nem lugar no roadmap.
- **A fábrica não olha para si mesma de forma agendada.** O material existe: todo run guarda `<workspace>/runs/<run id>/summary.json` e `events.jsonl` (696 runs hoje), o Analytics e o medidor 24/7 os leem (`packages/engine/domains/analytics/analytics.js`, `packages/engine/domains/run/occupancy.js`), e o `workflows/retrospective.yaml` propõe edições de skills e workflows a partir de um run. Mas a retrospectiva é iniciada à mão, um run por vez, e nada compara runs entre workflows, agentes, rodadas, falhas e custos.

Por que agora: o roadmap roda vários runs por dia e a noite fica quase ociosa; o dono quer que esse tempo ocioso pegue o desvio antes da release e deixe a fábrica se aprimorar.

## Resultado proposto

- **Uma rotina é um workflow mais um agendamento.** O dono cadastra uma rotina nas configurações do projeto, ao lado de `triggers:` (`.craftorio/project.yaml`): qual workflow (ou pipeline salvo) iniciar, com quais entradas fixas, os seus limites próprios, e quando: os dias e o horário (por exemplo toda noite às 03:00, ou todo domingo às 02:00). O engine a inicia nesse horário como um run normal (pasta de run própria, eventos, custo e um lugar no Night watch) e pausa o dispatch do roadmap enquanto ela roda, então nada fora do engine (cron, Agendador de Tarefas) é necessário. Uma rotina perdida porque a máquina estava desligada não roda; o app mostra há quantos dias ela está sem rodar. Um run falho não é tentado de novo; depois de 3 runs falhos seguidos, a rotina é pausada.
- **Toda rotina termina com duas saídas:**
  - um **relatório HTML legível** do que fez e encontrou, guardado para sempre na pasta do run e acessível pelo app;
  - uma **lista de issues sugeridas**, cada uma com título, corpo com evidências, as labels de triagem (`complexity:n`, `impact:n`, `area:*`) e o seu destino. Uma sugestão igual a uma issue aberta vira um comentário nessa issue, não uma nova.
- **O destino das issues sugeridas é local ou remoto**, por rotina: o backlog local do projeto (`<workspace>/backlog/<project id>.local-issues.json`, `packages/engine/domains/backlog/local-backlog.js`: nada sai da máquina) ou o tracker do projeto (como o `workflows/issue.yaml` as registra, com `gh` ou `glab`).
- **As issues de autoaprimoramento são só locais** (dono, 03/12/2026). Elas tratam do workspace do projeto, dos workflows, skills e agentes que esse projeto usa, não do código do produto, então vão para o backlog local desse projeto e nunca para o repositório do produto.
- **Automático ou aprovado, escolha do dono por rotina** (dono, 03/12/2026). Ao cadastrar uma rotina, o dono escolhe se as issues sugeridas são criadas automaticamente no fim do run ou esperam uma aprovação humana: uma lista para aceitar, editar ou descartar, como já diferem os modos `validated` e `auto` do workflow de issue. As issues criadas ficam no backlog com o dono, a não ser que a rotina tenha sido cadastrada com "priorizar assim que encontrar": aí vão direto para o roadmap do projeto.
- **Três primeiras rotinas** para experimentar o mecanismo (dono, 03/12/2026):
  1. **Verificação pré-release.** Na `main`, o que a release roda: a suíte unitária inteira, a suíte E2E com `--all-lanes` e a bateria exploratória, sem Ship e sem tag. O relatório diz o que está vermelho e desde qual commit; as issues nomeiam os cenários que falharam. Ela assume o lugar do `scripts/exploratory/night.js` como job noturno.
  2. **Refactor do que entrou.** As features e fixes mesclados desde o último run da rotina são analisados em busca de refactors (o formato do `workflows/analyze-project.yaml` com `since`, as propostas da aba Refactor, `packages/engine/domains/refactor/refactor-proposals-run.js`), e os primeiros viram issues `refactor` sugeridas para o `workflows/refactor.yaml`.
  3. **Autoaprimoramento.** Os runs desde o último run da rotina são analisados entre workflows, agentes, rodadas, falhas e custos (as pastas de run, os números do Analytics, o medidor 24/7, o log do Night watch `<workspace>/oracle/night-log.jsonl`), e o relatório lista oportunidades de otimização com evidências: um passo que falha muito, uma rodada que se repete, um agente que custa mais que os pares, um gate que espera. As issues vão só para o backlog local do projeto.
- **O ganho é medido.** Para a verificação pré-release: as rodadas de suíte, as rodadas de fix e as horas da release antes e depois (hoje: três runs e 6 h para a 1.5.0). Para as três: as issues sugeridas criadas, aceitas, descartadas e fechadas.

```mermaid
flowchart LR
  A[1 · Cadastrar<br/>workflow + agendamento] --> B[2 · Iniciar<br/>no horário, como run]
  B --> C[3 · Relatório<br/>HTML com o run]
  C --> D[4 · Issues sugeridas<br/>locais ou remotas]
  D --> E[5 · Criar<br/>automático ou aprovado]
  E -.-> F[6 · Roadmap<br/>depois, pelo dono ou pelo PO]
```

## Usuários e sistemas afetados

- **O dono**: as configurações do projeto para cadastrar, pausar e editar rotinas, e um alerta quando uma está há dias sem rodar; uma manhã com relatórios para ler e issues para aprovar, em vez de uma release que para em falhas antigas.
- **O engine**: um agendador ao lado do vigia de triggers (`packages/engine/domains/triggers/triggers.js`) que inicia runs pelo mesmo caminho do roadmap (ocupação, orçamentos, a fila de merge, a vaga `suite` da máquina em `packages/engine/engine/suite-slot.js`); o fim do run, que escreve o relatório e as issues sugeridas.
- **Os workflows**: `workflows/release.yaml` (as suítes, reaproveitadas sem Ship), `workflows/analyze-project.yaml` e `workflows/refactor.yaml`, `workflows/retrospective.yaml` (a análise de um run que a rotina de autoaprimoramento generaliza), `workflows/issue.yaml` (registro local ou remoto, `validated` ou `auto`).
- **O backlog**: `packages/engine/domains/backlog/local-backlog.js` e `issues.js` para os dois destinos; as labels de triagem.
- **O Night watch e o Oracle**: `packages/engine/domains/night/night-watch.js`, `night-limits.js`, `packages/engine/service/channels/nightwatch.js` e a tela `fronts/ai/views/nightwatch/`: o run de uma rotina é um run noturno, com seus limites e uma linha no resumo da manhã.
- **O script noturno**: o `scripts/exploratory/night.js` se aposenta quando a verificação pré-release passar a rodar.
- **Não afetados**: os gates da própria release (uma rotina nunca faz Ship, tag ou push); as regras dos triggers da plataforma; o projeto de um usuário, a não ser que o dono cadastre uma rotina nele.

## Restrições

- **Uma rotina inicia trabalho, nunca o entrega.** Sem Ship, sem tag, sem push, sem merge no remoto, sem gate respondido pelo dono: valem a regra do vigia de triggers e a lista `NEVER_ALLOWED` do Night watch.
- **Uma rotina é um run normal.** A mesma pasta de run, eventos, orçamentos e contabilidade de custo de um run iniciado à mão, com os limites próprios da rotina; o Night watch e o Analytics a veem sem caso especial.
- **As issues de autoaprimoramento nunca saem da máquina.** Seja qual for a configuração da rotina, vão para o backlog local do projeto.
- **A aprovação é o padrão.** Uma rotina cadastrada sem um "criar automaticamente" explícito espera a aprovação do dono.
- **Nenhum agendador externo.** Nenhuma dependência de cron ou do Agendador de Tarefas; o engine guarda o agendamento e o seu estado no workspace, para que um reinício ou um segundo app nunca inicie o mesmo horário duas vezes (a regra do arquivo de reivindicação do vigia de triggers).
- **O repositório é público.** As issues do produto podem ser registradas no remoto; relatórios e issues ficam sem segredos, tokens e caminhos privados, como os registros de run já ficam.

## Questões em aberto

**Q1. Concorrência com o roadmap.** Uma rotina às 03:00 pode encontrar um run do roadmap ainda em andamento (o Night watch mantém o roadmap andando à noite). A rotina espera uma vaga livre, roda ao lado do roadmap (dividindo a vaga `suite` da máquina) ou pausa o dispatch do roadmap enquanto roda?
**Decidido (dono, 03/12/2026):** a rotina pausa o dispatch do roadmap enquanto roda: ela concorre com os outros workflows pela máquina. Por isso o agendamento nomeia os dias além do horário, para o dono colocar as rotinas em dias e horas que não apertem o roadmap.

**Q2. A máquina está desligada ou dormindo no horário.** Uma rotina perdida roda assim que o app volta, espera o próximo horário ou pergunta ao dono?
**Decidido (dono, 03/12/2026):** uma rotina perdida não roda. O app mostra um alerta de que a rotina está há N dias sem rodar, até ela rodar de novo.

**Q3. Limites de custo por rotina.** Cada rotina tem o seu próprio teto de custo e duração, ou usa os limites do workflow e os limites desta noite do Night watch (`packages/engine/domains/night/night-limits.js`)?
**Decidido (dono, 03/12/2026):** cada rotina tem limites próprios, definidos no cadastro.

**Q4. Onde os relatórios ficam e são mostrados.** Na pasta do run, em `<workspace>/reports/` ou nas duas? Por quanto tempo ficam guardados?
**Decidido (dono, 03/12/2026):** na pasta do run (`<workspace>/runs/<run id>/`), guardados para sempre.

**Q5. O que acontece quando uma rotina falha.** Uma suíte vermelha é o achado normal da verificação pré-release, não uma falha. Depois de quantos runs falhos seguidos da própria rotina (erro de ambiente, limite, travamento) ela é pausada?
**Decidido (dono, 03/12/2026):** um run falho não é tentado de novo, e não há opção de retentativa: a rotina espera o próximo horário agendado. Depois de 3 runs falhos seguidos a rotina é pausada, até o dono ligá-la de novo.

**Q6. Onde ficam as issues de autoaprimoramento.** O backlog local hoje é por projeto (`<workspace>/backlog/<project id>.local-issues.json`). As issues de autoaprimoramento ganham um backlog do próprio workspace?
**Decidido (dono, 03/12/2026):** não, continuam por projeto. A diferença é o assunto: o workspace do próprio projeto, os workflows e agentes que esse projeto usa, não o código do produto. Elas vão para o backlog local desse projeto.

**Q7. Uma issue sugerida igual a uma aberta.** Não criar nada e comentar na issue aberta, ou só listá-la como duplicada no relatório?
**Decidido (dono, 03/12/2026):** comentar na issue aberta, como o `scripts/exploratory/night.js` faz com a sua única issue "Exploratory suite red at night".

**Q8. Quem planeja as issues criadas.** Elas ficam no backlog ou vão para o roadmap do projeto?
**Decidido (dono, 03/12/2026):** por padrão ficam no backlog com o dono. Uma rotina pode ser cadastrada com "priorizar assim que encontrar": as issues que ela cria vão direto para o roadmap do projeto.

**Q9. Onde as rotinas são cadastradas.** Nas configurações do workspace ou nas do projeto?
**Decidido (dono, 03/12/2026):** nas configurações do projeto, ao lado de `triggers:` (`.craftorio/project.yaml`).

**Q10. Quem pode cadastrar uma rotina num projeto com colaboradores?**
**Decidido (dono, 03/12/2026):** o Craftorio não tem permissões hoje, então qualquer um que use o projeto pode. Isso acompanha as permissões quando elas existirem.
