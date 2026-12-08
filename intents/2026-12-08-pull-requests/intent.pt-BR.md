---
item: 2026-12-08-pull-requests
issue: "eduardogalbiati/craftorio#493"
doc_stage: intent
status: draft
translation_of: intent.md
date: 2026-12-08
---

# Intent: pull requests com o Craftorio

## Problema

Os times revisam os pull requests uns dos outros à mão, e o Craftorio só revisa PRs que ele mesmo abriu ou que uma pessoa pede (#421). Quando um colega pede mudanças num PR do Craftorio, alguém precisa ler a revisão, pedir a correção e responder os comentários. Não existe um lugar no projeto para definir como os PRs se comportam (merge automático, a cada quanto tempo os checks são acompanhados, correção de conflitos).

## Resultado proposto

- **O Craftorio revisa PRs de colegas** quando pedido (um pedido de revisão ou uma label), com um gate antes de publicar a revisão, e aprova sozinho quando o que ele apontou é resolvido (#434).
- **O lado do autor responde revisões sozinho**: corrige o que foi pedido, responde com o commit, pede revisão de novo, dentro de um limite de rodadas (#435).
- **Uma seção Pull requests nas configurações do projeto**: merge automático, intervalo de acompanhamento dos checks, correção de conflitos (#436), com o merge automático podendo ser trocado por run e por etapa (#426).

## Perguntas em aberto

1. Quais mockups primeiro: o cartão do gate de revisão, a seção de configurações ou os estados da tela de PRs?
2. Limite de rodadas para responder revisões: por PR ou por revisor?

Relacionados: #421 (revisão de PRs de pessoas), o estudo da tela de PRs (`2026-12-01-prs-screen-design`), #493 (épico).
