---
item: 2026-12-16-central-de-eventos
stage: spec
status: draft
date: 2026-12-16
source: spec.md
---

# Spec: Central de eventos e supervisão do Oráculo em modo Shadow

## Requisitos

A primeira entrega cobre os erros do Roadmap e depois a primeira devolução da revisão. A importação de projetos vem em etapa posterior.

**Toda parada tem um registro**

**R1. Registrar falhas do Roadmap antes de existir uma execução.** Usar a #951 para falhas de refinamento e de início. Guardar código estável com pontos, origem, horário, estado, projeto, item, issue quando conhecida, causa em linguagem simples, fatos seguros e ações disponíveis. Deixar o ID da execução vazio. Na #904, apontar cada caminho ausente ou já existente. Na #905, mostrar os dois commits da base. Uma pergunta ao dono é uma parada distinta, com a recomendação existente e sem chamada paga.

**R2. A primeira devolução da revisão de cada execução é registrada uma vez.** Uma execução com três devoluções, como a da #967, tem um só registro, o da primeira. Uma execução retomada continua o registro da execução de origem.

**R3. Agrupar repetições na mesma tentativa.** Mesmo projeto, item, código e fatos mantêm um erro aberto, uma contagem e uma análise. Fatos diferentes ou nova tentativa explícita do dono iniciam outra ocorrência. Refinar com sucesso, iniciar, pular ou remover encerra o erro. Não exibir conselho atrasado no item resolvido.

**R4. Esperas normais ficam em silêncio.** Uma espera por vaga, memória, arquivos compartilhados ou orçamento é uma entrada no histórico, com início e fim. Ela não chama um modelo nem acrescenta notificação.

**O parecer vem antes**

**R5. O parecer é salvo antes do desfecho.** A comparação só vale se a linha do parecer vier antes da linha do desfecho no arquivo do projeto. Um parecer posterior é marcado como atrasado e não conta.

**R6. O parecer sobre a revisão fica oculto até o resultado.** Antes do desfecho, a tela e o canal `oracle:events` dizem apenas que existe um parecer. O texto não está no chat nem nos eventos da execução. O conselho do Roadmap aparece na hora, como a #951 define.

**R7. O parecer só observa.** O turno dele não tem ferramentas. Com a resposta do Oráculo retida em um teste, a execução e o Roadmap chegam ao próximo passo como hoje.

**R8. Cada evento paga no máximo uma análise.** Reiniciar o app no meio de uma análise não gera outra pergunta. Enquanto a correção da #956 está em andamento, nenhuma chamada é feita.

**R9. Sempre mostrar o próximo passo.** Preservar a pausa e o aviso atual do Roadmap. Item e painel mostram causa, próximo passo disponível definido pelo código e motivo de não haver análise em caso de desativação, falta de orçamento, indisponibilidade, outro processo responsável, silenciamento, interrupção ou simulação. Se o Oráculo estiver ocupado, erros pendentes sobrevivem ao reinício. Falhas da central e do Oráculo não geram novos acionamentos de si mesmos.

**A comparação vem depois**

**R10. O app compara por regras fixas.** Cada comparação mostra "concordou" e "estava certo" em dois campos separados, preenchidos pelas tabelas do Design sem chamar um modelo.

**R11. O dono pode corrigir uma comparação.** Ele pode mudar o "estava certo" ou marcar o caso como inconclusivo. O resultado original do app continua no registro.

**R12. A contagem chega a 20 só com devoluções da revisão.** Erros do Roadmap, pareceres atrasados, casos inconclusivos e execuções simuladas não contam. Em 20, o painel avisa que a avaliação está pronta, e nenhuma configuração ou permissão muda.

**Os registros são seguros**

**R13. Os registros ficam separados, limpos e guardados.** Cada projeto tem seus próprios arquivos. Um teste com um exemplo de cada segredo conhecido não encontra nenhum no texto salvo. Só as esperas expiram, depois de `notificationRetentionDays` (30 por padrão; 0 guarda tudo).

**R14. A importação de projetos cabe no mesmo contrato depois.** Um teste informa uma falha de importação fictícia, sem execução, e recebe um registro. Nesta entrega, o código da configuração inicial não chama a central.

## Design

Ampliar a central única definida na #951. Reutilizar os registros e pareceres do Roadmap sem outra cópia do erro ou nova análise paga. As devoluções têm um ouvinte próprio ao lado dos acionamentos normais. Os nomes propostos podem mudar.

**Módulos**

- **Central** (`packages/engine/domains/errors/error-hub.js`, proposta na #951) cuida de identidade, registros, agrupamento e resolução.
- **Parecer** (*novo* `packages/engine/domains/oracle/oracle-shadow.js`): monta a pergunta e lê a resposta com `parseAdvice` e `normalizeAdvice`.
- **Ligação** (*novo* `packages/engine/service/areas/oracle-hub.js`): ouve `run:event` e oferece `report()` ao Roadmap.
- **Quem informa**: `service/issue-refresh.js` e `service/areas/roadmap.js`, ambos em `packages/engine`.

**O que conta como devolução da revisão**

A central lê os eventos `step.transition`. Uma devolução vai do passo de revisão de volta ao passo que escreve o código:

| Workflow | De | Para |
| --- | --- | --- |
| `feature`, `fix`, `chore` | `code_review` | `develop` |
| `perf` | `review` | `optimize` |
| `refactor` | `review` | `refactor` |

Transições causadas por erro, por passo pulado ou pelo supervisor não contam. No `feature`, qualquer uma das três transições de `code_review` para `develop` é uma devolução da revisão, inclusive a que traz só problemas de tela. O R2 continua registrando só a primeira devolução de cada execução.

**Premissa:** os outros workflows ficam fora desta entrega.

**O caminho de um evento**

1. A central salva o evento com as evidências, já sem segredos.
2. Só eventos elegíveis iniciam um turno. Reutilizar o parecer da #951 independentemente das categorias selecionadas. Respeitar a desativação geral, o orçamento e a #956. Esperas, perguntas ao dono e simulações não chamam modelo. Para revisão elegível, gravar a reserva única antes do turno sem ferramentas, limitado a 3 minutos.
3. Ela salva o parecer, ou o motivo de não haver um.
4. Quando o desfecho chega, ela salva o desfecho e a comparação.

Nada espera pela central. Uma falha de gravação vai para o log do app e nunca chega à execução.

**O turno do parecer**

- **Sem ferramentas**: ele lê só as evidências salvas no momento do evento. Não consegue agir nem ler o que aconteceu depois.
- **Evidências de uma devolução**: os problemas apontados, o texto da issue, os arquivos alterados, a rodada da revisão e o custo até ali.
- **Orçamento**: conta no orçamento diário do Oráculo, registrado em `usage.jsonl` com o motivo `shadow`.
- **Alcance**: uma execução silenciada, ou com os avisos ao Oráculo desligados, recebe registro e nenhum parecer.

**Comparação de uma devolução da revisão**

O Oráculo escolhe `continue` (seguir) ou `stop` (parar), com um motivo. Hoje a execução sempre segue, então `continue` quer dizer que ele concordou.

| Parecer | A próxima revisão passa | A próxima revisão não passa |
| --- | --- | --- |
| `continue` | concordou, certo | concordou, errado |
| `stop` | discordou, errado | discordou, certo |

Estes casos têm regra própria:

- **Sem escolha**: um parecer com confiança baixa é inconclusivo.
- **Execução que falhou ou foi cancelada antes da próxima revisão**: inconclusivo.
- **Execução pausada ou interrompida**: o registro continua aberto e acompanha a execução retomada.

**Comparação de um erro do Roadmap**

Recomendar só ações disponíveis no item. Em falha de refinamento, tentar refinar de novo ou iniciar como está. Se o início foi recusado, tentar novamente ou pular. Há concordância quando o dono escolhe essa ação. Pular ou remover sem resultado observável deixa o acerto inconclusivo.

| O que o dono fez | O item começa | O item falha de novo |
| --- | --- | --- |
| O mesmo que o conselho | certo | errado |
| Outra coisa | inconclusivo | inconclusivo |

**Arquivos (difícil de reverter)**

Cada projeto ganha dois arquivos em `<workspace>/oracle/events/`:

- **`<projectId>.jsonl`**: paradas, pareceres, desfechos e correções. As linhas só são acrescentadas, então a ordem prova o que veio primeiro.
- **`<projectId>.waits.jsonl`**: esperas normais. Só este arquivo é limpo pelo prazo.

Os registros não ficam no `index.db`, porque o app orienta o dono a apagar esse arquivo para reconstruí-lo.

**Canais e tela**

- **`oracle:events`** lê somente projetos autorizados, inclusive em consultas agrupadas. Filtrar antes de retornar registros, contagens ou evidências.
- **`oracle:correctComparison`** verifica a autorização do dono no projeto do evento antes de salvar uma correção.
- **`oracle:changed`**, que já existe, avisa a tela para atualizar.
- **A aba de atualizações** do painel do Oráculo ganha três filtros: Paradas, Esperas e Comparações. O contador de não lidas não os inclui.

Sem capturas de tela: o projeto não tem comando de captura nem prévia local. Elas precisam ser anexadas à mão.

## Pontos de atenção

**Integração com a [#951](https://github.com/eduardogalbiati/craftorio/issues/951).** Requisitos conferidos. Testar a mesma ocorrência no item e no painel com uma análise e sem aviso duplicado. Verificar que as ações do dono foram preservadas.

**"Estava certo" é uma estimativa.** Se o Oráculo diz `stop` e a próxima revisão não passa, ninguém sabe se parar teria ajudado. Mitigação: a tela mostra a regra usada, e o dono pode corrigir o resultado.

**Segredos podem escapar do filtro atual.** `redactBaseline` cobre formatos conhecidos de token, mas não uma senha dentro de uma URL ou escrita como `password: valor`. Mitigação: a central usa `scrub`, de `findings.js`, e acrescenta esses dois padrões, com um teste para cada.

**O parecer poderia vazar antes da hora.** Agentes podem ler os eventos de uma execução, e o histórico do chat vai para a tela. Mitigação: o parecer fica só no arquivo da central. Um teste confere a resposta do canal antes do desfecho.

**O texto das evidências pode tentar dar ordens.** Os problemas apontados e as issues são escritos por terceiros. Mitigação: o prompt os trata como dados, e o turno não tem ferramentas.

**Dois processos do app podem usar o mesmo workspace.** Mitigação: o processo em que o evento acontece grava o registro. Só o processo dono do Oráculo pede pareceres e limpa as esperas.

**O app pode fechar antes de um desfecho.** Mitigação: ao iniciar, a central lê os eventos das execuções com registro aberto e o completa.

**O custo cresce a cada execução devolvida.** Mitigação: uma análise por evento, dentro do orçamento diário, que é de US$ 20 por padrão.

**Testes existentes que o revisor deve conferir**

- **Contrato dos canais**: `channels-without-fixture.js` só pode diminuir, então os dois canais novos precisam de uma fixture.
- **Avisos ao Oráculo**: os testes de `createWake` devem passar sem mudanças.
- **Aba de atualizações**: hoje ela lista só mensagens `system`. Os três filtros são a única exceção.

## Perguntas em aberto

**D1. Quando o resultado real de uma devolução da revisão é conhecido?**

**Recomendado:** Na próxima revisão da mesma execução. É o primeiro momento que mostra se a correção funcionou, e fica perto do conselho. O status final e o custo da execução aparecem ao lado.

- Alternativas: no fim da execução; nos dois momentos, com dois resultados separados
**Escolhido:** Na próxima revisão da mesma execução. É o primeiro momento que mostra se a correção funcionou, e fica perto do conselho. O status final e o custo da execução aparecem ao lado

**D2. Um refinamento que para com uma pergunta ao dono é registrado como parada?**

**Recomendado:** Sim, sem parecer do Oráculo. O item está parado, então o histórico precisa mostrar. O refinamento já traz a própria recomendação, e uma segunda custaria mais.

- Alternativas: registrar com parecer; deixar fora da central
**Escolhido:** Sim, sem parecer do Oráculo. O item está parado, então o histórico precisa mostrar. O refinamento já traz a própria recomendação, e uma segunda custaria mais

**D3. O que acontece com falhas, pareceres e comparações depois da avaliação?**

**Recomendado:** Eles ficam, sem exclusão automática nesta versão. A intenção só os garante até a avaliação, e apagar evidência não tem volta.

- Alternativas: seguir o prazo das notificações depois da avaliação; deixar o dono apagar à mão
**Escolhido:** Eles ficam, sem exclusão automática nesta versão. A intenção só os garante até a avaliação, e apagar evidência não tem volta

**D4. O aviso atual "Waiting for memory" (esperando memória) continua?**

A intenção pede esperas silenciosas, mas o app já manda esse aviso ao sino uma vez por espera (#128).

**Recomendado:** Sim. A central não acrescenta aviso próprio, e o que existe continua funcionando. Removê-lo mudaria um comportamento que a intenção não cita.

- Alternativas: remover o aviso e manter só o histórico; manter no desktop e tirar do sino
**Escolhido:** Sim. A central não acrescenta aviso próprio, e o que existe continua funcionando. Removê-lo mudaria um comportamento que a intenção não cita
