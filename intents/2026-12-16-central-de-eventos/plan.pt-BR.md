---
item: 2026-12-16-central-de-eventos
stage: plan
status: accepted
date: 2026-12-17
source: plan.md
approver: Eduardo Galbiati
---

# Plano: Central de eventos e supervisão do Oráculo em modo Shadow

## Adendo de escopo: R29–R33

A spec revisada inclui R29–R33. Confirme sua assinatura antes de abrir A1–A7.

Este adendo acrescenta os passos A1–A7. Os passos 1–21 mantêm os números, e as decisões D1 a D4 foram aprovadas.

O escopo é a infraestrutura de eventos e o escopo já existente do Oracle Shadow. Ele não inclui nenhum cliente externo específico.

### Requisitos acrescentados

- **R29, assinaturas de eventos:** quem chama pode assinar, combinar filtros e cancelar. Os filtros cobrem projeto, módulo, evento, workflow, grupo e resultado. A entrega inclui progresso operacional e resultados.
- **R30, grupos do workflow:** os eventos reutilizam os nomes e passos de `workflow.groups`, lidos do snapshot do workflow executado. Não existe uma segunda lista de fases.
- **R31, ordem e retomada:** cada evento tem um ID estável e uma ordem dentro da execução. A leitura oferece páginas, cursor, snapshot com marca d'água e reconexão.
- **R32, consumidores independentes:** um consumidor lento ou parado não atrasa o motor nem os outros consumidores. As filas têm limite, e os eventos perdidos podem ser reenviados.
- **R33, autorização:** quem chama não recebe dados, evidências, histórico, contagens nem eventos ao vivo de um projeto que não pode acessar. Eventos globais ficam separados, e o Shadow continua lacrado.

### Passos acrescentados

- **A1. Identidade e ordem dos eventos (R31):** gravar o ID estável, a ordem dentro da execução e a posição no fluxo antes de publicar. A recuperação reutiliza o mesmo ID.
- **A2. Entrada em grupo (R30):** registrar a entrada em um grupo como evento próprio, a partir do snapshot executado. Alinhar os nomes de grupos equivalentes entre workflows.
- **A3. Autorização de quem chama (R33):** definir um contexto neutro e autenticado de quem chama, sem depender do provedor de login. Sem contexto válido, o acesso é negado.
- **A4. Histórico e snapshot (R29, R31, R33):** aplicar a autorização antes de filtros, páginas e contagens. Devolver o snapshot com marca d'água e cursor.
- **A5. Assinaturas ao vivo (R29, R31, R33):** acrescentar assinar, cancelar e retomar ao WebSocket existente. Enviar cada evento só às assinaturas autorizadas cujos filtros ele atende.
- **A6. Isolamento dos consumidores (R32):** dar a cada consumidor uma fila com limite, fora do caminho de gravação do motor. Se a fila encher, parar a entrega ao vivo e reenviar desde o último cursor confirmado.
- **A7. Auditoria e prova de carga (R29–R33):** incluir o novo módulo de eventos na auditoria e rodar os testes offline e de carga abaixo.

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

### Arquivos previstos

Os caminhos novos são propostas. Se o plano já nomeia um módulo de eventos, use-o em vez de criar outro.

**Novos**

- `packages/engine/service/events/store.js`: identidade, ordem, páginas e snapshot.
- `packages/engine/service/events/groups.js`: entrada em grupo a partir do snapshot executado.
- `packages/engine/service/events/access.js`: contexto de quem chama e autorização.
- `packages/engine/service/events/subscriptions.js`: filtros, cancelamento, filas e reenvio.
- Testes de cada módulo, mais um teste de carga.

**Alterados**

- `packages/engine/service/index.js`: conecta o histórico, as assinaturas e o WebSocket existente.
- `packages/engine/bin/engine-server.js`: inicia e encerra a entrega junto com o servidor.
- Definições de workflow com `workflow.groups`: nomes canônicos onde os grupos são equivalentes.
- `scripts/check.js` e `.github/workflows/ci.yml`: incluem o módulo de eventos e os testes offline.

Não verificado neste adendo: o envio atual do WebSocket, onde `workflow.groups` é definido e os caminhos novos. A1, A2 e A5 começam por essa conferência.

### Ajustes nos passos existentes

- **Registros de eventos:** o passo que os constrói também recebe os campos do A1. Conforme D1, o passo 8 constrói os registros da #951.
- **Histórico e filtros:** os passos que leem eventos usam o A4, para que a tela e as assinaturas apliquem os mesmos filtros e a mesma regra de acesso.
- **Retenção:** o passo que remove eventos antigos também marca o cursor válido mais antigo, de que o A5 precisa para a ressincronização.
- **Passo 7:** o relatório da auditoria cobre os 43 módulos atuais mais o novo módulo de eventos, 44 no total.
- **Issues de auditoria dos módulos:** o módulo de eventos entra no grupo correspondente. A divisão segue a decisão D3.
- **Passo 21:** também depende do A7. A verificação já bloqueia regressões nos módulos auditados.
- **Identidade da instância:** o A1 trata o identificador da instância como um valor opaco. O passo 3 implementa a identidade conforme D4.

### Dependências

1. O passo existente dos registros de eventos vem antes do A1.
2. O A1 vem antes do A2 e do A4.
3. O A3 vem antes do A4 e do A5. Nenhuma rota nova de leitura ou assinatura é entregue sem ele.
4. O A4 vem antes do A5, e o A5 antes do A6.
5. O A2 e o A6 vêm antes do A7. O módulo entra no relatório do passo 7 assim que existir, e o A7 atualiza o resultado dele.
6. O A7 vem antes do passo 21.

### Riscos acrescentados

- **Vazamento de dados pelo WebSocket compartilhado:** autorizar cada entrega e testar ao mesmo tempo dois acessos a projetos diferentes.
- **Lacuna entre o snapshot e a entrega ao vivo:** usar a mesma marca d'água nos dois e gravar eventos durante o teste.
- **Duplicata depois de uma queda:** gravar o evento antes de publicar e reutilizar o ID na recuperação.
- **Memória sem limite:** limitar cada fila e reenviar a partir do histórico gravado.
- **Grupo renomeado quebra um leitor:** conferir quem lê `workflow.groups` antes de alinhar os nomes; nunca reescrever snapshots passados.
- **Assinatura obrigatória:** confira se a spec assinada inclui R29–R33 antes de abrir as issues A1–A7.

### Evidências de teste

Nenhum teste foi executado ainda. Todos os testes abaixo rodam offline, com armazenamento temporário, acessos simulados e um WebSocket local.

- **R29:** testar cada filtro sozinho e em combinação. Receber progresso, sucesso, falha e cancelamento de uma execução; depois de cancelar a assinatura, não receber mais nada.
- **R30:** executar um snapshot de cada workflow listado, incluindo `hotfix_review`. Conferir nomes, grupo anterior, retorno, `null`, referências e recuperação sem duplicatas.
- **R30, compatibilidade:** comparar os eventos existentes antes e depois da mudança; nomes, campos e significado continuam iguais.
- **R31:** gravar eventos durante a paginação, o snapshot e a reconexão. O conjunto final não tem lacunas, e a ordem se mantém dentro de cada execução.
- **R31, limites:** um cursor expirado pede ressincronização. Cem erros repetidos são agregados sem remover nenhuma transição entre eles.
- **R32:** manter um consumidor rápido, um lento e um parado. O motor e o consumidor rápido continuam, as filas respeitam o limite, e os outros se recuperam por reenvio.
- **R32, carga:** usar 100.000 eventos gravados e 50 consumidores como alvo inicial. Registrar memória, atraso da entrega e tempo de gravação do motor com e sem consumidores.
- **R33:** tentar o acesso negado por listas, detalhes, evidências, histórico, contagens, reenvio e entrega ao vivo. Repetir depois da reconexão e da revogação.
- **R33, separação:** conferir que eventos globais exigem permissão própria e que nenhum conteúdo ou contagem do Shadow vaza.
- **Auditoria:** o relatório lista 44 módulos, incluindo o de eventos, com evidência para cada um.

Os números de carga são uma premissa, não um limite medido. O A7 registra os resultados e o limite de fila usado.

## Arquivos que mudam

A central é código novo, em um módulo próprio. Os arquivos atuais mudam só onde uma falha entra ou sai.

**Novos: a central**

- `packages/shared/event-record.js`: `recordEvent`, `recordFailure` e `expectedFailure`, com a fila que espera a central.
- `packages/engine/domains/events/event-hub.js`: identidade, limpeza, repetições, resolução, arquivos e retenção.
- `packages/engine/domains/events/event-catalog.js`: nomes dos eventos, seu módulo e os fatos permitidos.
- `packages/engine/domains/events/event-router.js`: entrega aos consumidores registrados por nome.
- `packages/engine/domains/events/index.js`: a entrada do novo módulo `events`.
- `packages/engine/service/event-policies.js`: quais consumidores recebem cada evento.
- `packages/engine/service/areas/events.js`: liga a central ao workspace e ao `run:event`.
- `packages/engine/service/channels/events.js`: o canal `events:list`.

**Novos: o Oráculo, a verificação e os testes**

- `packages/engine/domains/oracle/oracle-shadow.js`: o parecer, o desfecho e a comparação.
- `packages/engine/event-contracts/<module>.json`: um contrato por módulo, 43 hoje mais o `events`.
- `scripts/event-coverage.js`: a verificação da sintaxe e o relatório de cobertura.
- `packages/engine/test/helpers/failure-injection.js`: os sete casos da R28.
- `packages/engine/test/events/`: os testes da central, com seu `contract.test.js`.

**Alterados: pontos de captura**

- `packages/engine/service/index.js`: `guarded()` e o mapa `notifications`.
- `packages/engine/server/index.js` e `packages/engine/control/index.js`: HTTP e o canal de controle.
- `packages/engine/bin/craftorio-engine.js`, `packages/engine/bin/engine-server.js` e `apps/desktop/host/main.js`: a central começa primeiro.
- `packages/engine/domains/supervisor/supervisor-bridge.js` e `supervisor-mcp.js`: chamadas MCP e a caixa de saída.
- `packages/engine/domains/machine/worker-client.js`: eventos das threads de trabalho.
- `packages/engine/domains/workspace/notifications.js` e `packages/engine/service/areas/notifications.js`: avisos que falham.
- `packages/engine/engine/providers.js`: o fim de cada turno e o login.
- `packages/engine/engine/redact-baseline.js`: senhas em uma URL ou escritas como `password: value`.

**Alterados: fluxos**

- `packages/engine/service/issue-refresh.js` e `packages/engine/service/areas/roadmap.js`: refinamento, inícios recusados e esperas.
- `packages/engine/domains/project/projects.js` e `packages/engine/service/areas/project-onboarding.js`: clone e instalação de dependências.
- `packages/engine/engine/pr-watcher.js`: a falha de CI e sua classe.
- `packages/engine/service/areas/oracle.js` e `packages/engine/fronts/ai/channels/oracle.js`: o consumidor e seus dois canais.
- `fronts/ai/views/oracle/oracle.js`: os três filtros da aba de atualizações.
- `fronts/build/views/backlog/backlog-roadmap-base-files.js`: causa, próximo passo e conselho no item.
- `packages/shared/i18n/`: os textos nos dois idiomas.

**Alterados: regras e registros**

- `scripts/check.js` e `.github/workflows/ci.yml`: a regra que bloqueia e o relatório anexado a cada execução do CI.
- `packages/engine/modules.json`: gerado de novo com o módulo `events`.
- `packages/engine/test/service/contract/fixtures.js`: exemplos para os três canais novos.
- `packages/engine/service/groups.js`: registra o arquivo de canais de eventos.
- `packages/engine/test/service/one-front-composition-590.test.js`: somente o `MAIN_CONTRACT`, regenerado via `npm run contract` nos passos que adicionam `events:list` (kernel) ou `oracle:events` e `oracle:correctComparison` (ai).
- `packages/engine/test/service/composition-179.json`: somente as listas de API correspondentes, atualizadas separadamente nesses mesmos passos, apenas para os canais adicionados em cada um.
- `packages/contract/contract.json`: regenerado via `npm run contract` nesses mesmos passos, com um changeset para `@craftorio/contract`.
- `docs/agents/storage/files.md`: as pastas novas.
- **Cada módulo de `modules.json`**: as lacunas que o passo de auditoria dele encontrar. O relatório do passo 7 dá os arquivos exatos.

## Ordem do trabalho

Os passos 1 a 6 constroem a central e suas fronteiras. Depois, os passos 8 a 13 podem andar em paralelo com a auditoria, que começa após o passo 7.

**A central**

1. **Registrador e catálogo.** As três chamadas, o formato do evento e os nomes estáveis. O registrador não exige nenhum módulo do Node e não escreve em disco. Atende R17, R19, R25.
2. **Central e arquivos.** Limpeza, repetições, resolução, esperas e retenção, em arquivos separados por projeto e globais. Atende R3, R4, R13, R17, R20, R21.
3. **Início junto com o engine.** Os dois hospedeiros carregam a central antes do serviço. Cobre eventos antes do workspace, o identificador da instância, erros fatais e o processo interrompido. Atende R16, R17, R21, R22.
4. **Roteador, políticas e `events:list`.** Um evento sem política continua visível como `unmapped`. Atende R20, R21, R25.

**As fronteiras**

5. **Canais, HTTP e avisos.** Inclui o identificador de correlação e o auxiliar de falhas injetadas. Atende R15, R17, R18, R28.
6. **Processos e trabalho em segundo plano.** Subprocessos, threads, caixa de saída do MCP, temporizadores, provedores e execuções por referência. Atende R15, R18, R28.
7. **Relatório e proteção progressiva.** A leitura da sintaxe, os contratos dos módulos e o relatório. `--module <name>` reprova as lacunas daquele módulo. Atende R19, R24, R26, R27.

**Os fluxos**

8. **Falhas e esperas do Roadmap.** Os registros que a #951 define, com todos os caminhos da #904 e os dois commits de base da #905. Atende R1, R3, R4.
9. **Importação de projetos.** Um clone e uma instalação que falham deixam um registro cada, com a nova tentativa que o app já tem. Atende R14.
10. **Conselho do Oráculo.** Uma análise por erro do Roadmap ou da importação, sem ferramentas, ou o motivo de não haver. Atende R7, R8, R9.
11. **Parecer oculto.** A primeira devolução da revisão e a primeira falha de CI de cada execução, salvas como nota selada. Atende R2, R5, R6, R7, R8, R23.
12. **Comparação.** O desfecho, as tabelas fixas, a correção do dono e a contagem até 20. Atende R5, R10, R11, R12, R23.
13. **Tela.** Os filtros Paradas, Esperas e Comparações, e o item no Roadmap. Atende R6, R9, R10, R11, R12.

**A auditoria dos 43 módulos**

Cada passo fecha todas as lacunas dos seus módulos, escreve os contratos e passa nos sete casos injetados. Todos atendem R15, R26 e R28.

14. **Base e verificações**: `shared`, `platform`, `checks`, `test-output`, `run-git`, `worktree`.
15. **Execuções**: `run-kernel`, `run-steps`, `run-base`, `run`, `workflow`.
16. **Agentes e workspace**: `accounts`, `agents`, `chat`, `providers`, `supervisor`, `workspace`, `workspace-files`.
17. **Planejamento e entrega**: `backlog`, `po`, `project`, `releases`, `roadmap`, `triggers`.
18. **Análise e segurança**: `evidence`, `insights`, `monitor`, `night`, `oracle`, `probe`, `refactor`, `security`, `security-store`.
19. **Serviço e transporte**: `service`, `service-backlog`, `service-projects`, `service-runs`, `service-workspace`, `transport`.
20. **Frentes**: `front-ai`, `front-analyser`, `front-build`, `front-plan`.

**A trava**

21. **Exigir cobertura integral.** A regra passa a cobrir todos os módulos em `scripts/check.js` e no job `audit` do `ci.yml`, com zero lacunas e zero casos indecisos. Atende R24, R26, R27, R28.

## Riscos

**A auditoria pode mudar o comportamento.** Ela mexe em todos os módulos, e uma edição errada pode engolir ou alterar um erro. Mitigação: cada passo de auditoria roda os casos injetados, que comparam o valor, o objeto de erro e o código de saída. Os passos de auditoria 14 a 20 não editam nenhum teste existente, e os testes existentes passam sem edição. A única exceção no plano fica fora da auditoria: os passos que adicionam de propósito `events:list` (kernel) ou `oracle:events` e `oracle:correctComparison` (ai) atualizam somente o `MAIN_CONTRACT` e as listas de API correspondentes, apenas para os canais adicionados naquele passo. Nesses passos, rode `npm run contract`, atualize as listas separadamente e revise o diff para confirmar que contém somente as mudanças pretendidas. Nunca escreva o hash à mão nem enfraqueça uma asserção.

**A auditoria é a maior parte, e seu tamanho não foi medido.** Uma busca de texto encontra a palavra `catch` 689 vezes em `domains/` e 486 vezes em `engine/`. Mitigação: o passo 7 dá as contagens reais antes do passo 14 (D3).

**Lacunas novas podem surgir antes da trava.** Outros trabalhos continuam entrando nos módulos ainda em modo relatório. Mitigação: o passo 21 roda a verificação de novo no repositório inteiro e fecha o que sobrou.

**O registrador fica em uma pasta que o navegador também carrega.** Os arquivos de `packages/shared/` precisam funcionar sem o Node. Mitigação: o registrador continua puro, e a central entrega a ele a função que leva o identificador de correlação.

**O servidor roda em dois processos.** `craftorio-engine.js` só vigia, e o engine de fato é `engine-server.js`. A spec cita só o primeiro. Mitigação: os dois carregam o registrador, e um teste encerra cada um.

**Um engine travado já é avisado hoje.** `engine-watchdog.js` e `engine-stalls.js` enviam um aviso quando o engine fica 30 s sem responder. Mitigação: `engine.process.interrupted` aponta para essa parada e não cria um segundo aviso.

**Arquivos grandes têm limite de tamanho.** O `npm run check` bloqueia o crescimento de arquivos como `service/areas/roadmap.js`. Mitigação: a lógica nova fica nos arquivos novos, e os antigos só a chamam.

**Segredos podem chegar ao disco.** Mitigação: a limpeza vem antes de toda escrita, inclusive na pasta em `~/.craftorio/`, na caixa de saída e na saída de erro. Se a limpeza falhar, o evento é salvo sem evidência.

**O formato do arquivo é difícil de mudar depois.** Pareceres e comparações nunca são apagados. Mitigação: cada linha tem `schema`, e os testes do passo 2 leem uma amostra salva da versão 1.

**O parecer pode vazar antes do resultado.** Mitigação: só o arquivo da central o guarda. Um teste lê os dois canais, o chat e os eventos da execução antes do desfecho.

**Os merges da fábrica não passam pelo CI.** Eles vão direto para a `main`. Mitigação: os cinco workflows de código já citam um passo `rule_check`. O passo 21 testa que cada um roda `npm run check`.

**Integrado não quer dizer pronto.** Os passos 1 a 13 podem chegar à `main` antes do fim da auditoria. Pela R26, a primeira versão só está pronta depois do passo 21.

**D1. Registros e conclusão da #951**

**Escolhido:** Decisão aprovada por Eduardo. O passo 8 implementa os registros. Manter a #951 aberta até validar todos os critérios de aceite de ponta a ponta, incluindo os passos 10 e 13. Confirmar a causa e a próxima ação no item e no painel, o conselho do Oráculo quando disponível, a orientação determinística quando indisponível, a nova tentativa e a resolução sem duplicar avisos.

**D2. Quando a verificação de cobertura começa a bloquear mudanças?**

**Escolhido:** Decisão aprovada por Eduardo (opção 2). O passo 7 emite o relatório global e instala a verificação em scripts/check.js e no CI. Cada módulo passa a bloquear regressões assim que concluir a auditoria. Os demais continuam no relatório. Provar com uma falha injetada que o mesmo caso é relatado antes da auditoria e bloqueado depois. No passo 21, exigir cobertura integral, sem exceções.

**D3. Como a auditoria é dividida em issues?**

**Escolhido:** Decisão aprovada por Eduardo (opção 1). Começar com sete grupos de auditoria, um por passo de 14 a 20, incluindo o novo módulo de eventos no grupo correspondente. Usar o relatório do passo 7 antes de abrir as issues de auditoria. Criar uma issue por grupo que caiba em uma revisão e dividir os grupos maiores por módulo. Cada módulo auditado passa a bloquear regressões conforme D2.

**D4. Como um servidor recebe seu identificador de instância?**

**Escolhido:** Decisão aprovada por Eduardo (opção 3). Gerar um identificador estável no primeiro início e persistir na pasta de dados própria de cada instância. No servidor, permitir que `CRAFTORIO_INSTANCE_ID` defina explicitamente a identidade. O supervisor e seu processo filho usam a mesma identidade. Duas instâncias no mesmo computador precisam de identidades distintas. Verificar reinício, inicialização simultânea, configuração manual e colisão. Se não for possível determinar uma identidade segura e exclusiva, usar somente a saída de erro sanitizada antes do workspace, conforme D6, sem misturar registros.

## Prova

Cada requisito tem um teste que roda sem rede e sem modelo. Os comandos são `npm test` e `npm run check`.

**Registros**

| Requisito | O que mostra que está pronto |
| --- | --- |
| R1 | Os casos da #904 e da #905 deixam um registro cada, sem execução, com todos os caminhos e os dois commits |
| R2 | Três devoluções em uma execução deixam um registro, também depois de uma retomada |
| R3 | Repetições aumentam a contagem; fatos diferentes ou nova tentativa abrem outra ocorrência |
| R4 | Cada tipo de espera deixa uma entrada com início e fim, sem chamada e sem aviso novo |
| R13 | Um exemplo de cada segredo conhecido não aparece em nenhum texto salvo; só as esperas expiram |
| R14 | Um `git clone` real de uma pasta ausente e um `npm install` real em uma porta local fechada falham, e cada um deixa um registro sem execução e com a nova tentativa que o app já oferece |
| R20 | Um evento desconhecido sobrevive ao reinício como `unmapped` e depois ganha um consumidor, sem mudar quem o emite |
| R21 | A consulta de um projeto nunca devolve um evento global, e o arquivo global não tem dados de projeto |

**Parecer e comparação**

| Requisito | O que mostra que está pronto |
| --- | --- |
| R5 | A linha do parecer vem antes da linha do desfecho; um parecer atrasado é marcado e não conta |
| R6 | Os dois canais, o chat e os eventos da execução escondem o texto até o desfecho |
| R7 | Com a resposta retida, a execução e o Roadmap chegam ao próximo passo; o turno não tem ferramentas |
| R8 | Um reinício no meio de uma análise e uma correção da #956 não geram segunda chamada |
| R9 | O item e o painel mostram a causa, o próximo passo e cada motivo de não haver análise |
| R10 | Um teste por linha das tabelas de comparação da spec |
| R11 | Uma correção muda o resultado mostrado e mantém a linha original |
| R12 | Só devoluções válidas da revisão chegam a 20, e nenhuma configuração muda |
| R23 | A primeira falha de CI recebe um parecer oculto e não altera a contagem |

**Cobertura e início**

| Requisito | O que mostra que está pronto |
| --- | --- |
| R15, R28 | Os sete casos injetados passam em cada fronteira de cada módulo |
| R16 | Uma falha antes de o workspace abrir tem registro nos dois hospedeiros |
| R17 | Valor, objeto de erro e código de saída são iguais com a central funcionando, lenta e quebrada |
| R18 | Um erro que passa por subprocesso, domínio e canal deixa um registro |
| R19 | Um nome sem módulo válido reprova na verificação |
| R22 | Um engine filho é encerrado à força, e o próximo início registra uma interrupção de causa desconhecida |
| R24 | Cada linha da tabela de código da spec tem um exemplo que passa ou reprova como descrito |
| R25 | Sem os arquivos do Oráculo, a central inicia, registra e responde |
| R26, R27 | O relatório mostra zero lacunas, zero casos indecisos e arquivos listados iguais aos lidos |

**Outras verificações**

- **Velocidade**: `recordEvent()` abaixo de 1 ms em 95% de 10.000 chamadas, a meta que a spec propõe.
- **Execução simulada**: `npm run test:engine` termina como hoje e não chama nenhum modelo.
- **#951 de ponta a ponta**: falha, item, painel, nova tentativa e resolução, com o Oráculo desligado.
- **Cenários**: `oracle.feature` cobre os filtros, e os cenários do Roadmap cobrem o item que falhou.

**Capturas de tela.** Este rascunho não tem nenhuma, então elas são anexadas à mão. A spec diz que o projeto não tem comando de captura, mas o repositório do código tem `npm run screenshot`. O passo 13 pode usá-lo para a aba de atualizações e para o item do Roadmap.

## Progresso

| Passo | Status | Run | Commit / PR | Issue |
|---|---|---|---|---|
| 1. Registrador e catálogo | não iniciado |  |  |  |
| 2. Central e arquivos | não iniciado |  |  |  |
| 3. Início junto com o engine | não iniciado |  |  |  |
| 4. Roteador, políticas e `events:list` | não iniciado |  |  |  |
| 5. Canais, HTTP e avisos | não iniciado |  |  |  |
| 6. Processos e trabalho em segundo plano | não iniciado |  |  |  |
| 7. Relatório e proteção progressiva | não iniciado |  |  |  |
| 8. Falhas e esperas do Roadmap | não iniciado |  |  |  |
| 9. Importação de projetos | não iniciado |  |  |  |
| 10. Conselho do Oráculo | não iniciado |  |  |  |
| 11. Parecer oculto | não iniciado |  |  |  |
| 12. Comparação | não iniciado |  |  |  |
| 13. Tela | não iniciado |  |  |  |
| 14. Auditoria: base e verificações | não iniciado |  |  |  |
| 15. Auditoria: execuções | não iniciado |  |  |  |
| 16. Auditoria: agentes e workspace | não iniciado |  |  |  |
| 17. Auditoria: planejamento e entrega | não iniciado |  |  |  |
| 18. Auditoria: análise e segurança | não iniciado |  |  |  |
| 19. Auditoria: serviço e transporte | não iniciado |  |  |  |
| 20. Auditoria: frentes | não iniciado |  |  |  |
| 21. Exigir cobertura integral | não iniciado |  |  |  |
