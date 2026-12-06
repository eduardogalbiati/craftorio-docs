---
item: 2026-12-06-inbox
source: intent.md (English)
stage: intent
state_note: "intent e mockups aceitos em 06/12/2026; próximo: a spec (com a entrevista de 2026-12-05-sdlc-design-flow), depois as issues. A #311 foi reformulada para seguir este intent; a #312 continua como foi aberta."
---

# Intent: o Inbox, onde o trabalho começa

## Problema

O Craftorio não tem um bom lugar onde um trabalho começa, e decide no lugar errado quanta documentação esse trabalho recebe.

- **O modelo de trabalho é escolhido por projeto, uma vez só.** O passo 3 do wizard grava o `workModel` (light, standard, full; `packages/shared/onboarding-model.js`), e nada no engine lê esse valor. O que decide de fato é um intent listar a issue: aí a run encadeia o `sdlc-record` (`packages/shared/chain-model.js`, `defaultThen`). Um projeto tem trabalho pequeno e grande ao mesmo tempo; uma escolha única obriga a burocracia para um erro de digitação ou a nenhuma estrutura para uma tela nova.
- **O local dos documentos é perguntado antes de alguém saber se haverá documentos.** O passo 1 do wizard pergunta onde ficam os documentos (#304), mesmo num projeto que só vai usar issues.
- **O Inbox é uma caixa de captura.** Hoje ele tem um título e uma caixa de texto, uma lista de cards e as ações de triagem (aceitar, mesclar, descartar), além da importação de backlog (`fronts/plan/views/inbox/`). Ele não ajuda a decidir o que uma ideia deve virar, não encontra o que já existe e não lembra como o dono gosta de trabalhar.
- **A documentação só funciona para intents.** Um trabalho que é só uma issue não deixa registro na tela Documents nem no portal.

## Resultado proposto

O Inbox vira o ponto de entrada principal de um projeto: uma conversa com um agente especialista em documentação que transforma o que o usuário escreve no tipo certo de trabalho.

- **A trilha é escolhida por item, não por projeto.** Cada ideia escolhe uma das opções: *Só uma issue* (a issue, depois o workflow do tipo dela); *AI SDLC (Anthropic)*: intent, entrevista, spec com mockups, plan e issues, seguindo o [playbook de SDLC AI-native da Anthropic](https://claude.com/resources/articles/the-ai-native-sdlc-playbook); *Anexar a uma iniciativa*; *Spec-driven (SDD)*, desabilitada, "Not ready yet" (o dono ainda não decidiu construir).
- **Uma recomendação, de um agente com memória persistente.** O especialista em documentação lê a ideia, o código e os itens do projeto, dá a cada ideia tipo, complexidade, áreas e se toca uma tela, encontra duplicatas e recomenda uma trilha com o motivo. Sem regras fixas: ele aprende as preferências do dono pelas escolhas dele ("telas novas começam com intent", "bugs vão direto para fix"), mostra essas preferências e deixa o dono corrigir ou apagar qualquer linha.
- **Perguntas de múltipla escolha, como no Claude.** O agente faz uma pergunta por vez, com opções, uma recomendada, um campo livre "something else", teclas 1/2/3 e Esc para pular. Nada é criado até o dono escolher uma opção; "Keep as idea" deixa a ideia sem decisão.
- **Uma conversa por ideia, não uma thread infinita.** O composer sempre começa uma conversa nova; uma mensagem com duas ideias vira duas. Uma conversa decidida sai do Inbox e passa a viver no item que ela virou (a issue ou o intent), então o Inbox guarda só o que está em aberto. O agente leva a memória de uma conversa para outra, não as transcrições.
- **Um painel lateral de tamanho fixo.** Uma barra de ícones troca o painel entre Conversas, O que eu lembro, Iniciativas e os ajustes do Inbox. Conversas mostra tudo que espera o dono, as últimas 5 ideias e as últimas 7 decisões; "All conversations and items" abre uma gaveta com busca, filtros e o histórico agrupado por iniciativa, ou pela label de área no trabalho só de issues.
- **O local dos documentos é perguntado quando é preciso pela primeira vez.** Na primeira vez que alguém começa um intent no projeto, o agente pergunta onde ficam os documentos; o passo 1 do wizard deixa de perguntar.
- **Documentação para as duas trilhas.** Um item só de issue registra as runs como comentários na issue e chega a Released com a release dele; um intent registra no local dos documentos, como hoje. A tela Documents e o portal mostram os dois com os mesmos estágios.

### Mockups (aceitos pelo dono em 06/12/2026)

**A · A entrada.** O usuário escreve; o agente separa a mensagem em ideias, aponta uma issue que já existe para uma delas e pergunta como começar a outra.

![Entrada do Inbox](images/inbox-a-entry.png)

**B · A entrevista da trilha intent.** Uma pergunta por vez, aqui de escolha múltipla; o rascunho do intent se escreve à direita.

![Entrevista no Inbox](images/inbox-b-interview.png)

**C · A gaveta do histórico.** Todas as conversas do projeto, com busca, agrupadas por iniciativa ou por área.

![Histórico do Inbox](images/inbox-c-history.png)

## Usuários e sistemas afetados

- **Usuários:** todo mundo que adiciona trabalho a um projeto: primeiro o dono, depois um time.
- **Telas:** o Inbox (`fronts/plan/views/inbox/`), os passos 1 e 3 do wizard e as Configurações do projeto (o modelo de trabalho e o local dos documentos), a tela Documents e o portal (itens só de issue).
- **Engine:** um agente especialista em documentação com memória por projeto; o encadeamento depois de uma run de Code & Build (`sdlc-record`) e depois de uma release (`sdlc-release`, #312); o registro da run na issue; a triagem (`complexity:n`, `impact:n`, `area:*`, #277).
- **Iniciativas relacionadas:** [2026-12-05-sdlc-design-flow](../2026-12-05-sdlc-design-flow/intent.pt-BR.md) cobre o que vem depois da escolha de um intent (entrevista, spec, mockups, protótipo, issues); este intent cobre o que vem antes.

## Restrições

- **Decisões do dono (06/12/2026):** o Inbox é por projeto; a recomendação vem de um agente especialista em documentação com memória persistente, não de regras; as preferências do projeto ficam registradas; as trilhas se chamam Só uma issue, AI SDLC (Anthropic) com um link pequeno para o playbook, e SDD desabilitado com "Not ready yet".
- **Nada é criado sem uma escolha:** nenhuma issue, intent ou comentário antes de o dono escolher uma opção.
- **A memória é visível e editável:** toda preferência lembrada pode ser corrigida ou apagada.
- **Os projetos existentes continuam funcionando:** um `workModel` salvo vira a trilha preferida do projeto; a importação de backlog e os cards atuais do Inbox passam a ser ideias.
- **O custo aparece:** o agente roda a cada mensagem; o modelo dele e o custo por conversa seguem Configurações › Agentes e ficam visíveis.
- **i18n:** a tela em inglês e pt-BR; os documentos em inglês com a tradução pt-BR.

## Questões em aberto

1. **O lugar da entrevista.** O mockup B entrevista antes de o intent ser escrito; a D1 do design flow coloca a entrevista na etapa de spec do write-doc. Uma entrevista só, que começa no Inbox e continua na spec, ou duas?
2. **Eventos no Inbox.** Só o que o usuário escreve, ou também o que vem de fora (um gate esperando, uma run que falhou, um comentário de review)?
3. **Onde mora a memória.** Por projeto no workspace, no local dos documentos, ou nos dois (um arquivo legível que o dono pode editar à mão)?
4. **Registros de itens só de issue.** Um comentário por run pode poluir issues longas; um comentário só, atualizado no lugar?
5. **SDD.** Fica como opção desabilitada até o dono decidir; o que faria valer a pena construir (uma trilha spec → tarefas mais leve que o AI SDLC)?
