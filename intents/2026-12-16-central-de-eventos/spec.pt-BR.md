---
item: 2026-12-16-central-de-eventos
stage: spec
status: draft
date: 2026-12-16
source: spec.md
---

# Spec: Central de eventos e supervisão do Oráculo em modo Shadow

**Adendo de escopo, 2026-12-16**

O dono ampliou o escopo depois de aceitar a intenção. A intenção assinada continua sem edição, como linha de base histórica, e não foi assinada de novo. Onde as duas diferem, vale este adendo.

| Assunto | Intenção assinada | Decisão posterior do dono |
| --- | --- | --- |
| Origens | Erros do Roadmap e depois a primeira devolução da revisão | Todos os erros de todos os módulos do engine, desde a primeira versão |
| Importação de projetos | Etapa posterior | Primeira versão, com clone e instalação de dependências reais |
| Início | Não citado | A central nasce com o engine |
| Shadow | Primeira devolução da revisão | Primeira devolução da revisão e falhas de CI |
| Avisos | Sem novos itens no sino | Todos os eventos chegam à central. O destino é decidido depois da captura (D7). |

O resto da intenção continua: o parecer em Shadow só observa, não há tela nova, e só devoluções da revisão contam para as 20 comparações.

## Requisitos

Uma só central recebe todos os erros do engine desde a primeira versão. A #951 é o primeiro caso provado de ponta a ponta, não o limite do que é capturado.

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

**Todo módulo informa**

**R14. A importação de projetos informa falhas reais.** Em testes sem rede, um `git clone` real e um `npm install` real falham. Cada um deixa um registro sem execução, com a nova tentativa que o app já oferece.

**R15. Todo módulo do engine é coberto desde a primeira versão.** Cada módulo de `packages/engine/modules.json` tem um teste que força uma falha e encontra o registro dela. Os testes cobrem canais síncronos e assíncronos, retornos de falha tratados, tarefas internas, workflows, subprocessos e inicialização.

**R16. A central começa primeiro.** Cada hospedeiro do engine a inicia antes de carregar o serviço. Uma falha antes de o workspace abrir tem registro, sem projeto e sem execução.

**R17. A captura nunca muda o resultado.** Com a central funcionando, lenta ou quebrada, um canal devolve o mesmo valor ou o mesmo objeto de erro, e um processo termina com o mesmo código. Fora de uma saída fatal, informar um erro não usa o disco em quem chamou.

**R18. Uma falha é uma só ocorrência entre as camadas.** Um erro que passa por subprocesso, domínio e canal deixa um registro. Uma execução que falhou é ligada aos próprios arquivos, sem um segundo diagnóstico.

**R19. Os nomes dos eventos são estáveis e pertencem a um módulo.** Os nomes seguem `módulo.ação.resultado`. Cada entrada do catálogo diz seu módulo do engine, e `release.deploy.failed` aponta para `releases`. Um nome sem módulo válido reprova na verificação.

**R20. A captura precede o encaminhamento.** Todo evento emitido por qualquer módulo do engine gera registro na central, mesmo sem política ou consumidor. Cada repetição incrementa a contagem. Eventos sem destino ficam visíveis como `unmapped` (não mapeado), com evidências seguras. Sem descarte automático, aviso externo ou chamada paga por padrão. Uma política explícita pode depois dispensar o encaminhamento ou conectar um ou mais consumidores. Preservar o histórico conforme a retenção. Manter as políticas já definidas.

**R21. Eventos globais ficam à parte.** Um evento sem projeto vai para um arquivo global. Ele não leva nome, caminho nem conteúdo de projeto, e nunca aparece na consulta de um projeto.

**R22. Um processo que morreu é percebido depois.** Se o engine termina sem uma parada normal, o próximo início registra um `engine.process.interrupted`, com o último sinal de vida e a causa como desconhecida.

**R23. Uma falha de CI recebe um parecer oculto.** A primeira falha de CI de uma execução segue os requisitos R5 a R8 e R10. Ela não muda nada na execução e não conta para as 20.

**R24. Código novo não consegue pular a central.** O `npm run check` reprova um módulo sem entrada no catálogo, ou um caminho de falha que não informa, não repassa o erro nem diz por que ele é esperado. Todos os testes da central rodam com zero chamadas de modelo.

## Design

Ampliar a central única definida na #951. Reutilizar os registros e pareceres do Roadmap sem outra cópia do erro ou nova análise paga. `createWake` e seus `WAKE_KINDS` não mudam. Os nomes de arquivo marcados como *novo* são propostas.

**Módulos**

- **Emissor** (*novo* `packages/engine/domains/errors/error-report.js`): o pequeno `report()` que todo módulo chama. Ele guarda os eventos na memória até a central ficar pronta.
- **Central** (`packages/engine/domains/errors/error-hub.js`, proposta na #951): cuida de identidade, registros, agrupamento e resolução.
- **Catálogo** (*novo* `packages/engine/domains/errors/event-catalog.js`): nomes, módulos e fatos permitidos.
- **Políticas** (*novo* `packages/engine/domains/errors/event-policies.js`): aviso e Oráculo por evento.
- **Parecer** (*novo* `packages/engine/domains/oracle/oracle-shadow.js`): monta a pergunta e lê a resposta com `parseAdvice` e `normalizeAdvice`.
- **Ligação** (*novo* `packages/engine/service/areas/oracle-hub.js`): conecta a central a `run:event`, aos avisos e ao Oráculo.

O emissor é um arquivo separado por causa da regra de camadas. O código em `packages/engine/engine/` não pode exigir um domínio, só os utilitários listados em `scripts/layers.js`.

**Como a central começa**

1. `packages/engine/bin/craftorio-engine.js` e `apps/desktop/host/main.js` carregam o emissor antes do serviço.
2. Os eventos esperam na memória, sem supor um projeto.
3. Quando o workspace abre, a central limpa os eventos em espera e os grava.
4. Se o processo precisar sair antes, ele grava os eventos já limpos no lugar que a D6 decidir.

**Onde os erros são capturados**

| Origem | Ponto de captura |
| --- | --- |
| Canais, síncronos ou não | `guarded()` em `service/index.js`, por onde passa todo canal de `api` |
| Canais sem resposta | O mapa `notifications` do mesmo arquivo, que hoje não tem proteção |
| Falhas tratadas, como `{ ok: false }` ou `status: 'failed'` | O código que monta o resultado |
| Tarefas internas | Cada temporizador e cada promessa em segundo plano |
| Workflows | Os eventos da execução, por referência |
| Subprocessos | Cada lugar que inicia um; hoje 36 arquivos do engine carregam `child_process` |
| Threads de trabalho | `worker-client.js` |
| Erros fatais | `uncaughtExceptionMonitor` do Node, que observa sem impedir a saída |

Um módulo pode saber mais que o canal acima dele. Vale o informe mais interno, e as camadas de fora só acrescentam contexto.

**Premissa:** "todos os módulos" são os módulos do engine em `modules.json`. Um erro que fica dentro de uma tela e nunca chega ao engine está fora do escopo.

**O que não pode ser capturado**

Nenhum código dentro de um processo consegue informar quando esse processo não pode executar. Estes casos só são percebidos no próximo início, ou nunca:

- **Fim repentino**: encerramento forçado, queda de energia ou o sistema matando o processo por falta de memória.
- **Quebra nativa**: falha dentro do Node, do Electron ou de uma biblioteca nativa.
- **Antes da primeira linha**: falta o Node, ou o próprio arquivo do emissor não carrega.
- **Engine travado**: código que nunca devolve o controle. O registro só é gravado se ele voltar.
- **Sem onde gravar**: disco cheio ou só de leitura. A central usa a saída de erro e a memória.

O próximo início compara o sinal de vida do `.lock` de `run-owner.js`, renovado a cada 5 segundos. Isso dá um horário aproximado, nunca uma causa.

**Catálogo**

O módulo vem de `packages/engine/modules.json`, em que o caminho mais longo vence. Ele não vem do nome da pasta: `releases`, por exemplo, também contém `domains/local/local-push.js`.

- **Nome**: `módulo.ação.resultado`, em minúsculas. A primeira parte pode ser um apelido curto, como `release` é para `releases`.
- **Ligação**: a entrada sempre diz o módulo. Nada o adivinha pelo nome.
- **Estabilidade**: um nome publicado nunca é reutilizado com outro sentido.
- **Tela**: contexto opcional, nunca parte do nome.
- **Desconhecido** — preservar nome seguro, módulo, ação e resultado de origem. Usar `<módulo>.unclassified.failed` apenas para erro sem código. Um evento novo pode ser de sucesso.

**Um evento como ele é lido**

Os valores são ilustrativos. O `ciRunOf`, em `release-production.js`, já lê o resultado da execução de CI que uma tag iniciou.

```json
{
  "schema": 1,
  "id": "evt_01",
  "name": "release.deploy.failed",
  "module": "releases",
  "scope": { "kind": "project", "projectId": "shop", "itemId": null, "runId": null },
  "correlation": { "id": "cor_01", "parentEventId": null, "channel": null },
  "time": {
    "occurredAt": "2026-12-16T15:04:05.120Z",
    "recordedAt": "2026-12-16T15:04:05.310Z",
    "lastSeenAt": "2026-12-16T15:04:05.120Z"
  },
  "count": 1,
  "cause": "The CI run of tag v1.4.0 failed.",
  "evidence": {
    "facts": { "tag": "v1.4.0", "status": "completed", "conclusion": "failure" },
    "refs": [{ "kind": "ci_run", "url": "https://example.com/ci/42" }],
    "truncated": false,
    "redacted": false
  },
  "actions": [],
  "context": { "screen": null },
  "resolution": { "state": "open", "by": null, "at": null, "previousId": null }
}
```

Um evento global tem `"kind": "global"` e `projectId` nulo.

**A vida de um evento**

- **`open`** (aberto): o problema continua, e as repetições aumentam `count`.
- **`resolved`** (resolvido): a mesma ação deu certo, ou o dono iniciou, pulou ou removeu o item.
- **`superseded`** (substituído): os fatos mudaram ou o dono tentou de novo. O evento novo aponta para o anterior em `previousId`.
- **`noted`** (anotado): uma falha única, sem nada a corrigir depois, como um argumento recusado.

**Políticas por evento**

O emissor desconhece a política. Registrar todos os eventos. Agrupar os tipos não mapeados por módulo, ação e resultado, com contagem, último horário e exemplo sanitizado. Testar um evento desconhecido, reiniciar, confirmar o registro e ligar um consumidor sem modificar o emissor. Descartar interrompe o encaminhamento e preserva a auditoria. “Existente” indica o comportamento já em vigor.

| Evento | Módulo | Aviso | Oráculo |
| --- | --- | --- | --- |
| `roadmap.refine.failed` | `service` | Existente | Recomenda |
| `roadmap.start.failed` | `service-backlog` | Existente | Recomenda |
| `roadmap.refine.question` | `service` | Existente | Nenhum (D2) |
| `roadmap.memory.waiting` | `service-backlog` | Existente (D4) | Nenhum |
| `project.clone.failed` | `project` | Não mapeado | Recomenda |
| `project.install.failed` | `service-projects` | Não mapeado | Recomenda |
| `run.review.returned` | `run-kernel` | Nenhum | Shadow |
| `ci.check.failed` | `run-git` | Existente | Shadow |
| `run.workflow.failed` | `run-kernel` | Existente | Existente |
| `provider.auth.failed` | `providers` | Existente | Nenhum |
| `release.deploy.failed` | `releases` | Não mapeado | Nenhum |
| `engine.process.interrupted` | `transport` | Não mapeado | Nenhum |
| Qualquer evento sem destino | Módulo de origem | Não mapeado | Nenhum |

Se a #951 já fixou um código para uma falha do Roadmap, vale esse código.

**O caminho de um evento**

1. `report()` copia só os fatos que o catálogo permite e volta na hora.
2. A central remove os segredos, junta as repetições e grava o evento em segundo plano.
3. Ela aplica a política. Só eventos elegíveis iniciam um turno. Reutilizar o parecer da #951 independentemente das categorias selecionadas. Respeitar a desativação geral, o orçamento e a #956.
4. Para um evento elegível em Shadow, ela salva a reserva única antes do turno sem ferramentas, limitado a 3 minutos.
5. Ela salva o parecer, ou o motivo de não haver um.
6. Quando o desfecho chega, ela salva o desfecho e a comparação.

Nada espera pela central. Uma falha de gravação vai para o log do app e nunca chega a quem chamou.

**Uma falha, um registro**

- **Mesmo objeto de erro**: a central lembra o que já foi informado, sem alterar o objeto.
- **Erro novo para a mesma falha**: um id de correlação acompanha a chamada no trabalho assíncrono dela.
- **Execuções**: o registro guarda o id da execução e uma referência. O detalhe fica nos arquivos da execução.
- **Análise**: se uma aprovação pendente ou o aviso de uma execução que falhou já tem o conselho do Oráculo sobre aquela falha, a central o liga e não pergunta nada.

**Sem ciclos**

- **Falha da própria central**: vai para a saída de erro e para um contador, nunca para `report()`.
- **Falha do Oráculo**: tem registro, e a política dela nunca chama o Oráculo.
- **Trabalho iniciado pela central**: leva uma marca, e um erro sob essa marca não gera aviso nem turno.

**O que conta como devolução da revisão**

A central lê os eventos `step.transition`. Uma devolução vai do passo de revisão de volta ao passo que escreve o código:

| Workflow | De | Para |
| --- | --- | --- |
| `feature`, `fix`, `chore` | `code_review` | `develop` |
| `perf` | `review` | `optimize` |
| `refactor` | `review` | `refactor` |

Transições causadas por erro, por passo pulado ou pelo supervisor não contam. No `feature`, qualquer uma das três transições de `code_review` para `develop` é uma devolução da revisão, inclusive a que traz só problemas de tela. O R2 continua registrando só a primeira devolução de cada execução.

**Premissa:** as comparações da revisão cobrem estes cinco workflows. Os erros de todos os workflows são registrados.

**O turno do parecer**

- **Sem ferramentas**: ele lê só as evidências salvas no momento do evento. Não consegue agir nem ler o que aconteceu depois.
- **Evidências de uma devolução**: os problemas apontados, o texto da issue, os arquivos alterados, a rodada da revisão e o custo até ali.
- **Evidências de uma falha de CI**: o commit, as verificações que falharam e a classe da falha que o `pr-watcher.js` já identifica.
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

**Comparação de uma falha de CI**

**Premissa:** ela usa a mesma tabela e os mesmos casos especiais, com o próximo resultado de CI da mesma execução no lugar da próxima revisão. Se a execução não seguir sozinha, o caso é inconclusivo.

Uma falha de CI sem execução vem de um gatilho, e esse código lê só falhas. Ela recebe registro e nenhum parecer, porque um sucesso posterior não seria visto.

**Comparação de um erro do Roadmap ou da importação**

Recomendar só ações disponíveis no item. Em falha de refinamento, tentar refinar de novo ou iniciar como está. Se o início foi recusado, tentar novamente ou pular. Em uma importação, tentar de novo o clone ou a instalação. Há concordância quando o dono escolhe essa ação. Pular ou remover sem resultado observável deixa o acerto inconclusivo.

| O que o dono fez | O passo funciona | O passo falha de novo |
| --- | --- | --- |
| O mesmo que o conselho | certo | errado |
| Outra coisa | inconclusivo | inconclusivo |

**Arquivos (difícil de reverter)**

Cada projeto ganha dois arquivos em `<workspace>/oracle/events/`:

- **`<projectId>.jsonl`**: erros, paradas, pareceres, desfechos e correções. As linhas só são acrescentadas, então a ordem prova o que veio primeiro.
- **`<projectId>.waits.jsonl`**: esperas normais. Só este arquivo é limpo pelo prazo.

Os eventos globais vão para `<workspace>/oracle/global-events.jsonl`, fora dessa pasta, para nenhum id de projeto ocupar esse nome.

Os registros não ficam no `index.db`, porque o app orienta o dono a apagar esse arquivo para reconstruí-lo.

**Canais e tela**

- **`oracle:events`** lê somente projetos autorizados, inclusive em consultas agrupadas. Filtrar antes de retornar registros, contagens ou evidências. Os eventos globais são uma consulta separada.
- **`oracle:correctComparison`** verifica a autorização do dono no projeto do evento antes de salvar uma correção.
- **`oracle:changed`**, que já existe, avisa a tela para atualizar.
- **A aba de atualizações** do painel do Oráculo ganha três filtros: Paradas, Esperas e Comparações. O contador de não lidas não os inclui.

Não há tela nova. Sem capturas de tela: o projeto não tem comando de captura nem prévia local. Elas precisam ser anexadas à mão.

**Como a cobertura é verificada**

- **Módulos**: a verificação lê `modules.json`. Um módulo novo reprova até ter entradas no catálogo, ou um motivo escrito de por que não falha sozinho.
- **Canais**: um teste lê o manifesto do serviço e faz cada canal falhar, então um canal novo entra sem editar o teste.
- **Caminhos de falha**: a verificação lê cada `catch`, cada falha de promessa e cada subprocesso, thread ou temporizador novo.
- **Limite**: uma verificação não vê código que transforma uma falha em valor normal em silêncio. A revisão cobre esse caso.

**Como testar sem modelo**

- **Oráculo**: um falso devolve respostas fixas, respostas atrasadas, nenhuma resposta ou um erro. O teste falha se um provedor real for chamado.
- **Importação**: o clone aponta para uma pasta local que não existe, e a instalação para uma porta local fechada.
- **#951**: um teste vai da falha ao item, ao painel, à nova tentativa e à resolução, com o Oráculo desligado.
- **Processo interrompido**: um teste mata um engine filho e o inicia de novo.

## Pontos de atenção

**Integração com a [#951](https://github.com/eduardogalbiati/craftorio/issues/951).** Testar a mesma ocorrência no item e no painel com uma análise e sem aviso duplicado. Verificar que as ações do dono foram preservadas.

**A primeira versão mexe em muitos arquivos.** Todos os módulos mudam, e uma edição errada pode alterar um resultado. Mitigação: o R17 tem um teste para cada tipo de captura, e os testes existentes devem passar sem mudanças.

**A captura pode deixar o engine mais lento.** Mitigação: quem chama só copia alguns fatos, com evidência limitada a 16 KB. Meta proposta: `report()` abaixo de 1 ms em 95% de 10.000 chamadas. O `engine:load` já mede cada canal.

**Uma rajada de erros pode encher a memória ou o disco.** Mitigação: as repetições dividem um registro, e a contagem é gravada no máximo uma vez por minuto. Se a fila na memória encher, a central registra quantos eventos perdeu.

**Os arquivos crescem sem exclusão automática.** Isso segue a D3. Mitigação: repetições agrupadas, evidência limitada e referências no lugar de cópias dos logs das execuções.

**Erros fatais no Electron não foram verificados.** No Node, o monitor também vê promessas rejeitadas que encerram o processo. O Electron pode tratá-las de outro jeito. Mitigação: testar os dois hospedeiros e nunca acrescentar um ouvinte que impeça a saída normal.

**"Estava certo" é uma estimativa.** Se o Oráculo diz `stop` e a próxima revisão não passa, ninguém sabe se parar teria ajudado. Mitigação: a tela mostra a regra usada, e o dono pode corrigir o resultado.

**Segredos podem escapar do filtro atual.** `redactBaseline` cobre formatos conhecidos de token, mas não uma senha dentro de uma URL ou escrita como `password: valor`. Mitigação: a central usa `scrub`, de `findings.js`, e acrescenta esses dois padrões, com um teste para cada.

**Os segredos precisam sair antes de qualquer gravação.** Isso inclui o arquivo usado antes de o workspace abrir. Mitigação: só fatos permitidos entram, caminhos da pasta pessoal viram `~`, e os links perdem usuário, senha e consulta. Se a limpeza falhar, o evento é salvo sem evidência.

**O parecer poderia vazar antes da hora.** Agentes podem ler os eventos de uma execução, e o histórico do chat vai para a tela. Mitigação: o parecer fica só no arquivo da central. Um teste confere a resposta do canal antes do desfecho.

**O texto das evidências pode tentar dar ordens.** Os problemas apontados, as issues e a saída dos comandos são escritos por terceiros. Mitigação: o prompt os trata como dados, e o turno não tem ferramentas.

**Dois processos do app podem usar o mesmo workspace.** Mitigação: o processo em que o evento acontece grava o registro. Só o processo dono do Oráculo pede pareceres e limpa as esperas.

**O app pode fechar antes de um desfecho.** Mitigação: ao iniciar, a central lê os eventos das execuções com registro aberto e o completa.

**O custo cresce com mais origens.** Mitigação: eventos desconhecidos nunca chamam um modelo, e há uma análise por evento dentro do orçamento diário, que é de US$ 20 por padrão.

**Um futuro vigia externo.** Um serviço separado no servidor poderá receber eventos e vigiar o engine de fora. Ele não faz parte deste trabalho. O campo `schema` e os arquivos que só recebem linhas deixam espaço para ele.

**Testes existentes que o revisor deve conferir**

- **Contrato dos canais**: `channels-without-fixture.js` só pode diminuir, então os dois canais novos precisam de uma fixture.
- **Avisos ao Oráculo**: os testes de `createWake` devem passar sem mudanças.
- **Camadas**: os arquivos novos precisam do lugar deles em `scripts/layers.js`, que gera o `modules.json`.
- **Aba de atualizações**: hoje ela lista só mensagens `system`. Os três filtros são a única exceção.

## Perguntas em aberto

As decisões D1 a D7 estão registradas abaixo. Prevalece a resposta escolhida.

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

**D5. Uma falha que o código espera, como procurar um arquivo opcional, é registrada como erro?**

**Recomendado:** Não. O código diz por que ela é esperada, e a verificação recusa um caso sem motivo. Elas acontecem no trabalho normal, e registrá-las esconderia os erros reais.

- Alternativas: registrar todas, sem aviso e sem modelo; guardar só uma contagem por módulo
**Escolhido:** Não. O código diz por que ela é esperada, e a verificação recusa um caso sem motivo. Elas acontecem no trabalho normal, e registrá-las esconderia os erros reais

**D6. Onde um erro é salvo quando nenhum workspace está aberto?**

**Recomendado:** Em `~/.craftorio/events/`, já limpo, e mostrado como global. O servidor já guarda o arquivo da conta em `~/.craftorio/`. Os eventos não são movidos para um workspace, porque ninguém sabe a qual pertencem.

- Alternativas: mover para o próximo workspace que abrir; escrever só na saída de erro
**Escolhido:** Salvar eventos globais já sanitizados em ~/.craftorio/events/<instanceId>/ com acesso restrito ao dono. O identificador da instância é estável e independente do PID. Nunca misturar os motores pessoal e empresarial nem atribuir eventos ao próximo workspace. Sem identidade segura, usar apenas a saída de erro sanitizada.

**D7. Quais erros sem aviso hoje ganham um na primeira versão?**

**Recomendado:** Falha de clone, falha de instalação, falha de deploy e engine interrompido. Cada um envia um aviso por ocorrência, pelas notificações que já existem. Eles param o trabalho do dono ou uma entrega, e podem acontecer sem ninguém olhando. Até a resposta, a central não envia nenhum.

- Alternativas: nenhum aviso novo na primeira versão; só falhas de importação
**Escolhido:** Outros — não mapeado. Todos os eventos devem chegar primeiro à central. Depois decidimos se descartamos ou conectamos a algum consumidor.
