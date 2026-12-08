---
item: 2026-12-08-night-report
issue: "eduardogalbiati/craftorio#449"
doc_stage: intent
status: draft             # aguardando o aceite do product owner
author: Claude (sessão do Code), a partir da ideia do dono em 2026-12-08
approver: Eduardo Galbiati (product owner)
date: 2026-12-08
source: intent.md (English)
stage: intent
stage_guess: false
visibility: public
kind: feature
issues:
  - eduardogalbiati/craftorio#449
prs: []
release: null
roadmap: null
state_note: "Aberto pelo dono em 2026-12-08, depois que um usuário externo escreveu à mão o relatório da manhã da sua primeira noite com o Craftorio; o problema primeiro, a solução fica para a spec."
---

# Intent: o relatório da manhã de uma noite de trabalho

## Problema

O Craftorio já trabalha a noite toda: o roadmap roda, os PRs são mergeados sozinhos quando o CI fica verde, e a Vigília noturna decide o que pode ser feito sem perguntar. O que ele não faz é **contar a alguém, de manhã, o que aconteceu**.

Em 2026-12-08, um usuário externo rodou o roadmap da empresa dele durante a noite pela primeira vez. Para mostrar o resultado ao time e ao chefe, ele **escreveu o relatório à mão**, juntando dados de três lugares:

- **O que foi entregue:** os itens de trabalho fechados (cards do Jira, no caso dele), cada um com o PR, a issue, o que mudou e o resultado do CI; os refactors feitos sem card.
- **O que ainda está rodando** e **o que depende de alguém:** migrations a aplicar, PRs a rebasear ou redirecionar, issues esperando PRs abertos, decisões de produto.
- **Quanto custou:** custo do período, tokens por tipo e por modelo, execuções, turnos de agente, custo por item entregue, tokens por workflow.
- **O que deu errado no próprio Craftorio:** os problemas que ele reportou e a situação de cada um.

Esse relatório foi o melhor artefato da noite: o dono o transformou numa apresentação para a empresa do usuário em menos de uma hora. Mas hoje ele só existe se alguém o montar, os dados ficam espalhados pelas telas de Execuções, Uso, Roadmap e PRs e pela plataforma, e nada amarra tudo à "noite" como uma unidade.

## Resultado proposto

- **Um relatório por noite (ou por sessão de trabalho sem supervisão).** Quando a Vigília noturna termina, ou quando a pessoa diz "terminei a noite, quero meu relatório" (um botão, o Oráculo ou o canal de controle externo), o Craftorio monta o relatório das execuções daquele período.
- **Feito com o que o Craftorio já sabe, determinístico primeiro.** Execuções e resultados, as issues e PRs fechados (com links), merges, resultados do CI, gates ainda esperando, itens que falharam ou foram pulados e por quê, custo e tokens por modelo e por workflow, problemas escalados pelo supervisor. Um modelo só escreve o resumo curto do topo, seguindo as regras de escrita para pessoas (#432).
- **O que depende de alguém, como checklist.** Gates esperando, PRs que precisam de rebase, migrations ou passos de deploy anotados pelas execuções, decisões de produto, cada um com o link para agir.
- **Uma aba de Relatórios.** Todo relatório fica guardado e listado (por data, projeto e período) e abre como uma página feita para ler e compartilhar: os números primeiro, depois o que foi entregue, o que está rodando, o que depende de alguém, o custo e os problemas.
- **Compartilhável.** Exporta como documento (Markdown/PDF) ou link para quem não usa o Craftorio, sem segredos nem caminhos locais; opcionalmente com os ids do rastreador externo (Jira, GitLab) de onde vieram as issues.

## Usuários e sistemas afetados

- **Quem deixou a fábrica rodando:** lê o relatório de manhã e age a partir do checklist.
- **O time e os gestores:** recebem o relatório compartilhado, sem precisar abrir o Craftorio.
- **App:** uma tela de Relatórios (lista e visualização), uma entrada no fim da Vigília noturna e no Oráculo; a notificação de fim da noite leva ao relatório.
- **Engine:** coleta das execuções, issues, PRs, gates e uso do período (a tela Uso já tem custo por modelo e por dia); o passo do resumo; a exportação.

## Restrições

- **Os números vêm dos registros, nunca de um modelo.** Toda contagem, custo e link do relatório é lido das execuções, da plataforma e do Uso; o modelo escreve palavras, não números.
- **Honesto sobre falhas.** Itens que falharam ou foram pulados, e os motivos, entram no relatório, não só os sucessos.
- **Sem segredos nem caminhos privados** num relatório compartilhado; a pessoa vê o que será compartilhado antes de compartilhar.
- **Barato.** A parte determinística não gasta tokens; o resumo é um turno curto, com o custo mostrado.
- **Funciona sem a Vigília noturna.** Um relatório de "desde hoje de manhã" ou "desta etapa do roadmap" usa o mesmo montador.

## Questões em aberto

1. **Período:** só a janela da Vigília noturna, ou qualquer período que a pessoa escolher (desde o último relatório, uma etapa, um dia)?
2. **Rastreadores externos:** mostrar desde já os ids do Jira/GitLab de onde vieram as issues, ou depois?
3. **Compartilhamento:** um arquivo que a pessoa envia, um link público, ou os dois? Onde fica hospedado o link?
4. **Comparação de custo:** o relatório deve comparar o custo com uma referência definida pela pessoa (por exemplo, o custo de um dia de desenvolvedor)?
5. **Problemas do próprio Craftorio:** listar as issues que a execução abriu contra o Craftorio (como o usuário fez à mão), ou manter o relatório só sobre o projeto da pessoa?
6. **Agendamento:** enviar o relatório automaticamente num horário fixo (por exemplo, 07:00), mesmo com a Vigília noturna ainda ligada?

Relacionados: a Vigília noturna (`fronts/ai/views/nightwatch/`), a tela Uso, #432 (regras de escrita), #438 (gates), #422 / #439 (merge automático), #144 (workflows).
