---
item: 2026-12-05-sdlc-design-flow
issue: "eduardogalbiati/craftorio#292"
doc_stage: plan
status: accepted          # pelo product owner em 05/12/2026 (as decisões dele no épico #292)
author: Claude (sessão do Code), a partir dos pedidos do dono de 05/12/2026
approver: Eduardo Galbiati (product owner)
date: 2026-12-05
source: intent.md (English)
---

# Intent: o fluxo de design do SDLC

## Problem

Entre uma ideia e as issues que as runs constroem, três coisas escapam:

- **As specs perdem requisitos que ninguém perguntou.** A spec de workflows por intenção (05/12/2026) foi aprovada sem as configurações de workflow por projeto; nem o dono nem a sessão que a escreveu pensaram nelas até depois (o R14 dela). Nada entrevista o dono sobre os pontos que costumam ser esquecidos.
- **Os mockups não estão ligados.** A ferramenta de Mockups guarda as telas em `<workspace>/mockups/<projeto>/`, sem ligação com a spec nem com a issue. Os mockups da spec só são lidos de `docs/work/<item>/`, que não é mais onde a documentação do Craftorio fica (craftorio-docs `intents/`). Uma versão congelada só chega a uma run quando a run é iniciada pelo editor.
- **Não há uma etapa navegável antes da implementação real.** Em 04/12/2026, três sessões avulsas construíram as novas telas de Execuções, Releases e Configurações primeiro como telas LAB com dados falsos, navegáveis no app de verdade, e só depois ligaram a engine. Funcionou bem, mas nada no Craftorio torna isso uma etapa, e um projeto importado em geral não tem modo desenvolvedor nem lugar para essas telas.

## Proposed outcome

- **A spec entrevista o dono** (no estilo grill-me, como as boas práticas da Anthropic recomendam: AskUserQuestion sobre implementação, UI/UX, casos de borda e trade-offs) sobre uma lista de pontos esquecidos, antes da aprovação.
- **A spec propõe mockups** para as telas que acrescenta ou muda e os cria na ferramenta de Mockups; as versões congeladas ficam ligadas na spec e chegam sozinhas à issue e à run.
- **Do mockup congelado direto para um protótipo em código** (decidido pelo dono em 05/12/2026): a tela feita no código do produto com dados falsos, navegável no modo desenvolvedor, aprovada antes do backend. Sem etapa separada de protótipo clicável: hoje o código é barato.
- **Projetos importados passam por uma checagem de prontidão** (modo desenvolvedor, lugar para itens LAB, dados falsos, servidor de desenvolvimento); o Craftorio sugere o desenvolvimento que falta, e as etapas que dependem disso aparecem indisponíveis, com o motivo, até lá.

## Affected users and systems

- O dono e qualquer usuário do Craftorio que escreve specs e revisa telas.
- O write-doc (a etapa de spec), a ferramenta de Mockups, o Product Owner (issues a partir da spec), as runs de feature (o input `mockup`), a análise do projeto na importação.
- O código dos projetos importados (o desenvolvimento de prontidão).

## Constraints

- A entrevista nunca bloqueia uma spec que o dono queira aprovar.
- Os protótipos só aparecem no modo desenvolvedor do projeto.
- Nada é acrescentado ao código de um projeto importado sem uma issue que o dono aceite.

## Open questions

- **Q1.** Onde os protótipos aparecem no app de um projeto importado: um menu "Labs" com subitens, itens próprios no menu marcados como LAB, ou uma variante "Labs" dentro da própria tela (talvez escolhido por repositório).
- **Q2.** Que tipos de trabalho precisam de protótipo por padrão (uma tela nova sim; uma linha de configuração não?).
