---
item: 2026-12-06-documents-screens
source: intent.md (English)
stage: building
state_note: "Em construção. Saiu na v1.10.0: a lista de Documentos (#319) e o modelo C do editor (#325 a #329, #331 a #333). Agora (dono, 10/12/2026): o fluxo simples da ideia ao Roadmap, #566, #567 e #568. Ainda abertas e fora do roadmap: #262, #265, #320 a #322, a linha do tempo do histórico (#330), a spec propondo mockups (#334) e a #350. Design congelado em assets/issues/editor-redesign/."
---

# Intent: as telas de Documentos, da lista ao editor

## Problema

As telas de Documentos são por onde começa uma demonstração do Craftorio e onde acontece a maior parte das decisões de uma pessoa (intent, spec, plano, notas do revisor, sign-off). No ensaio da demo de 07/12/2026, no craftorio-demo, o dono achou as duas telas difíceis de ler e de usar.

**A lista de Documentos**
- Um item não tem nome: a linha mostra a data e palavras de etapa ("06/12/2026 · Plano ✓ · Design ✓ · Build").
- Uma etiqueta cobre o texto da linha, e uma ação aparece duas vezes.
- O painel Novo item fala em nomes de arquivo ("Começa por: intent.md (Plano)").
- Nada diz quais itens precisam da pessoa e quais estão em andamento.

**O editor**
- **Informação demais de uma vez:** sumário, documento, chat do writer, fila, mudanças e revisão em três colunas.
- **Responder uma decisão em aberto é indireto:** a pessoa seleciona o texto e pede ao writer, em vez de escolher uma opção.
- **A fila não mostra contexto:** cada pedido é uma linha solta ("sim", "siga o recomendado"), sem o trecho.
- **Revisar as mudanças do writer é um diff de git:** versões e hashes, markdown cru riscado palavra por palavra.
- **Enquanto uma run trabalha, a tela só diz "O writer está trabalhando":** primeiro rascunho, pedidos sendo aplicados, revisor lendo, merge e criação de issues (#320).
- **A nota do revisor é texto solto numa faixa âmbar,** e âmbar significa "espera você" no resto da tela.
- **Não dá para editar em português** (#321), e um Enviar desabilitado não diz por quê (#322).
- **Aceitar um plano cria as issues na hora,** sem dizer quais.
- **Um mockup precisa ser redigitado** na ferramenta de Mockups, embora o intent e a spec já definam a tela.

## Resultado proposto

**A lista de Documentos (aprovada, em construção na #319).** Uma coluna central:
- **Novo item no topo:** a ideia em palavras simples, um título sugerido, por onde começar (Intent, Spec ou Plano) e a estimativa.
- **Cartões dos itens embaixo**, cada um com:
  - título, uma linha de resumo e a data ou a release que o entregou;
  - uma trilha de cinco etapas (Intent, Spec, Plano, Construção, Entregue), colorida em feito, agentes trabalhando, espera você, falhou ou pulada;
  - uma etiqueta e uma linha de detalhe em palavras, e as ações do seu estado.
- **Filtros:** Precisa de você, Em andamento, Entregues, Parados.

![A lista de Documentos](../../assets/issues/documents-redesign/documentos-lista.png)

**O editor (modelo C, "Revisão por seções", escolhido pelo dono).**
- **Layout:**
  - uma lista das seções do documento à esquerda, com o estado de revisão de cada uma;
  - a seção escolhida à direita;
  - o writer como uma gaveta compacta embaixo, aberta só quando chamada;
  - uma janela fixa de desktop de 1440×900, em que cada painel rola por dentro.
- **C1 · Revisar as mudanças:**
  - uma mudança por vez, com o nome do pedido em palavras simples ("Nota do revisor · Restrições");
  - antes e depois como texto, com só as palavras trocadas destacadas;
  - "Está bom", "Desfazer" e "Pedir ajuste" em cada mudança;
  - uma visão do documento inteiro como no git;
  - o histórico como linha do tempo, da esquerda para a direita, numa gaveta embaixo.
- **C2 · Decisões em aberto como cartões de opção:**
  - "Recomendado" marcado e "Outro" com texto livre;
  - o foco passa para a próxima decisão depois de cada resposta;
  - "Aceitar todas as recomendações", e as respostas gravadas numa só passada do writer ("Gravar N decisões");
  - uma mudança que só registra a opção escolhida entra já revisada.
- **C3 · Pedir ao writer:**
  - selecionar um trecho, depois "Aplicar agora" ou "Fila";
  - cada pedido na fila mostra a seção e o trecho;
  - fechar um painel aberto por cima de outro volta ao estado anterior.
- **C4 · Enquanto a run trabalha:**
  - um estado próprio para cada momento, com o tempo decorrido e a duração de costume;
  - dá para anotar pedidos na fila enquanto o revisor lê;
  - todo controle desabilitado diz por quê.
- **C5 · O veredito do revisor e o sign-off:**
  - a nota como elemento próprio, colorida pela qualidade, com um veredito em palavras;
  - as notas abertas aparecem à parte, presas às seções, com Aplicar, Editar e Descartar;
  - num plano, as issues que o aceite vai criar aparecem antes do clique ("Aceitar o plano e criar 3 issues"), com o idioma escolhido ali mesmo.
- **C6 · O idioma é transparente:**
  - o documento aparece no idioma da pessoa, uma preferência definida uma vez;
  - o outro idioma acompanha sem a pessoa ver;
  - o original fica só num menu discreto.
- **C7 · Começar um intent com entrevista:** uma pergunta por cartão, com opções, antes de o rascunho ser escrito.
- **C8 · Mockups a partir da spec:**
  - a seção "Telas e mockups" da spec propõe o mockup da tela, com o prompt montado a partir do intent e dos requisitos;
  - o sign-off congela o mockup, e o plano, as issues e a run levam o mockup junto.
- **Em todas as partes:**
  - o próximo passo da pessoa é sempre um único botão cheio, no mesmo lugar;
  - os componentes são os do UI kit do Craftorio.

## Usuários e sistemas afetados

- **Usuários:** todo mundo que escreve e aprova itens de trabalho: primeiro o dono, e as pessoas de produto que revisam intents e specs com ele.
- **Telas:** Planejar & Projetar › Documentos (`fronts/plan/views/docs/`), a ferramenta de Mockups (C8), o Roadmap (o mockup congelado chegando a uma run).
- **Engine:** write-doc (a entrevista, as decisões gravadas numa passada, o progresso da run para o editor), sdlc-record, o criador de issues (a prévia das issues), o passo de revisão (nota e notas).
- **Iniciativas relacionadas:**
  - [2026-12-05-sdlc-design-flow](../2026-12-05-sdlc-design-flow/intent.pt-BR.md): a entrevista, mockups na spec (#294) e o mockup congelado chegando à run (#295);
  - [2026-12-06-inbox](../2026-12-06-inbox/intent.pt-BR.md): onde o trabalho começa, antes de existir um intent.

## Restrições

- **Decisões do dono (06/12/2026):**
  - o desenho da lista como aprovado;
  - o modelo C do editor, desenhado por partes e validado pelo dono;
  - as cores da nota pela qualidade, não âmbar;
  - o idioma como preferência discreta, nunca uma preocupação de sincronia;
  - decisões gravadas numa só passada do writer;
  - o próximo passo sempre no mesmo lugar;
  - as correções #320 a #322 do editor incluídas no redesenho;
  - o design montado inteiro antes, depois dividido em issues para ver quanto sai antes da demo.
- **Nada se perde:**
  - documentos em outro repositório (#302) e documentos só locais (#304) continuam funcionando;
  - todos os campos dos painéis de hoje continuam acessíveis;
  - selecionar um trecho e pedir ao writer continua existindo.
- **Só dados reais:** cada estado vem do que o engine sabe; um estado que ele não consegue dizer fica de fora, nunca é inventado.
- **i18n:** as telas em inglês e pt-BR; os documentos em inglês com a tradução pt-BR.

## Questões em aberto

1. ~~**Divisão em issues.**~~ Respondida pelo dono (06/12/2026): #325 layout (fecha #321 e #322), #326 mudanças uma por vez, #327 cartões de decisão, #328 gaveta do writer e momentos da run (fecha #320), #329 veredito do revisor, #331 sign-off do plano, #333 entrevista, #332 idioma, #334 mockups a partir da spec, nessa ordem no roadmap; só a linha do tempo do histórico (#330) espera.
2. **O lugar da entrevista.** Começar um intent com entrevista (C7, #333) responde à questão 1 do intent do Inbox. A conversa do Inbox passa para a mesma entrevista?
3. ~~**A prévia das issues no sign-off de um plano.**~~ Aberta como #331, com o acréscimo do dono no ensaio: o sign-off também liga o épico e coloca as issues no roadmap.
