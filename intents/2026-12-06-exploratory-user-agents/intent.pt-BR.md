---
item: 2026-12-06-exploratory-user-agents
issue: "eduardogalbiati/craftorio#377"
doc_stage: intent
status: draft
translation_of: intent.md
date: 2026-12-06
---

# Intenção: agentes exploratórios de usuário depois da entrega

## Problema

O SDLC do Craftorio termina quando a mudança entra na main, sai na release e é registrada. Ninguém usa a funcionalidade do jeito que uma pessoa vai usar antes que uma pessoa use.

Na noite de 06/12/2026, antes de uma demo ao vivo, o dono e o Claude fizeram esse passo à mão.

- **O teste.** Depois de cada etapa do roadmap, um subagente abriu o app no Windows (controlado por CDP). Ele usou as telas novas como uma pessoa usaria, comparou-as lado a lado com os frames de design aprovados, tirou prints e relatou o que estava errado.
- **O que ele achou.** Toda etapa teve achados que as checagens da própria fábrica tinham deixado passar: layouts longe dos frames, um botão que apagava sem aviso uma resposta digitada, um aviso com `{commit}` cru, um aceite que oferecia criar as mesmas issues duas vezes. Tudo virou issue (#362, #368, #369, #374, #375, #376) ou correção direta.
- **Isso vive fora do produto.** Roda com scripts de rascunho e num chat, e só porque havia alguém acordado para rodar.
- **Os achados nunca chegam ao lugar de problemas do próprio produto.** Monitor › Erros (#634) só lê fontes de produção (Sentry, logs, webhook).
- **Não é repetível.** Não há personas, nem agenda, nem ligação com o fim de um intent ou de uma release.

## Resultado proposto

- **Monitoria como último passo do SDLC.** Quando todas as issues de um intent forem entregues (e, se quiser, a cada release, periodicamente ou sob demanda), agentes exploratórios usam a funcionalidade entregue como usuários, sem travar nenhum trabalho.
- **Uma parte determinística e uma exploratória.**
  - Os caminhos roteirizados saem dos cenários da spec e dos frames aprovados.
  - Depois os agentes exploram além deles: casos de borda, outros idiomas, caminhos lentos, erros.
- **Achados com evidência, onde os problemas moram.** Cada achado vai para Monitor › Erros como fonte própria. Ele leva os passos, os prints (app vs frame), a severidade e o critério ou frame que quebra, e vira issue ou intent num clique.
- **Uma arena de usuários simulados.** Mais adiante, vários agentes com personas diferentes (quem usa pela primeira vez, quem usa muito, quem tem uma máquina lenta, outro idioma) usam o produto ao mesmo tempo, como a AI Arena já roda vários modelos.
- **Custo com limite.** Cada exploração tem orçamento e limite de tempo, mostrados antes de rodar.

## Usuários e sistemas afetados

- **O dono do produto:** lê os achados em Erros e decide o que vira trabalho.
- **Workflows:** um workflow exploratório novo, encadeado depois do registro de SDLC (sdlc-record) da última issue de um intent, ou rodado por uma release ou por agenda.
- **App:** Monitor › Erros (uma fonte nova e a visão das evidências), o card do intent (o passo "monitorado") e a Arena para o modo de vários usuários.
- **Engine:** um driver do app (CDP/Playwright, como o harness de E2E e o UI Reviewer já usam), personas e orçamentos.

## Restrições

- **Nunca trava a entrega.** Roda depois do merge ou da release; os achados são propostas, não portões.
- **Usa as mesmas referências da construção:** os frames aprovados, os cenários da spec e o idioma da interface.
- **Seguro por padrão.** Roda contra um projeto ou dados de ensaio ou sandbox, nunca contra os dados de produção de uma pessoa. Não faz merge, não faz release e não envia mensagens.
- **Sem evidência, não aconteceu.** Todo achado tem passos e prints; duplicatas de issues abertas são ligadas a elas, não reabertas.
- **Custo visível** antes de cada execução, e com teto.

## Perguntas em aberto

1. **Gatilho:** só no fim do intent, ou também a cada etapa do roadmap (como hoje), a cada release, numa agenda noturna?
2. **Driver:** reaproveitar o harness de E2E (Playwright/Electron) ou o driver CDP usado hoje? Como roda no Windows, no macOS e no Linux?
3. **Personas:** quem as define (o PO, a spec), e quantas por execução?
4. **Tela de Erros:** uma fonte "Agentes exploratórios" ou uma por persona/execução? Onde ficam os prints?
5. **Do achado ao trabalho:** uma issue por achado, ou o PO agrupa num intent?
6. **Arena:** o mesmo workflow da AI Arena com personas no lugar de modelos, ou um novo?

Relacionadas: #377 (épico), #634 (Monitor › Erros), a AI Arena (`fronts/plan/views/arena`), #144 (workflows), #292 (fluxo de SDLC).
