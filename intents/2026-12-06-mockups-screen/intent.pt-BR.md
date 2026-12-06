---
item: 2026-12-06-mockups-screen
source: intent.md (English)
stage: building
state_note: "Proposta C aprovada pelo dono (06/12/2026) e dividida nas issues #343 a #347; a #343 a #346 vão ao lado das etapas K a N do editor; os fluxos de interação (#347) esperam. Design congelado em assets/issues/mockups-redesign/."
---

# Intent: a tela de Mockups, com o mockup em primeiro lugar

## Problema

A tela de Mockups (Planejar & Projetar › Mockups) é onde a pessoa vê e ajusta uma tela antes de uma run construí-la. No ensaio da demo de 07/12/2026, no craftorio-demo, o dono a chamou de "tenebrosa":

- **Um cabeçalho com uns 15 controles em duas linhas:** a versão, três caixas de status em letra de código (lint, axe, Storybook), variantes, comparar, interagir, o tamanho da tela, revisar, um compartilhar desabilitado, uma linha da revisão de segurança e o botão da run. O nome do mockup aparece cortado ("resum…").
- **O mockup fica cortado à direita** em 1440 px; a página rola para o lado.
- **O chat do designer é uma coluna longa** com uma linha de custo em cima; versões e fluxos são linhas acima dele.
- **Não dá para ver o mockup inteiro**, e não há ícones dizendo o que cada botão faz.
- **Um projeto sem UI kit** consegue desenhar e congelar um mockup que não corresponde a nenhum componente real.
- **Um mockup feito aqui não entra numa spec**; só o caminho contrário está planejado (#334).

## Resultado proposto

**Proposta C, "o modelo do editor", escolhida pelo dono:** a mesma estrutura do editor de Documentos (#325).

- **O mockup em primeiro lugar (#343):**
  - desenhado no tamanho real (Desktop 1440, Tablet 768, Phone 390) e escalado para caber, nunca cortado; zoom "Caber", 100%, 50%;
  - uma barra flutuante sobre o mockup, como no Figma: Desenhar | Interagir, tamanho da tela, zoom, Foco;
  - um cabeçalho fino com o nome, a variante, a versão e um indicador de saúde ("1 problema");
  - o modo foco (F) esconde tudo menos "Sair do foco";
  - ícones em todos os botões, um conjunto que entra no kit do Craftorio.
- **Um próximo passo, sempre no canto inferior direito:** Revisar esta tela → Congelar → Preparar as issues / Iniciar uma run; nunca duplicado. O menu "Mais" reúne exportar, Discovery, o vínculo com o documento, issues e compartilhar, e cada item desabilitado diz por quê.
- **O designer numa gaveta (#344):** fechada por padrão; uma barra de seleção sobre o mockup (Pedir ao designer, Vincular a uma tela, Promover ao kit); os momentos do desenho com o tempo decorrido e o de costume; uma fila; falhas em palavras, mantendo a versão anterior; versões e variantes numa faixa.
- **O UI kit dentro da tela (#345):** um projeto sem kit recebe primeiro "Gerar o UI kit do projeto"; um rascunho sem kit pode ser desenhado, mas não congelado; uma gaveta Kit com os componentes usados, os novos para promover e a saúde do kit.
- **Congelar e vincular (#346):** congelar oferece as issues, nunca as impõe; Mais › "Vincular a um documento" coloca o mockup numa tela de uma spec (ou num intent como referência), com o vínculo atual mostrado no menu; uma spec já aceita recebe o vínculo como mudança para revisar.

![Proposta C](../../assets/issues/mockups-redesign/Ca.dc.html)

## Usuários e sistemas afetados

- **Usuários:** quem desenha telas antes de uma run: primeiro o dono, e as pessoas de produto que revisam mockups com ele.
- **Telas:** Planejar & Projetar › Mockups (`fronts/plan/views/mockups/`), a seção "Telas e mockups" da spec (#334).
- **Engine:** a geração do kit (`mockups:build-kit`), o congelamento, a criação de issues a partir de um mockup congelado, os momentos da run do designer.
- **Iniciativas relacionadas:** [2026-12-06-documents-screens](../2026-12-06-documents-screens/intent.pt-BR.md) (a mesma estrutura e os mesmos princípios), [2026-12-05-sdlc-design-flow](../2026-12-05-sdlc-design-flow/intent.pt-BR.md) (mockups na spec, #294; o mockup congelado chegando à run, #295).

## Restrições

- **Decisões do dono (06/12/2026):**
  - a proposta C, o modelo do editor;
  - comandos flutuantes sobre o mockup no lugar de um cabeçalho cheio de botões;
  - um jeito de esconder tudo e ver o mockup inteiro;
  - ícones nos botões;
  - o UI kit é obrigatório para congelar, não para abrir ou desenhar (recomendação mostrada na tela Ci para ele confirmar);
  - um mockup pode ser vinculado a um documento;
  - os fluxos de interação encadeando telas esperam (#347).
- **Nada se perde:** toda ação do cabeçalho e da coluna direita de hoje continua acessível (variantes, comparar, versões, fluxos, exportar, Discovery, excluir).
- **Só dados reais:** cada estado vem do que o engine sabe; um estado que ele não consegue dizer fica de fora.
- **i18n:** a tela em inglês e pt-BR.

## Questões em aberto

1. **O kit como pré-requisito.** Confirmar: obrigatório para congelar, opcional para desenhar (tela Ci).
2. **Ícones no kit.** O kit do Craftorio não tem conjunto de ícones; a #343 cria um. Ele substitui os ícones que as outras telas usam hoje?
3. **Fluxos.** Como a pessoa cria um fluxo, antes de a #347 ser construída.
