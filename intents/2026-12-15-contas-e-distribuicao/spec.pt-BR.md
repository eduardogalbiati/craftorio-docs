---
item: 2026-12-15-contas-e-distribuicao
stage: spec
status: signed off
date: 2026-12-15
source: spec.md
approver: Eduardo Galbiati
---

# Spec: Contas e distribuição de execuções

## Requisitos

Os nomes de arquivo entre colchetes são as referências visuais anexadas ao item. Os nomes, valores e horários delas são ilustrativos. Onde uma referência diverge da intenção assinada, vale a intenção.

**Liberação**

**R1. Com a flag Contas v2 desligada, o Craftório se comporta como hoje.** Os testes `provider-accounts-312`, `accounts-out-restart-651`, `quota-wait-one-account-584` e `agent-providers.feature` passam sem alteração, e Configurações › Agentes & CLIs mostra a página atual.

**R2. Três flags controlam o recurso: Contas v2, Alternada e Inteligente.** Com a flag de uma estratégia desligada, a tela não a oferece e o serviço a recusa. Se ela era a estratégia salva, vale a Prioridade. Uma configuração nova começa com Prioridade e Somente assinaturas.

**Contas**

**R3. Uma só lista mostra todas as contas de todos os provedores, sem vínculo com projeto.** Cada linha mostra nome, logo, modalidade, estado, consumo e quanto resta. O cabeçalho conta as disponíveis, como em "4 de 8 disponíveis". Pausar ou usar uma conta não reordena a lista. [Normal-contas-desktop.png]

**R4. Cada linha mostra um estado claro.** Os testes cobrem Conectada, Pausada, Sessão expirada, Limite atingido, Teto atingido, Saldo protegido, Provedor indisponível e Uso exclusivo. O estado sempre aparece por escrito, nunca só pela cor. [Normal-contas-desktop.png, Exclusiva-contas-desktop.png]

**R5. O dono pode pausar e retomar uma conta.** Uma conta pausada não recebe execução nova, as execuções atuais dela podem terminar, e a renovação não a retoma. Retomar confere login, cota e saldo antes que a conta possa ser escolhida. [Normal-contas-desktop.png, Ciclos-semana.png]

**R6. O dono pode adicionar uma conta sem entregar uma credencial ao Craftório.** O formulário pede provedor, forma de conexão e nome, e também cobrança e limites para uma conta de API. O campo de chave de API da referência dá lugar ao login no terminal integrado. [Ciclos-cadastro.png]

**R7. Entrar abre o terminal integrado no perfil daquela conta.** Uma conta expirada mostra Entrar no lugar de Pausar. Entrar em uma conta não altera o login das outras. [Normal-contas-desktop.png]

**R8. O menu da conta oferece Usar somente esta conta, Renomear e Remover.** Renomear mantém o histórico. Remover pede confirmação e nunca apaga a pasta do perfil. [Exclusiva-menu.png]

Premissa: Remover é recusado enquanto houver execução ou uso exclusivo na conta.

**R9. O Grok aparece como uma única conta.** Os limites e o consumo dela são mostrados, e o serviço recusa uma segunda conta Grok.

**Consumo**

**R10. Uma assinatura expandida mostra suas janelas reais.** Semanal abre primeiro, e um controle muda para 5 horas. Cada janela mostra início, fim, cota restante, total de tokens e modelos do mais ao menos usado. Uma conta confirmada como sem limite semanal mostra só as 5 horas. [Normal-contas-desktop.png, Ciclos-semana.png, Ciclos-5h.png]

**R11. Uma conta de API expandida mostra o gasto real.** Ela mostra o uso e o teto de cada período ativo e, depois, tokens, dólares e participação no gasto de hoje por modelo. A linha mostra o período com menos dólares livres, que pode não ser o diário. [Normal-contas-desktop.png]

**R12. Todo número informa de onde vem.** Primeiro os dados oficiais, depois uma estimativa identificada, depois "desconhecido". Dado ausente ou desatualizado nunca aparece como zero nem ilimitado. A divisão local de tokens não é apresentada como cota do provedor. [Ciclos-semana.png, Ciclos-5h.png]

**Distribuição**

**R13. Toda estratégia escolhe só entre contas elegíveis.** Uma conta fica de fora quando está pausada, sem login, indisponível, sabidamente sem suporte ao modelo, ou bloqueada por cota, política ou limite. Cada motivo tem um teste.

**R14. Prioridade e Alternada seguem a ordem do dono.** Prioridade usa a primeira conta elegível. Alternada (Beta) usa a próxima elegível depois da última usada, a cada execução. Com as contas A, B e C e a B pausada, quatro execuções vão para A, C, A, C. [Normal-distribuicao-desktop.png]

**R15. A Inteligente (Beta) prioriza a cota próxima da renovação sem sacrificar a semana.** Com os números da referência, ela escolhe Trabalho em vez de Pessoal e explica o motivo. Sem dados suficientes, segue a Prioridade. Em Assinaturas e API, as contas pré-pagas participam desde o início e as pós-pagas são o último recurso (R17). O selo diz Beta, não "Recomendada" como na referência. [Normal-distribuicao-desktop.png]

**R16. O limiar de troca começa em 90% e pode ser definido para todas as contas ou para uma.** Vale a primeira janela que o atingir. A primeira passagem escolhe só assinaturas abaixo do limiar, o da própria conta ou o global, em todas as janelas aplicáveis. [Normal-distribuicao-desktop.png]

Se nenhuma assinatura compatível e apta estiver abaixo do limiar e a reserva estiver ligada, uma segunda passagem aceita as que estão abaixo de 100% em todas as janelas. Os demais bloqueios continuam valendo. Com a reserva desligada, o limiar é o limite. Em uso exclusivo, só a conta escolhida é considerada.

Exemplo: as duas únicas assinaturas aptas estão em 92% e 94%, com limiar de 90%. Com a reserva ligada, as duas podem ser escolhidas, com 8 e 6 pontos livres. Com ela desligada, nenhuma pode.

**R17. Uma política decide quando a API pode ser usada.** Somente assinaturas nunca escolhe uma conta de API. Na distribuição automática, API como reserva só escolhe uma depois que se esgotam as assinaturas compatíveis e a reserva delas, se ligada. Assinaturas e API usa ambas desde o início. Com a Inteligente, esse segundo grupo começa só com as contas pré-pagas. Uma conta pós-paga só é escolhida quando não há assinatura elegível, incluída a reserva ligada, nem conta pré-paga elegível. O uso exclusivo, que o dono ativa manualmente, segue o R27. [Normal-distribuicao-desktop.png]

**R18. Com trabalho na fila, Distribuição mostra a próxima execução.** Ela mostra o modelo, a conta prevista e o motivo, e a escolha é conferida de novo no início. Sem fila, o cartão não aparece. [Normal-distribuicao-desktop.png]

**Limites**

**R19. Uma conta pré-paga mostra o saldo e protege um mínimo.** Com mínimo de US$ 5, um saldo de US$ 5 bloqueia novas chamadas. Elas voltam depois de uma recarga ou de um mínimo menor. [Normal-contas-desktop.png, Normal-distribuicao-desktop.png]

Uma conta sem saldo conhecido continua visível, mas não recebe chamada nova. Ela precisa de um saldo oficial ou de um informado pelo dono em Atualizar saldo. O app então confere o mínimo e as demais condições antes de liberá-la, inclusive em uso exclusivo.

O saldo informado pelo dono é identificado como estimativa, e cada chamada seguinte é descontada dele.

**R20. Uma conta pós-paga precisa de pelo menos um teto diário, semanal ou mensal.** Cada gasto entra em todos os períodos ativos. O teto diário renova todos os dias, o semanal na segunda-feira e o mensal no dia 1, à meia-noite. Mudar um teto nunca zera o gasto. [Ciclos-cadastro.png, Ciclos-editar.png]

Valores inválidos são recusados antes de salvar: vazio sem outro teto, negativo, zero ou que não seja número.

**R21. Os limites são conferidos antes de toda chamada nova, dentro e fora das execuções.** Valem os limites da conta e os orçamentos gerais. Uma chamada já iniciada pode terminar acima do limite. Os testes cobrem uma execução, o Oráculo, o Product Owner e o chat do Supervisor.

**Execuções**

**R22. Uma execução mantém uma conta por provedor e só troca no limite.** A chamada atual termina, e a próxima continua em outra conta elegível com um resumo. Fora de uma execução, cada nova conversa escolhe sua conta.

**R23. Outro provedor só é usado por um fallback que o dono configurou.** Ele é tentado depois que todas as contas elegíveis do primeiro provedor se esgotam. As contas do provedor de fallback seguem a mesma política e os mesmos limites.

**R24. Sem conta elegível, o trabalho espera e diz por quê.** Ele mostra o motivo e a próxima tentativa. Sem horário de renovação conhecido, vale a espera escolhida pelo dono, de 30 minutos, 1 hora ou 2 horas, e o app confere de novo antes de liberar o trabalho. [Normal-contas-desktop.png]

**R25. Cada execução mostra a conta que usou.** Ela mostra por que a conta foi escolhida e cada troca com seu motivo. O registro continua legível depois que a conta é renomeada ou removida. Nenhuma referência cobre esta tela.

**Uso exclusivo**

**R26. O dono pode usar uma só conta em toda a fábrica pelo tempo escolhido.** As opções são até renovar a janela de 5 horas, pelas próximas 5 horas, até a meia-noite ou até desativar. Cada uma mostra seu fim. A primeira exige um horário de renovação conhecido. [Exclusiva-menu.png, Exclusiva-duracao.png]

Premissa: a janela abre em "Pelas próximas 5 horas", como na referência. Uma conta pausada ou sem login não pode ser escolhida.

**R27. O uso exclusivo de uma conta de API exige confirmação expressa do gasto.** Com ela, o dono pode escolher uma conta de API elegível a qualquer momento em API como reserva ou em Assinaturas e API, mesmo com assinaturas disponíveis. Somente assinaturas proíbe esse uso. O texto avisa que a cobrança pode continuar mesmo com assinaturas disponíveis ou renovadas. O serviço recusa a ativação sem essa confirmação ou em Somente assinaturas. O saldo mínimo, os tetos e as demais proteções continuam valendo. Nenhuma referência cobre esta etapa.

**R28. Contas e Distribuição mostram que o uso exclusivo está ativo.** Uma faixa mostra a conta, o prazo, a estratégia suspensa e Voltar à distribuição. A linha oferece Encerrar, e o consumo continua acessível. O cartão da próxima execução não aparece. [Exclusiva-contas-desktop.png, Exclusiva-distribuicao-desktop.png]

**R29. Distribuição fica somente para leitura durante o uso exclusivo.** Estratégia, ordem, limiar, reserva, política de API, saldos mínimos e tetos aparecem desabilitados, embora a referência desenhe alguns como editáveis. O serviço também recusa essas mudanças vindas de outra janela. [Exclusiva-distribuicao-desktop.png]

**R30. O uso exclusivo nunca troca de conta sozinho.** No limite, o trabalho espera e nenhum fallback é usado. No fim, as regras salvas voltam e valem sobre o consumo atual, mesmo que o app estivesse fechado quando o prazo acabou. Ele nunca pausa as outras contas. [Exclusiva-duracao.png]

**Janela estreita**

**R31. Em uma janela estreita, os mesmos dados e ações continuam disponíveis.** Cada conta vira um cartão empilhado. Contas e Distribuição continuam visíveis como abas, e as outras ficam em Mais. [Exclusiva-menu.png]

## Design

Contas v2 é um módulo separado, com dados próprios. O caminho atual continua no lugar e é usado com a flag desligada.

**Módulos**

- **Domínio**: `packages/engine/domains/accounts/` guarda a configuração, o consumo registrado, os limites e a escolha da conta.
- **Serviço**: uma nova área e seus canais em `packages/engine/service/`, incluídos em `packages/contract/contract.json`.
- **Execuções**: `packages/engine/engine/run/accounts.js` mantém a lógica atual e chama o novo módulo com a flag ligada.
- **Agentes fora das execuções**: o Oráculo, o Product Owner, o Supervisor e a análise de refatoração hoje chamam `runTurn` sem conta. Eles passarão a pedir uma ao mesmo módulo.
- **Telas**: novas telas em `packages/ui-kit/views/settings/`, com todos os textos nos catálogos `en` e `pt-BR`.

**Telas**

Com a flag ligada, a página se chama Agentes e contas e tem cinco abas. Ferramentas, Alternativas e Limites por modelo recebem as seções atuais, sem mudá-las.

**Dados**

Tudo fica em `<workspace>/accounts/`, sem credencial em nenhum arquivo:

- **`config.json`**: contas, ordem, estratégia, limiar, reserva, política, limites, uso exclusivo e um número de revisão.
- **`ledger.jsonl`**: uma linha por chamada, com id da conta, modelo, tokens, dólares, origem do custo e execução.
- **`state.json`**: a última leitura de cada conta, o horário e a origem dela, e quando uma conta bloqueada volta.

As três flags ficam em `settings.json`. Elas precisam estar em `DEFAULT_SETTINGS`, porque `writeSettings` descarta chaves desconhecidas.

**Contratos**

- **Escolha**: uma função recebe provedor, modelo, execução e horário. Ela devolve uma conta com o motivo, ou uma espera com o motivo e a próxima tentativa. A previsão e o início real usam a mesma função.
- **Leitura**: cada leitura traz valor, origem (`official`, `estimate` ou `unknown`), horário e início e fim da janela.
- **Gravação**: cada mudança envia a revisão em que se baseou. O serviço recusa uma revisão antiga e recusa mudanças em Distribuição durante o uso exclusivo.
- **Eventos**: `agent.account_switch` e `run.waiting_credits` mantêm seus campos. Entram o id da conta e o motivo.

**De onde vêm os dados**

- **Codex**: os registros locais trazem as janelas, o percentual usado e a renovação. O leitor atual, `local-usage.js`, só examina a pasta padrão, então precisa ler também a pasta de cada conta.
- **Claude Code**: o app lê o horário de retorno na mensagem de limite. Nenhuma leitura do percentual usado foi encontrada no código, então esse número depende da D4.
- **Custo**: Claude Code e Grok informam. O Codex não, então precisa de um preço por modelo (D6).

**Como a Inteligente decide**

1. Ela mantém só as assinaturas elegíveis abaixo do limiar em todas as janelas aplicáveis. Se não houver nenhuma e a reserva estiver ligada, confere de novo e mantém as que estão abaixo de 100% em todas as janelas (R16).
2. Para cada uma, divide a cota que falta até o limite da passagem em vigor, o limiar ou 100%, pelas horas até a renovação. Usa a janela semanal, ou a de 5 horas quando não há limite semanal.
3. Desconta o consumo previsto da fila e das execuções em andamento, quando conhecido.
4. O maior resultado vence, e um empate segue a ordem do dono.

Na referência, Trabalho tem 20 pontos livres e renova em 15 minutos: 80 por hora. Pessoal tem 52 pontos e cerca de 3 h 10 min: 16 por hora.

Há dados suficientes quando cada assinatura elegível tem leitura oficial ou estimada, com horário de renovação, para cada janela. Caso contrário, aquela escolha segue a Prioridade.

Em Assinaturas e API, a escolha tem mais dois passos:

1. A assinatura escolhida acima concorre com todas as contas pré-pagas elegíveis. Vence a que tem menos execuções em andamento. Em caso de empate no número de execuções em andamento, a assinatura vence. Entre pré-pagas empatadas, vale a ordem do dono. Dólares nunca são comparados com percentuais de cota.
2. Se não houver assinatura nem conta pré-paga elegível, ela escolhe uma conta pós-paga elegível, na ordem do dono. Se não houver nenhuma, o trabalho espera (R24).

Uma conta de API só é elegível com modelo compatível, preço conhecido (D6) e limites livres. A pré-paga também precisa de saldo conhecido acima do mínimo (R19). Sem dados suficientes, a Prioridade vale entre assinaturas e pré-pagas, e as pós-pagas continuam por último.

Exemplo, com três contas que atendem o modelo: a assinatura A tem uma execução em andamento, a pré-paga B não tem nenhuma e a pós-paga C está dentro dos tetos.

- **Com B disponível**: B recebe a execução. Se A também não tivesse execução em andamento, A venceria o empate por ser assinatura.
- **Com B no saldo mínimo**: A recebe a execução, e C não é usada.
- **Com A e B bloqueadas**: C recebe a execução. Se C tiver atingido um teto, o trabalho espera.

**Escolhas difíceis de reverter**

- **Id estável da conta**: os nomes podem mudar, e hoje os registros identificam a conta pelo nome.
- **Configuração separada**: ligar a flag copia as contas atuais. Desligá-la volta à lista original, intacta.
- **O consumo registrado começa com a flag**: execuções antigas não têm modalidade de conta, então não viram gasto de API.

## Pontos de atenção

- **Cobrança na conta errada**: uma conta marcada como assinatura pode estar com login de API paga. Mitigação: mostrar a forma de login quando o provedor a informa e, nos outros casos, dizer que a modalidade foi declarada pelo dono.
- **Várias chamadas ao mesmo tempo**: cada chamada em andamento pode passar um pouco do teto, e execuções simultâneas somam esse excesso. Mitigação: conferir logo antes de cada chamada, registrar o custo quando ela termina e testar duas execuções simultâneas.
- **Custo do Codex**: sem preço, um teto em dólares não funciona. Mitigação: D6.
- **Credenciais**: o campo de chave em `Ciclos-cadastro.png` contraria a intenção. Mitigação: nenhum campo, nenhum canal que aceite chave e um teste que procura uma chave de teste no workspace e nas pastas das execuções.
- **Login de API**: hoje o app oferece o comando normal de login de cada CLI. Não verificado: se ele atende contas de API em cada provedor. Mitigação: testar por provedor antes de oferecer essa modalidade.
- **Isolamento no macOS**: o código registra que o Keychain do Claude não é separado por pasta. Mitigação: testar duas contas no macOS antes de permitir várias nele.
- **Contrato atual**: hoje uma execução sem créditos e sem horário de retorno falha (`quota-wait-one-account-584`). O R24 faz com que ela espere. Mitigação: a exceção vale só com a flag ligada e precisa ser assinada na D7.
- **Dois processos gravando**: o app e a linha de comando podem rodar juntos. Mitigação: gravar os arquivos de forma atômica, conferir a revisão e testar mudanças simultâneas.
- **Login expirado**: a verificação atual do Claude olha o login salvo e pode não notar um que o provedor recusa. Mitigação: cada adaptador também reconhece o erro de login do provedor.
- **Arquivos de referência**: as dez imagens estão anexadas ao item e não estão no repositório. Mitigação: incluí-las no repositório, junto desta especificação, antes do desenvolvimento.

## Perguntas em aberto

Os números abaixo são desta especificação. As decisões da intenção são citadas como "D1 da intenção".

**D1. Durante o uso exclusivo, o que acontece com os agentes que usam outro provedor?**

**Recomendado:** Eles esperam, e a janela lista os agentes afetados antes da ativação. A intenção define uma única conta para toda a fábrica e proíbe trocar de provedor automaticamente.

- Alternativas: eles continuam nas contas do próprio provedor; a ativação é recusada enquanto esses agentes tiverem trabalho
**Escolhido:** Eles esperam, e a janela lista os agentes afetados antes da ativação. A intenção define uma única conta para toda a fábrica e proíbe trocar de provedor automaticamente

**D2. O que acontece com as execuções já em andamento quando o uso exclusivo começa?**

**Recomendado:** Elas terminam na conta atual, e as novas usam a conta escolhida. Isso mantém uma conta por execução (D5 da intenção). Se atingirem um limite, passam só para a conta exclusiva, ou esperam.

- Alternativas: passá-las para a conta escolhida antes da próxima chamada; deixá-las esperando até o fim do uso exclusivo
**Escolhido:** Elas terminam na conta atual, e as novas usam a conta escolhida. Isso mantém uma conta por execução (D5 da intenção). Se atingirem um limite, passam só para a conta exclusiva, ou esperam

**D3. O limiar de troca interrompe uma assinatura em uso exclusivo?**

**Recomendado:** Vale a configuração de reserva salva. Com a reserva ligada, o uso vai até 100%. Com ela desligada, o trabalho espera no limiar (D8 da intenção).

- Alternativas: ir sempre até 100%; parar sempre no limiar
**Escolhido:** Vale a configuração de reserva salva. Com a reserva ligada, o uso vai até 100%. Com ela desligada, o trabalho espera no limiar (D8 da intenção)

**D4. Como estimar o percentual quando o provedor não o informa?**

**Recomendado:** Usar como total estimado os tokens registrados na última janela que atingiu o limite. Até isso acontecer uma vez, mostrar os tokens e "desconhecido", e deixar a mensagem de limite do provedor parar a conta.

- Alternativas: o dono informa um total estimado para cada conta; mostrar só os tokens, sem percentual
**Escolhido:** Quando o provedor não informar o percentual, usar como referência os tokens registrados na última janela equivalente que atingiu o limite. Identificar o percentual como estimativa. Até haver histórico suficiente, mostrar apenas os tokens consumidos e indicar capacidade desconhecida. Respeitar o aviso de limite do provedor.

**D5. Como a Inteligente divide o trabalho entre assinaturas e API?**

**Recomendado:** Em Assinaturas e API, alternar as execuções entre os dois grupos. Dentro de cada grupo, escolher a melhor assinatura pela regra da Inteligente, ou a conta de API com a maior parte do limite livre. Isso gasta com API desde o início, como a política prevê.

- Alternativas: preferir assinaturas e usar API só quando elas não derem conta da fila; deixar o dono definir um percentual para API
**Escolhido:** Na distribuição automática, com a estratégia Inteligente e a política Assinaturas e API, as assinaturas e as contas de API pré-pagas elegíveis participam juntas desde o início. Uma conta pré-paga precisa ter saldo conhecido acima do mínimo protegido. As contas pós-pagas são o último recurso, usadas só quando não há assinatura elegível, incluída a reserva ligada, nem conta pré-paga elegível. Limites, preço conhecido e compatibilidade com o modelo sempre valem, e o trabalho espera quando nenhuma conta está apta. Não existe alternância obrigatória nem percentual fixo, e dólares não são comparados com percentuais de cota. Entre a assinatura selecionada e as pré-pagas, vence a conta com menos execuções em andamento. Em caso de empate no número de execuções em andamento, a assinatura vence. Entre pré-pagas empatadas, vale a ordem do dono.

**D6. Uma conta de API pode ser usada quando o custo de um modelo é desconhecido?**

**Recomendado:** Não. A conta não é elegível para aquele modelo até o dono definir um preço, porque não seria possível aplicar o teto.

- Alternativas: permitir com um teto em tokens; permitir depois que o dono aceitar o risco
**Escolhido:** A conta de API fica inelegível para esse modelo até que o preço seja conhecido e seja possível aplicar os limites de gasto.

**D7. Com a flag ligada, uma execução sem créditos deve esperar em vez de falhar?**

**Recomendado:** Sim. Ela espera e confere de novo no intervalo do dono, como a intenção pede. Com a flag desligada, continua falhando como hoje.

- Alternativas: continuar falhando nos dois casos; esperar só durante o uso exclusivo
**Escolhido:** Sim. Ela espera e confere de novo no intervalo do dono, como a intenção pede. Com a flag desligada, continua falhando como hoje

**D8. Qual fuso horário vale para os tetos e para a meia-noite?**

**Recomendado:** O fuso do workspace, que já está em Configurações e é usado pelos orçamentos atuais, com o nome dele na tela. Para São Paulo, ele coincide com o horário de Brasília das referências.

- Alternativas: sempre Brasília; o fuso do computador
**Escolhido:** O fuso do workspace, que já está em Configurações e é usado pelos orçamentos atuais, com o nome dele na tela. Para São Paulo, ele coincide com o horário de Brasília das referências

**D9. Como o dono atualiza um saldo pré-pago que o app não consegue ler?**

**Recomendado:** Com uma ação Atualizar saldo na conta expandida, disponível também durante o uso exclusivo. Ela muda o saldo registrado, não o mínimo protegido. Depois disso, o app desconta cada chamada e identifica o resultado como estimativa.

- Alternativas: colocar a ação no menu da conta; aceitar só provedores que informam o saldo
**Escolhido:** Quando o provedor não informar o saldo pré-pago, exibir a ação Atualizar saldo na conta expandida, inclusive durante o uso exclusivo. A ação altera apenas o saldo registrado. O saldo mínimo protegido continua bloqueado durante o uso exclusivo. Descontar o custo de cada chamada seguinte e identificar o saldo resultante como estimado.

**D10. Quais valores o dono pode escolher para o limiar e para o saldo mínimo?**

**Recomendado:** Limiar de 50% a 95%, de 5 em 5. Saldo mínimo: qualquer valor a partir de zero, digitado pelo dono. As referências mostram só 90% e US$ 5.

- Alternativas: qualquer percentual inteiro de 1 a 99; uma lista curta e fixa para os dois
**Escolhido:** O limiar de troca é de 90% por padrão e pode ser ajustado de 50% a 95%, em intervalos de 5 pontos percentuais. O dono pode digitar qualquer saldo mínimo em dólares a partir de zero.

**D11. Como o dono muda a ordem da Prioridade, e para quais contas?**

**Recomendado:** Arrastando as linhas em Limites por conta, com Mover para cima e Mover para baixo pelo teclado. A lista mostra todas as contas, inclusive pausadas e expiradas, para que a ordem e os limites delas possam ser preparados. A referência omite essas contas.

- Alternativas: uma janela separada para ordenar; listar só as contas que podem ser usadas agora
**Escolhido:** Na aba Distribuição, permitir reordenar somente com a estratégia Prioridade selecionada e o uso exclusivo inativo. Em Limites por conta, o dono pode arrastar e soltar as linhas ou usar Mover para cima e Mover para baixo pelo teclado. Mostrar todas as contas, inclusive as pausadas e as com login expirado, para configurar a prioridade e os limites sem torná-las elegíveis. Preservar a ordem da lista na aba Contas.

**D12. Como as contas já cadastradas recebem a modalidade quando a flag é ligada?**

**Recomendado:** O dono confirma Assinatura ou API para cada uma. Uma conta sem confirmação aparece na lista, mas não é escolhida, o que evita cobrança inesperada.

- Alternativas: tratar todas como assinaturas; detectar a modalidade e perguntar só em caso de dúvida
**Escolhido:** Ao ativar o Contas v2, identificar automaticamente se cada conta existente é assinatura ou API apenas quando o provedor fornecer dados confiáveis sobre a modalidade. Pedir confirmação ao dono somente em caso de dúvida. Manter as contas de modalidade incerta visíveis e fora da distribuição até a confirmação, para evitar cobranças de API por engano.

**D13. Uma conta de API pode ter uso exclusivo nas outras duas políticas?**

**Recomendado:** Não em Somente assinaturas, que nunca usa créditos de API. Em Assinaturas e API, sim, com a mesma confirmação da D9 da intenção.

- Alternativas: permitir em todas as políticas com a confirmação; dispensar a confirmação em Assinaturas e API
**Escolhido:** Não em Somente assinaturas, que nunca usa créditos de API. Em Assinaturas e API, sim, com a mesma confirmação da D9 da intenção
