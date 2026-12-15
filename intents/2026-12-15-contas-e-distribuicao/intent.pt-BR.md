---
item: 2026-12-15-contas-e-distribuicao
stage: intent
status: accepted
date: 2026-12-15
source: intent.md
approver: Eduardo Galbiati
---

# Intenção: Contas e distribuição de execuções

## Problema

O dono paga assinaturas de IA, mas o Craftório só passa para outra conta depois que uma bate no limite. A cota de uma conta pode renovar sem uso enquanto o trabalho se acumula em outra.

Como funciona hoje:

- **Ordem fixa**: Configurações › Agentes & CLIs aceita várias contas de Claude Code e Codex. Uma nova sessão sempre usa a primeira conta habilitada que não esteja no limite.
- **Paradas**: quando todas as contas do provedor estão no limite e não há fallback configurado, a execução espera a renovação.
- **Sem escolha sobre API**: uma conta é um nome e uma pasta de configuração. Nada indica se ela é assinatura ou API paga, nem quando a API pode ser usada.
- **Gasto misturado**: os orçamentos somam o custo real de API com o valor equivalente de API do uso das assinaturas. O dono não consegue limitar só o dinheiro cobrado de fato.

## Resultado proposto

O dono conecta assinaturas e contas de API, e a fábrica escolhe uma conta do provedor do agente para cada execução. O dono define como ela escolhe e quando pode gastar com API.

**Contas**

- **Uma só lista**: todas as contas de todos os provedores, sem vínculo com projeto. Cada uma mostra nome, logo, modalidade, login, consumo e quanto resta do total.
- **Gerenciar contas**: o dono pode renomear uma conta, ou removê-la depois de confirmar. A lista mantém uma ordem estável, e a prioridade só muda em Distribuição.
- **Estado claro**: a lista diferencia conta pausada, login perdido, cota esgotada, saldo protegido, teto de gasto e provedor indisponível. Um login expirado oferece Entrar no perfil correto.
- **Pausar uma conta**: a fábrica deixa de escolhê-la, e as execuções que já estão nela podem terminar. A configuração e o consumo registrado são preservados, e a renovação da cota não desfaz a pausa.
- **Retomar uma conta**: só o dono faz isso. O app reavalia o login, as cotas e o saldo antes que a conta possa ser escolhida.

**Como ela escolhe (estratégia)**

Toda estratégia escolhe só entre contas elegíveis: as que aceitam o modelo solicitado, têm login ativo, estão disponíveis e sem pausa, e respeitam as cotas, a política e os limites.

- **Prioridade**, o padrão: a primeira conta disponível na ordem definida pelo dono.
- **Alternada** (Beta): intercala as contas disponíveis a cada execução.
- **Inteligente** (Beta): equilibra o consumo e prioriza cotas próximas da renovação. Avalia em conjunto as janelas de cinco horas e semanal, a capacidade restante, os limites configurados, a fila e o consumo previsto, quando conhecido.
- **Proteções da Inteligente**: ela não sacrifica a semana para aproveitar cinco horas, não supõe renovação integral e não incentiva gasto de API porque um orçamento vai renovar. Sem dados suficientes, segue a Prioridade.
- **Limiar de troca**: começa em 90%, ajustável para todas as contas e para cada uma. A primeira janela aplicável a atingi-lo orienta a distribuição.
- **Reserva das assinaturas**: quando nenhuma assinatura compatível está abaixo do limiar, o uso vai até 100% somente se o dono tiver habilitado a reserva (D4).

**Quando pode usar API (política)**

- **Somente assinaturas**, o padrão de novas instalações: nunca usa créditos de API.
- **API como reserva**: usa API só quando as assinaturas utilizáveis se esgotam, incluindo a reserva delas, se o dono a habilitou.
- **Assinaturas e API**: distribui o trabalho entre ambas desde o início.

**Limites por conta**

- **Pré-paga**: mostra o saldo e protege um mínimo. Ao chegar ao mínimo, novas chamadas param até o dono recarregar ou ajustar o valor.
- **Pós-paga**: tetos diário, semanal e mensal em dólares, em qualquer combinação. Cada gasto entra em todos os períodos ativos, e o primeiro teto atingido bloqueia novas chamadas até que todos permitam.
- **Mudar um teto**: nunca zera o que foi gasto. Um teto abaixo do gasto atual bloqueia novas chamadas.
- **No limite**: só aquela conta deixa de receber novas chamadas. A fábrica procura outra elegível, exceto no uso exclusivo (D1), e espera a renovação se não houver nenhuma.
- **Orçamentos gerais**: valem junto com os limites por conta, para todos os agentes, dentro e fora das execuções.

**O que o dono vê**

- **Consumo das assinaturas**: as janelas reais de cinco horas e semanal, cada uma com início, fim, cota restante, tokens e modelos em ordem de consumo. A semana vigente abre primeiro. Uma conta sem limite semanal mostra só as cinco horas, quando isso estiver confirmado.
- **Consumo de API**: tokens, dólares e participação no gasto de hoje por modelo, com o uso e o teto de cada período ativo. O período com menor margem em dólares vem primeiro.
- **Gasto real com API**: mostrado separado do valor estimado das assinaturas.
- **Dados honestos**: primeiro os oficiais, depois estimativas identificadas, depois "desconhecido". Dado ausente ou desatualizado nunca aparece como zero nem ilimitado. A participação de um modelo nos tokens locais não é apresentada como cota do provedor, que pode incluir uso fora do Craftório.
- **Próxima execução**: com fila, o modelo, a conta prevista e o motivo, conferidos de novo no início. Sem fila, nenhuma previsão é mostrada.
- **Conta usada**: cada execução mostra em qual conta rodou, por que ela foi escolhida e cada troca com seu motivo.
- **Sem conta elegível**: o motivo e a próxima tentativa. Quando não há horário de renovação conhecido, o dono escolhe uma espera de 30 minutos, 1 hora ou 2 horas, e o app consulta de novo antes de liberar o trabalho.

**Uso exclusivo (D1)**

- **Uma conta para toda a fábrica**: até a renovação da janela de cinco horas, por cinco horas corridas, até a meia-noite ou até o dono encerrar. As outras contas não são pausadas.
- **Sempre visível**: Contas e Distribuição mostram a conta, o prazo, a estratégia suspensa e como sair. O consumo continua acessível.
- **Distribuição somente para leitura**: estratégia, ordem, limiar, reserva, política de API, saldos mínimos e tetos não podem mudar, nem por outra janela aberta.
- **Sem troca automática**: se a conta ficar indisponível, o trabalho aguarda. Ao encerrar, as regras anteriores voltam e são aplicadas ao consumo atual.

## Usuários e sistemas afetados

- **O dono**: conecta as contas e escolhe a estratégia, a política e os limites.
- **Todos os agentes que gastam**: os agentes de uma execução e os que trabalham fora dela, como o Oráculo, o Product Owner e o chat do Supervisor.
- **Configurações › Agentes & CLIs**: contas, login, ordem, estratégia e política.
- **Configurações › Orçamento e Uso**: limites por conta e gasto com API separado das assinaturas.
- **Execuções**: a escolha da conta, a passagem para outra, a espera pela renovação e o registro da execução.
- **Roadmap e vigia noturna**: ambos iniciam execuções sem o dono presente, por isso seguem os mesmos limites.
- **Provedores**: Claude Code e Codex. O Grok depende da D7.

## Restrições

- **Mesmo provedor**: a fábrica nunca passa de um provedor para outro por conta própria. Ela escolhe só entre contas do mesmo provedor.
- **Sem credenciais guardadas**: o Craftório não armazena chaves de API nem credenciais. O login é feito no terminal integrado, pelo mecanismo do próprio provedor ou por um gerenciador externo de segredos.
- **Perfis isolados**: cada conta tem o próprio perfil, e o login de uma nunca serve para outra.
- **Os limites sempre prevalecem**: toda estratégia e toda política respeitam os limites financeiros de cada conta.
- **Chamadas em andamento**: o limite bloqueia novas chamadas, então uma chamada já iniciada pode terminar um pouco acima dele.
- **O que continua**: os fluxos de trabalho, as aprovações humanas e a escolha manual do provedor e do modelo de cada agente.
- **Termos dos provedores**: o dono continua responsável por seguir os termos de cada provedor sobre o uso de mais de uma conta.

Premissa: os orçamentos atuais, diário, noturno e mensal, continuam valendo junto com os novos limites por conta.

Não verificado: se cada provedor permite que o app leia o saldo pré-pago. As assinaturas não têm API pública de uso, segundo a documentação do projeto (D3).

## Perguntas em aberto

**D1. O que significa o uso exclusivo de uma conta?**

**Recomendado:** O dono vincula um agente ou uma execução a uma conta. No limite dessa conta o trabalho espera e nunca passa para outra, porque o dono a escolheu de propósito.

- Alternativas: a conta fica reservada para um projeto; a conta é usada por uma execução de cada vez
**Escolhido:** O dono pode definir temporariamente uma única conta para toda a fábrica. A distribuição automática fica suspensa e sua configuração fica somente para leitura até a renovação da janela de cinco horas, por cinco horas corridas, até a meia-noite ou até o dono encerrar o uso exclusivo, conforme a duração escolhida. Se a conta atingir um limite, o trabalho aguarda. Ao encerrar o uso exclusivo, a configuração anterior é restaurada.

**D2. Qual política vale para quem já usa o Craftório?**

**Recomendado:** Manter o comportamento de hoje até o dono escolher uma política, e perguntar uma vez depois da atualização. Mudar para Somente assinaturas sem perguntar poderia parar uma instalação que já depende de API.

- Alternativas: mudar todos para Somente assinaturas; mudar só quem não tem conta de API
**Escolhido:** A nova gestão de contas e distribuição será desenvolvida como um módulo independente, Contas v2, protegido por uma feature flag. Com a flag desabilitada, o Craftório manterá integralmente o comportamento atual. Com ela habilitada, o novo módulo estará disponível para uso e validação. Flags separadas controlarão a disponibilidade das estratégias Alternada e Inteligente. A migração definitiva será definida após a estabilização do módulo.

**D3. O que acontece quando o app não consegue ler a cota ou o saldo restante de uma conta?**

**Recomendado:** Estimar pelo uso registrado neste computador e identificar o valor como estimativa. Nas contas pré-pagas, o dono informa o saldo e o app desconta o que gastar. Sem nenhum dado, a Inteligente segue a ordem da Prioridade.

- Alternativas: deixar fora da Inteligente as contas que não podem ser lidas; oferecer a Inteligente só para provedores que informam a cota
**Escolhido:** Priorizar os dados oficiais do provedor. Quando indisponíveis, apresentar uma estimativa claramente identificada, baseada no consumo registrado pelo Craftório. Quando não houver dados suficientes, indicar consumo desconhecido. A estratégia Inteligente poderá recorrer à Prioridade, preservando as proteções financeiras.

**D4. O que entra na configuração de reserva?**

**Recomendado:** Uma lista ordenada das contas de API permitidas como reserva, vazia até o dono preencher. Elas entram assim que as assinaturas compatíveis se esgotam, o que evita a parada sem gasto inesperado.

- Alternativas: esperar também um tempo definido pela renovação antes de usar API; perguntar ao dono a cada vez antes de usar API
**Escolhido:** Nenhuma conta terá classificação individual de Principal ou Reserva. A reserva das assinaturas corresponde à capacidade restante após o limiar de troca, definido inicialmente em 90%. O usuário poderá permitir que essa capacidade seja consumida até 100% quando todas as assinaturas compatíveis atingirem o limiar. A utilização de API como reserva será determinada pela política global de distribuição, respeitando os limites financeiros individuais.

**D5. Por quanto tempo uma execução fica na conta que recebeu?**

**Recomendado:** Durante toda a execução, uma conta por provedor, com troca só no limite. Assim o gasto fica fácil de acompanhar. Fora de uma execução, a escolha é feita a cada nova conversa.

- Alternativas: escolher de novo a cada sessão de agente; escolher de novo a cada etapa
**Escolhido:** Manter uma conta por provedor durante toda a execução. Trocar somente quando a conta atingir o limite. Se a conta se esgotar durante uma sessão, preservar o contexto por meio de um resumo e continuar em outra conta elegível, respeitando a política de distribuição. Fora de uma execução, escolher a conta a cada nova conversa.

**D6. Os fallbacks para outro provedor que o dono já configurou continuam valendo?**

**Recomendado:** Sim, como último recurso, depois de todas as contas elegíveis do mesmo provedor. Foi o dono quem escreveu essa lista, então a fábrica não está trocando de provedor por conta própria.

- Alternativas: desligá-los enquanto a escolha automática estiver ativa; perguntar ao dono antes de cada troca de provedor
**Escolhido:** A distribuição automática ocorre entre contas do mesmo provedor. Somente após esgotar todas as contas elegíveis desse provedor, o Craftório poderá trocar de provedor por meio de um fallback explicitamente configurado pelo usuário.

**D7. O Grok participa desta primeira versão?**

**Recomendado:** Com uma única conta, seus limites e seu gasto. Hoje o Craftório não tem uma pasta de configuração separada para o Grok, então não consegue isolar duas contas.

- Alternativas: deixar o Grok fora da primeira versão; segurar a entrega até o Grok aceitar várias contas
**Escolhido:** Manter uma única conta Grok na primeira versão, com seus limites e consumo visíveis. Deixar o suporte a múltiplas contas Grok para depois.

**D8. Quando uma assinatura atinge o limiar de troca e a reserva dela está desativada, o que acontece com a execução já em andamento?**

**Recomendado:** Tratar o limiar como o limite da conta. Nenhuma execução nova começa nela, e a chamada em curso termina. Antes da próxima chamada, a execução passa para outra conta elegível com um resumo (D5), ou espera se não houver nenhuma.

- Alternativas: bloquear só novas execuções e deixar a atual continuar na conta até 100%; deixar a execução atual terminar a etapa na conta e depois trocar ou esperar
**Escolhido:** Tratar o limiar como o limite da conta. Nenhuma execução nova começa nela, e a chamada em curso termina. Antes da próxima chamada, a execução passa para outra conta elegível com um resumo (D5), ou espera se não houver nenhuma

**D9. Com a política API como reserva, quando o dono pode ativar o uso exclusivo de uma conta de API?**

**Recomendado:** Só quando nenhuma assinatura do mesmo provedor puder ser usada, incluindo a reserva dela, se habilitada, e depois que o dono confirmar o gasto com API. A confirmação avisa que esse gasto continua mesmo se uma assinatura renovar antes do fim do uso exclusivo. O saldo mínimo e os tetos continuam valendo, e o trabalho espera quando um deles é atingido.

- Alternativas: permitir a qualquer momento, com a mesma confirmação e os mesmos limites; nunca permitir nesta política, e o dono precisa antes mudar para Assinaturas e API
**Escolhido:** Na política API como reserva, o dono pode ativar o uso exclusivo de uma conta de API a qualquer momento, após confirmar expressamente o gasto. A confirmação avisa que a cobrança pode continuar mesmo com assinaturas disponíveis ou renovadas durante o uso exclusivo. O saldo mínimo e os tetos de gasto continuam valendo.
