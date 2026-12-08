---
item: 2026-12-08-menu-reorganisation
issue: "eduardogalbiati/craftorio#478"
doc_stage: intent
status: draft
translation_of: intent.md
date: 2026-12-08
---

# Intent: reorganizar o menu e as configurações

## Problema

O app cresceu uma tela por vez e cada uma ganhou sua entrada no menu ou sua seção de configuração: Início, Projetos, Backlog, Roadmap, Runs, PRs, Releases, Workflows, Builder, Agentes, Skills, Uso, Vigília noturna, Oráculo, Arena, Duo, Inbox, Documentos, Mockups, Discovery, Analytics, Erros, Sessões, Artefatos, Configurações e Configurações do projeto. Vêm mais por aí (Conectores, configuração da Documentação, uma aba Testes). Achar uma tela exige varrer uma lista longa, coisas relacionadas ficam longe umas das outras, e a configuração se divide entre app e projeto sem uma regra.

**O projeto atual é ambíguo (dono, 08/12).** Um projeto é escolhido lá em cima e telas como o Roadmap seguem ele, mas abrir outro projeto pela tela Projetos mostra as configurações desse outro enquanto o topo continua dizendo o primeiro: você está "em" um projeto olhando a configuração de outro. A reorganização do menu precisa dar uma noção única e clara de projeto atual. O dono já se incomoda, e piora a cada funcionalidade.

## Resultado proposto

- Um menu agrupado pelo que as pessoas fazem (por exemplo, seguindo o SDLC: planejar, construir, entregar, operar), com as telas do dia a dia a um clique e o resto um nível abaixo.
- Uma regra clara do que é configuração do app e do que é do projeto, com conectores e documentação num lugar previsível.
- Sem quebrar links diretos, notificações ou seletores de E2E no caminho.

## Como vamos saber

Menos entradas no primeiro nível; as pessoas acham uma tela pelo nome sem varrer a lista; funcionalidades novas entram num grupo existente em vez de uma entrada nova.

## Perguntas em aberto

1. Agrupar por etapa do SDLC, por papel (produto, engenharia) ou por frequência de uso?
2. As telas de projeto vão para dentro do projeto, deixando o menu do app só para o que cruza projetos?

Relacionados: #478 (épico), #468 (Conectores), #477 (tela de Documentação), #454 (aba Testes).
