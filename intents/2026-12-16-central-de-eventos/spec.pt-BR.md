---
item: 2026-12-16-central-de-eventos
stage: spec
status: signed off
date: 2026-12-17
source: spec.md
approver: Eduardo Galbiati
---

# Spec: Central de eventos e supervisão do Oráculo em modo Shadow

## Adendo de escopo: R29–R33

O escopo é a infraestrutura de eventos e o escopo já existente do Oracle Shadow. Ele não inclui nenhum cliente externo específico.

### Requisitos acrescentados

- **R29, assinaturas de eventos:** quem chama pode assinar, combinar filtros e cancelar. Os filtros cobrem projeto, módulo, evento, workflow, grupo e resultado. A entrega inclui progresso operacional e resultados.
- **R30, grupos do workflow:** os eventos reutilizam os nomes e passos de `workflow.groups`, lidos do snapshot do workflow executado. Não existe uma segunda lista de fases.
- **R31, ordem e retomada:** cada evento tem um ID estável e uma ordem dentro da execução. A leitura oferece páginas, cursor, snapshot com marca d'água e reconexão.
- **R32, consumidores independentes:** um consumidor lento ou parado não atrasa o motor nem os outros consumidores. As filas têm limite, e os eventos perdidos podem ser reenviados.
- **R33, autorização:** quem chama não recebe dados, evidências, histórico, contagens nem eventos ao vivo de um projeto que não pode acessar. Eventos globais ficam separados, e o Shadow continua lacrado.

### Regras dos grupos (R30)

Os nomes canônicos cobrem `feature`, `fix` (incluindo `hotfix_review`), `chore`, `test`, `perf`, `refactor` e as variantes aplicáveis. Grupos equivalentes usam o mesmo nome; um workflow sem equivalente não ganha um grupo artificial.

- **Dois eventos distintos:** `step.started` diz que um passo começou. A entrada em grupo diz que a execução mudou de grupo ou iniciou uma nova rodada.
- **Conteúdo do evento:** a entrada em grupo leva o grupo, o grupo anterior, a rodada, a referência da execução e a referência da issue, quando houver issue.
- **Retorno:** voltar a um grupo do qual a execução já tinha saído inicia uma nova rodada desse grupo.
- **Sem mapeamento:** um passo fora de `workflow.groups` tem grupo `null`. A primeira entrada em grupo tem grupo anterior `null`.
- **Recuperação:** retomar uma execução não repete uma entrada em grupo já gravada.
- **Compatibilidade:** os eventos existentes mantêm nomes, campos e significado. Execuções passadas mantêm os nomes de grupo dos seus snapshots.

Premissa: ir para um passo sem mapeamento registra uma transição para `null`, para que o leitor não continue mostrando o grupo antigo.

### Regras de entrega (R29, R31, R32)

- **Filtros:** filtros diferentes se combinam com E; valores dentro do mesmo filtro se combinam com OU. Esta é uma premissa.
- **Cancelamento:** cancelar uma assinatura encerra a entrega e limpa a fila. Isso não cancela a execução.
- **Do snapshot ao vivo:** a entrega ao vivo começa logo depois da marca d'água do snapshot, sem lacuna.
- **Reconexão:** quem chama retoma do último cursor. O reenvio mantém o ID do evento, o que permite descartar repetições.
- **Cursor expirado:** o servidor devolve uma resposta explícita de ressincronização. Quem chama pede um novo snapshot; o servidor nunca pula a lacuna em silêncio.
- **Erros repetidos:** a agregação atualiza a contagem do erro. Ela nunca junta nem esconde transições operacionais, e a R14 não muda.

### Regras de acesso (R33)

- **Mesmo limite em tudo:** listas, detalhes, evidências, histórico, contagens, reenvio e entrega ao vivo usam a mesma regra de autorização.
- **Sem pistas:** projetos negados não aparecem em totais, erros nem no conteúdo do cursor.
- **Reconexão:** o acesso é verificado de novo; um cursor não concede permissão.
- **Revogação:** a entrega para, e os eventos na fila que a pessoa ou o sistema não pode mais ler são descartados.
- **Eventos globais:** exigem permissão própria e nunca entram em uma assinatura de projeto.
- **Oracle Shadow:** o conteúdo lacrado e suas contagens ficam fora das consultas e da entrega, pelas regras existentes do Shadow.
- **WebSocket:** os dados da Central de Eventos nunca usam um envio sem filtro para todas as conexões.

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

O dono também aprovou estes ajustes nesta spec:

- **Central genérica**: qualquer módulo de qualquer camada pode usá-la, e ela não depende do Oráculo.
- **Contrato de falha**: nenhum caminho de falha é descartado em silêncio.
- **Auditoria**: todo o código existente é conferido, módulo por módulo, e a verificação fica no `npm run check` e no CI.
- **Prova**: falhas injetadas mostram a cobertura, sem rede e sem modelo.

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

Todo caminho de falha de um módulo faz uma de três coisas, e nada é descartado em silêncio:

- **Registra**: salva a falha na central.
- **Repassa**: a falha chega a uma fronteira que um teste prova estar instrumentada.
- **É esperado**: o código cita a condição exata e um motivo que pode ser conferido.

Isso também vale para chamadas MCP, notificações, provedores, erros assíncronos tardios e falhas devolvidas como valor.

**R16. A central começa primeiro.** Cada hospedeiro do engine a inicia antes de carregar o serviço. Uma falha antes de o workspace abrir tem registro, sem projeto e sem execução.

**R17. A captura nunca muda o resultado.** Com a central funcionando, lenta ou quebrada, um canal devolve o mesmo valor ou o mesmo objeto de erro, e um processo termina com o mesmo código. Fora de uma saída fatal, informar um erro não usa o disco em quem chamou.

**R18. Uma falha é uma só ocorrência entre as camadas.** Um erro que passa por subprocesso, domínio e canal deixa um registro. Uma execução que falhou é ligada aos próprios arquivos, sem um segundo diagnóstico.

**R19. Os nomes dos eventos são estáveis e pertencem a um módulo.** Os nomes seguem `módulo.ação.resultado`. Cada entrada do catálogo diz seu módulo do engine, e `release.deploy.failed` aponta para `releases`. Um nome sem módulo válido reprova na verificação.

**R20. A captura precede o encaminhamento.** Todo evento emitido por qualquer módulo do engine gera registro na central, mesmo sem política ou consumidor. Cada repetição incrementa a contagem. Eventos sem destino ficam visíveis como `unmapped` (não mapeado), com evidências seguras. Sem descarte automático, aviso externo ou chamada paga por padrão. Uma política explícita pode depois dispensar o encaminhamento ou conectar um ou mais consumidores. Preservar o histórico conforme a retenção. Manter as políticas já definidas.

**R21. Eventos globais ficam à parte.** Um evento sem projeto vai para um arquivo global. Ele não leva nome, caminho nem conteúdo de projeto, e nunca aparece na consulta de um projeto.

**R22. Um processo que morreu é percebido depois.** Se o engine termina sem uma parada normal, o próximo início registra um `engine.process.interrupted`, com o último sinal de vida e a causa como desconhecida.

**R23. Uma falha de CI recebe um parecer oculto.** A primeira falha de CI de uma execução segue os requisitos R5 a R8 e R10. Ela não muda nada na execução e não conta para as 20.

**R24. Código novo não consegue pular a central.** O `npm run check` reprova um módulo sem entrada no catálogo, ou um caminho de falha que não informa, não repassa o erro nem diz por que ele é esperado. Todos os testes da central rodam com zero chamadas de modelo.

A verificação lê a árvore sintática do código (AST) e segue o contrato do R15:

- **Não basta para passar**: um `catch` vazio, uma promessa engolida, só uma linha de log ou um `false` devolvido em silêncio.
- **Repassar o erro**: só conta quando ele chega a uma fronteira provada.
- **Um caso que ela não consegue decidir**: reprova, igual a uma lacuna.
- **Sem exceções genéricas**: nenhuma lista, pasta ou módulo pode ser dispensado.
- **Onde ela roda**: no `npm run check` e no CI.

**Uma central genérica e provada**

**R25. Qualquer módulo de qualquer camada pode registrar um evento.** A mesma chamada aceita sucesso, progresso, decisão, espera ou falha. Com os arquivos do Oráculo removidos em um teste, a central ainda inicia, registra e responde. Nenhum módulo precisa cadastrar seus sucessos nesta entrega.

**R26. Todo o código existente é auditado.** A auditoria cobre cada arquivo de cada módulo de `modules.json` e cada fronteira. A primeira versão só está pronta com zero lacunas e zero casos indecisos. Um arquivo que a verificação não consegue ler reprova.

**R27. A cobertura é um relatório com contagens reais.** Para cada módulo e fronteira, ele conta os caminhos registrados, repassados, esperados com motivo, indecisos e ausentes. Cada caminho tem arquivo e linha, e as partes somam o total. Não há tela nova.

**R28. Falhas injetadas provam cada fronteira.** Cada fronteira de cada módulo passa nos casos listados no Design, sem rede e sem modelo. Uma fronteira sem o teste dela reprova na verificação.

## Design

Ampliar a central única definida na #951 para uma central genérica. Reutilizar os registros e pareceres do Roadmap sem outra cópia do erro ou nova análise paga. `createWake` e seus `WAKE_KINDS` não mudam. Os nomes de arquivo marcados como *novo* são propostas.

**Três partes separadas**

1. **Captura e armazenamento** conhecem módulos, eventos e arquivos. Não sabem nada de avisos nem do Oráculo.
2. **Políticas** dizem quais consumidores recebem cada evento.
3. **Consumidores** agem sobre ele: hoje, as notificações e o Oráculo.

Cada parte depende só da que está acima dela nesta lista. O Oráculo depende da central, nunca o contrário.

**Módulos**

- **Registrador** (*novo* `packages/shared/event-record.js`): as pequenas funções que todo módulo chama. Ele não grava em disco e guarda os eventos até a central ficar pronta.
- **Central** (*novo* `packages/engine/domains/events/event-hub.js`): cuida de identidade, registros, agrupamento e resolução. Ocupa o lugar do `error-hub.js` proposto na #951.
- **Catálogo** (*novo* `packages/engine/domains/events/event-catalog.js`): nomes, módulos e fatos permitidos.
- **Roteador** (*novo* `packages/engine/domains/events/event-router.js`): entrega um evento aos consumidores registrados por nome.
- **Políticas** (*novo* `packages/engine/service/event-policies.js`): a tabela de consumidores por evento.
- **Ligação da central** (*novo* `packages/engine/service/areas/events.js`): conecta a central ao workspace e a `run:event`.
- **Consumidor do Oráculo** (*novo* `packages/engine/domains/oracle/oracle-shadow.js`): pede o parecer, lê com `parseAdvice` e `normalizeAdvice`, e compara.

O registrador fica em `packages/shared/` por causa da regra de camadas. É o único lugar que todo módulo pode exigir, inclusive o próprio `shared`.

**As chamadas que um módulo usa**

- **`recordEvent(event)`**: qualquer tipo de evento.
- **`recordFailure(error, event)`**: uma falha. Devolve o mesmo objeto de erro, para o código poder lançá-lo de novo.
- **`expectedFailure(error, { code, reason })`**: uma condição esperada. Aceita só o código que cita e registra qualquer outro erro como falha.

**Tipos de evento**

| Tipo | Exemplo | Nesta entrega |
| --- | --- | --- |
| `failure` (falha) | `release.deploy.failed` | Todo caminho de falha, obrigatório |
| `success` (sucesso) | `release.deploy.completed` | Opcional; útil quando encerra uma falha |
| `progress` (progresso) | `project.clone.progressed` | Opcional; só o último estado é guardado |
| `decision` (decisão) | `run.review.returned` | Os casos que esta spec cita |
| `wait` (espera) | `roadmap.memory.waiting` | As esperas do R4 |

A verificação exige só as falhas. Um sucesso não cadastrado nunca reprova.

**Como a central começa**

1. `packages/engine/bin/craftorio-engine.js` e `apps/desktop/host/main.js` carregam o registrador antes do serviço.
2. Os eventos esperam na memória, sem supor um projeto.
3. Quando o workspace abre, a central limpa os eventos em espera e os grava.
4. Se o processo precisar sair antes, ele grava os eventos já limpos em `~/.craftorio/events/<instanceId>/`, como a D6 escolheu.

**Premissa:** o engine não tem identificador de instância hoje. O app de desktop cria um na própria pasta de dados, e um servidor o recebe na configuração. Sem ele, só a saída de erro já limpa é usada.

**Fronteiras onde os erros são capturados**

| Fronteira | Ponto de captura |
| --- | --- |
| Canais da API, síncronos ou não | `guarded()` em `service/index.js`, por onde passa todo canal de `api` |
| Canais sem resposta | O mapa `notifications` do mesmo arquivo, que hoje não tem proteção |
| Servidor HTTP e canal de controle | `server/index.js` e `control/index.js` |
| MCP | `callTool` e a ponte em `supervisor-bridge.js`; o processo separado usa a caixa de saída abaixo |
| Notificações do desktop | O código que as envia |
| Falhas devolvidas como valor, como `{ ok: false }` | O código que monta o resultado |
| Workflows | Os eventos da execução, por referência |
| Provedores | O fim de cada turno, inclusive a autenticação |
| Subprocessos | Cada lugar que inicia um; hoje 36 arquivos do engine carregam `child_process` |
| Threads de trabalho | `worker-client.js`, que repassa ao engine os eventos da thread |
| Tarefas internas | Cada temporizador e cada promessa em segundo plano |
| Inicialização | Os dois hospedeiros acima |
| Erros fatais | `uncaughtExceptionMonitor` do Node, que observa sem impedir a saída |

Um módulo pode saber mais que o canal acima dele. Vale o registro mais interno, e as camadas de fora só acrescentam contexto.

**Processos separados**

Um processo separado não pode usar a memória do engine. O `supervisor-mcp.js` também só carrega módulos do próprio Node. Quando não alcança o engine, ele grava uma linha com um código fixo em um arquivo de caixa de saída daquela instância, sem texto livre. A central lê e não remove nada até o registro estar salvo.

Os programas em `native/`, escritos em Rust, seguem a mesma regra. Eles não estão em `modules.json`, então são cobertos na fronteira, e não pela leitura da sintaxe.

**Premissa:** "todos os módulos" são os módulos do engine em `modules.json`, mais a inicialização dos dois hospedeiros. Um erro que fica dentro de uma tela e nunca chega ao engine está fora do escopo.

**O que não pode ser capturado**

Nenhum código dentro de um processo consegue informar quando esse processo não pode executar. Estes casos só são percebidos no próximo início, ou nunca:

- **Fim repentino**: encerramento forçado, queda de energia ou o sistema matando o processo por falta de memória.
- **Quebra nativa**: falha dentro do Node, do Electron ou de uma biblioteca nativa.
- **Antes da primeira linha**: falta o Node, ou o próprio arquivo do registrador não carrega.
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
  "kind": "failure",
  "name": "release.deploy.failed",
  "module": "releases",
  "scope": { "kind": "project", "projectId": "shop", "itemId": null, "runId": null },
  "correlation": { "id": "cor_01", "subject": "release:v1.4.0", "parentEventId": null, "channel": null },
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
  "routing": { "state": "unmapped", "consumers": [] },
  "resolution": { "state": "open", "by": null, "at": null, "previousId": null }
}
```

Se uma execução de CI posterior da mesma tag passa, o sucesso encerra aquela falha. Estes são os campos que mudam:

```json
{
  "id": "evt_02",
  "kind": "success",
  "name": "release.deploy.completed",
  "module": "releases",
  "correlation": { "id": "cor_02", "subject": "release:v1.4.0", "parentEventId": "evt_01", "channel": null },
  "cause": null,
  "evidence": { "facts": { "tag": "v1.4.0", "status": "completed", "conclusion": "success" } },
  "resolution": { "state": "noted" }
}
```

Um evento global tem `"kind": "global"` em `scope` e `projectId` nulo.

**A vida de um evento**

- **`open`** (aberto): o problema ou a espera continua, e as repetições aumentam `count`.
- **`resolved`** (resolvido): a mesma ação deu certo, ou o dono iniciou, pulou ou removeu o item.
- **`superseded`** (substituído): os fatos mudaram ou o dono tentou de novo. O evento novo aponta para o anterior em `previousId`.
- **`ended`** (terminado): uma espera que acabou.
- **`noted`** (anotado): nada a acompanhar depois, como um sucesso, uma decisão ou um argumento recusado.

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
| `release.deploy.completed` | `releases` | Não mapeado | Nenhum |
| `engine.process.interrupted` | `transport` | Não mapeado | Nenhum |
| Qualquer evento sem destino | Módulo de origem | Não mapeado | Nenhum |

Se a #951 já fixou um código para uma falha do Roadmap, vale esse código.

**O caminho de um evento**

1. `recordEvent()` copia os fatos permitidos e volta na hora. Um evento fora do catálogo guarda só nome, módulo, tipo, código do erro e um exemplo limpo.
2. A central remove os segredos, junta as repetições e grava o evento em segundo plano.
3. O roteador aplica a política e entrega o evento salvo a cada consumidor. Sem nenhum, ele fica `unmapped`.

O consumidor do Oráculo faz então a parte dele:

1. Inicia um turno só para eventos elegíveis. Reutiliza o parecer da #951 independentemente das categorias selecionadas, e respeita a desativação geral, o orçamento e a #956.
2. Para um evento elegível em Shadow, salva a reserva única antes do turno sem ferramentas, limitado a 3 minutos.
3. Salva o parecer, ou o motivo de não haver um, como uma nota no evento.
4. Quando o desfecho chega, salva o desfecho e a comparação.

Nada espera pela central nem por um consumidor. Uma falha de gravação vai para a saída de erro já limpa e nunca chega a quem chamou. O evento continua na memória, e a central tenta de novo.

**Uma falha, um registro**

- **Mesmo objeto de erro**: a central lembra o que já foi registrado, sem alterar o objeto.
- **Erro novo para a mesma falha**: um id de correlação acompanha a chamada no trabalho assíncrono dela.
- **Execuções**: o registro guarda o id da execução e uma referência. O detalhe fica nos arquivos da execução.
- **Análise**: se uma aprovação pendente ou o aviso de uma execução que falhou já tem o conselho do Oráculo sobre aquela falha, o consumidor do Oráculo o liga e não pergunta nada.

**Sem ciclos**

- **Falha da própria central**: vai para a saída de erro e para um contador, nunca de volta ao registrador.
- **Falha do Oráculo**: tem registro, e a política dela nunca chama o Oráculo.
- **Trabalho iniciado pela central ou por um consumidor**: leva uma marca, e um erro sob essa marca não gera aviso nem turno.

**O que conta como devolução da revisão**

A ligação da central lê os eventos `step.transition` e registra uma decisão neutra. Uma devolução vai do passo de revisão de volta ao passo que escreve o código:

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

Cada projeto ganha a própria pasta, `<workspace>/events/projects/<projectId>/`:

- **`events.jsonl`**: todos os eventos menos as esperas, com as notas dos consumidores: pareceres, desfechos e correções. As linhas só são acrescentadas, então a ordem prova o que veio primeiro.
- **`waits.jsonl`**: esperas normais. Só este arquivo é limpo pelo prazo.

Os eventos globais usam os mesmos dois nomes em `<workspace>/events/global/`, para nenhum id de projeto ocupar o lugar deles.

A pasta não fica em `oracle/`, porque os registros são de todos os módulos. Eles não ficam no `index.db`, porque o app orienta o dono a apagar esse arquivo para reconstruí-lo.

**Canais e tela**

- **`events:list`** é o canal neutro da central. Lê somente projetos autorizados, inclusive em consultas agrupadas. Filtrar antes de retornar registros, contagens ou evidências. Os eventos globais são uma consulta separada.
- **`oracle:events`** é a visão do painel do Oráculo sobre os mesmos registros, com a mesma regra. Ele acrescenta pareceres e comparações.
- **`oracle:correctComparison`** verifica a autorização do dono no projeto do evento antes de salvar uma correção.
- **`oracle:changed`**, que já existe, avisa a tela para atualizar.
- **A aba de atualizações** do painel do Oráculo ganha três filtros: Paradas, Esperas e Comparações. Falhas não mapeadas aparecem em Paradas. O contador de não lidas não os inclui.

Um parecer é salvo como nota lacrada. Até o desfecho, os dois canais dizem apenas que ele existe.

Não há tela nova. Sem capturas de tela: o projeto não tem comando de captura nem prévia local. Elas precisam ser anexadas à mão.

**O contrato de cada módulo**

Cada módulo de `modules.json` tem um arquivo, *novo* `packages/engine/event-contracts/<módulo>.json`. Um módulo sem arquivo reprova na verificação. Ele diz:

- **Fronteiras**: por onde as falhas dele entram ou saem, e o teste que prova cada uma.
- **Eventos de falha**: os nomes do catálogo que ele usa.
- **Falhas como valor**: quais resultados significam falha, como `status: 'failed'`.
- **Condições esperadas**: cada código, o motivo e o teste que a produz.
- **Sem falha própria**: só é aceito se a verificação não achar nenhum caminho de falha no módulo.

O contrato não pode dispensar um arquivo, uma pasta nem o módulo inteiro.

**A primeira auditoria**

1. Listar cada arquivo de cada módulo pela regra de `modules.json`, mais a inicialização dos dois hospedeiros.
2. Listar cada fronteira e cada caminho de falha.
3. Classificar cada caminho como registrado, repassado, esperado, indeciso ou ausente.
4. Corrigir cada lacuna e resolver cada caso indeciso.
5. Provar cada fronteira com uma falha injetada.

O tamanho do trabalho hoje é de 43 módulos. Uma busca de texto no engine, sem os testes, encontra 1.411 blocos `catch` em 349 arquivos e 279 chamadas `.catch(` em 110 arquivos. Esses números não são cobertura: a auditoria não foi executada.

**Como o código é verificado**

Um *novo* `scripts/event-coverage.js` vira uma regra de `scripts/check.js`. Ele usa o `acorn`, que o projeto já tem, e segue cada caminho até o fim. Um ramo que registra não cobre os outros.

| Código | Resultado |
| --- | --- |
| `recordFailure()` em todos os ramos | Passa |
| Lança de novo, e todo chamador leva a uma fronteira provada | Passa |
| `expectedFailure()` com código, motivo e teste | Passa |
| `catch` vazio, ou só com um comentário | Reprova |
| `.catch(() => {})`, ou uma promessa que ninguém espera | Reprova |
| Só `console.error` ou outro log | Reprova |
| Devolve `false`, `null` ou `{ ok: false }` sem registro | Reprova |
| Lança de novo, sem fronteira provada acima | Reprova |
| Registra no `if` e não no `else` | Reprova |
| `return` dentro de `finally`, que esconde o erro | Reprova |
| Evento `error`, erro de callback ou código de saída ignorado | Reprova |
| Módulo novo, ou fronteira nova sem contrato ou teste | Reprova |

Cada linha tem ao menos um exemplo que deve passar ou reprovar nos testes da própria verificação.

**O que a verificação não vê**

- **Chamadas escolhidas durante a execução**: uma função tirada de uma variável, ou um arquivo carregado por nome calculado.
- **Sentido**: um valor que parece normal e na verdade é falha, quando nenhum contrato diz isso.
- **Outros códigos**: bibliotecas, comandos dentro dos arquivos de workflow e os programas em Rust.

Quando a verificação encontra um caso que não consegue decidir, ela aponta arquivo e linha, e reprova. O autor torna o código explícito, ou declara a fronteira com um teste que a prova. Um comentário não resolve, e o caso nunca conta como coberto. Um caso que ela não consegue encontrar depende das falhas injetadas e da revisão.

**O relatório de cobertura**

`node scripts/event-coverage.js --report` grava um JSON e uma tabela, com uma linha por módulo e fronteira:

- **Contagens**: registrados, repassados, esperados com motivo, indecisos, ausentes e total.
- **Detalhe**: cada caminho com arquivo, linha, classe e o teste ou a fronteira que o prova.
- **Integridade**: arquivos listados e arquivos lidos. Os dois números devem ser iguais.

Os números são sempre calculados do código daquele commit, nunca digitados à mão. O CI anexa o relatório a cada execução, então é fácil comparar uma mudança.

**Falhas injetadas**

Um auxiliar de teste comum roda estes casos em cada fronteira de cada módulo:

| Caso | O que deve ser verdade |
| --- | --- |
| Erro conhecido | Um registro, com nome, módulo e escopo certos |
| Erro desconhecido | Um registro `unclassified`, sem aviso e sem modelo |
| Central indisponível | Mesmo resultado para quem chamou, e uma linha limpa na saída de erro |
| Falha de gravação | Mesmo resultado; o registro aparece uma vez quando a gravação volta |
| Segredo no erro | Não está no arquivo, na saída de erro nem no canal |
| Original preservado | O mesmo valor, objeto de erro ou código de saída |
| Passa por várias camadas | Um registro, com as camadas como contexto |

Os testes rodam com `CRAFTORIO_SIMULATION_ONLY` e recusam qualquer conexão para fora do próprio computador. Uma conexão ou chamada de provedor inesperada reprova o teste.

Estes testes cobrem fluxos específicos:

- **Canais**: um teste lê o manifesto do serviço e faz cada canal falhar, então um canal novo entra sem editar o teste.
- **Oráculo**: um falso devolve respostas fixas, respostas atrasadas, nenhuma resposta ou um erro.
- **Importação**: o clone aponta para uma pasta local que não existe, e a instalação para uma porta local fechada.
- **#951**: um teste vai da falha ao item, ao painel, à nova tentativa e à resolução, com o Oráculo desligado.
- **Processo interrompido**: um teste mata um engine filho e o inicia de novo. Ele prova só o R22, não a captura da causa.

**O que bloqueia uma mudança**

- Uma lacuna ou um caminho indeciso, em qualquer módulo.
- Um arquivo de um módulo que a verificação não leu.
- Uma fronteira sem contrato, ou cujas falhas injetadas não rodaram e passaram.
- Uma dependência da central ou do registrador com o Oráculo.
- Uma chamada real de modelo ou uma conexão para fora do computador nesses testes.

## Pontos de atenção

**Integração com a [#951](https://github.com/eduardogalbiati/craftorio/issues/951).** Testar a mesma ocorrência no item e no painel com uma análise e sem aviso duplicado. Verificar que as ações do dono foram preservadas. Os nomes genéricos dos arquivos da central substituem os que a #951 propôs.

**A primeira versão mexe em muitos arquivos.** Todos os módulos mudam, e uma edição errada pode alterar um resultado. Mitigação: o R17 é testado em cada fronteira, e os testes existentes devem passar sem mudanças. A única exceção é o registro do contrato descrito em **Contrato dos canais**, atualizado somente nos passos que adicionam um canal de propósito. Os passos de auditoria (14 a 20) não editam nenhum teste existente.

**O CI não roda `npm run check` hoje.** O job `audit` do `ci.yml` roda só algumas verificações, e os merges locais da fábrica não passam pelo CI. Mitigação: acrescentar o comando a esse job. O plano confirma que a verificação de regras de cada workflow de código também o roda.

**Condições esperadas podem esconder erros reais.** Alguém pode usar uma para calar a verificação. Mitigação: cada uma cita um código exato e tem um teste, qualquer outro erro é registrado, e o relatório as conta por módulo.

**Uma verificação verde não é prova completa.** Ela lê o código, e algumas falhas só existem durante a execução. Mitigação: as falhas injetadas a completam, e o relatório nunca soma casos indecisos aos cobertos.

**A captura pode deixar o engine mais lento.** Mitigação: quem chama só copia alguns fatos, com evidência limitada a 16 KB. Meta proposta: `recordEvent()` abaixo de 1 ms em 95% de 10.000 chamadas. O `engine:load` já mede cada canal.

**Uma rajada de eventos pode encher a memória ou o disco.** Mitigação: as repetições dividem um registro, e a contagem é gravada no máximo uma vez por minuto. Se a fila na memória encher, a central descarta primeiro as evidências e mantém a contagem de cada tipo, então nada some em silêncio.

**Os arquivos crescem sem exclusão automática.** Isso segue a D3. Mitigação: repetições agrupadas, evidência limitada, só o último progresso e referências no lugar de cópias dos logs das execuções.

**Erros fatais no Electron não foram verificados.** No Node, o monitor também vê promessas rejeitadas que encerram o processo. O Electron pode tratá-las de outro jeito. Mitigação: testar os dois hospedeiros e nunca acrescentar um ouvinte que impeça a saída normal.

**"Estava certo" é uma estimativa.** Se o Oráculo diz `stop` e a próxima revisão não passa, ninguém sabe se parar teria ajudado. Mitigação: a tela mostra a regra usada, e o dono pode corrigir o resultado.

**Segredos podem escapar do filtro atual.** `redactBaseline` cobre formatos conhecidos de token, mas não uma senha dentro de uma URL ou escrita como `password: valor`. Mitigação: a central usa `scrub`, de `findings.js`, e acrescenta esses dois padrões, com um teste para cada.

**Os segredos precisam sair antes de qualquer gravação.** Isso inclui a pasta usada antes de o workspace abrir, a caixa de saída e a saída de erro. Mitigação: só fatos permitidos entram, caminhos da pasta pessoal viram `~`, e os links perdem usuário, senha e consulta. Se a limpeza falhar, o evento é salvo sem evidência.

**Dois engines podem dividir a mesma pasta pessoal.** Mitigação: o identificador da instância nunca vem do número do processo, e cada pasta só pode ser lida pelo dono. Se outro engine vivo usa o mesmo identificador, só a saída de erro já limpa é usada.

**O parecer poderia vazar antes da hora.** Agentes podem ler os eventos de uma execução, e o histórico do chat vai para a tela. Mitigação: o parecer fica só no arquivo da central, como nota lacrada. Um teste confere a resposta dos dois canais antes do desfecho.

**O texto das evidências pode tentar dar ordens.** Os problemas apontados, as issues e a saída dos comandos são escritos por terceiros. Mitigação: o prompt os trata como dados, e o turno não tem ferramentas.

**Dois processos do app podem usar o mesmo workspace.** Mitigação: o processo em que o evento acontece grava o registro. Só o processo que tem a trava do workspace limpa as esperas, e só o dono do Oráculo pede pareceres.

**O app pode fechar antes de um desfecho.** Mitigação: ao iniciar, o consumidor do Oráculo lê os eventos das execuções com registro aberto e o completa.

**O custo cresce com mais origens.** Mitigação: eventos desconhecidos nunca chamam um modelo, e há uma análise por evento dentro do orçamento diário, que é de US$ 20 por padrão.

**Um futuro vigia externo.** Um serviço separado no servidor poderá receber eventos e vigiar o engine de fora. Ele não faz parte deste trabalho. O campo `schema`, o canal neutro e os arquivos que só recebem linhas deixam espaço para ele.

**Testes existentes que o revisor deve conferir**

- **Contrato dos canais**: `channels-without-fixture.js` só pode diminuir, então os três canais novos precisam de uma fixture. O passo que adiciona `events:list` (kernel) e o passo que adiciona `oracle:events` e `oracle:correctComparison` (ai) atualizam somente o `MAIN_CONTRACT` em `packages/engine/test/service/one-front-composition-590.test.js` e as listas de API correspondentes em `packages/engine/test/service/composition-179.json`, apenas para os canais adicionados naquele passo. `npm run contract` regenera o `MAIN_CONTRACT` e o `packages/contract/contract.json`; o valor dele nunca é escrito à mão. As listas de API são atualizadas separadamente. O diff é revisado para confirmar que contém somente as mudanças pretendidas, e nenhuma asserção é enfraquecida. A mudança de contrato acompanha um changeset para `@craftorio/contract`.
- **Avisos ao Oráculo**: os testes de `createWake` devem passar sem mudanças.
- **Camadas**: o `modules.json` é gerado de `scripts/layers.js`, e o novo módulo `events` precisa aparecer nele.
- **Contratos dos módulos**: uma nova entrada de módulo precisa do `contract.test.js` dela, como `scripts/module-contracts.js` exige.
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
