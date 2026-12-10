---
item: 2026-12-06-mockups-screen
source: intent.md (English)
stage: building
state_note: "Em construção. Saiu na v1.10.0: canvas primeiro, a gaveta do designer, o UI kit dentro da tela, congelar e vincular a uma spec (#343 a #346). Agora (dono, 10/12/2026): um mockup novo começa de uma issue ou de uma spec (#504) e o UI kit vem antes (#502). Fora do roadmap: fluxos de interação (#347), congelar na aprovação do plano (#349), os ajustes de layout (#368, #375). Design congelado em assets/issues/mockups-redesign/."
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

## Decisões

### D1 · O UI Kit como pré-requisito
- [ ] **A · Obrigatório para congelar, opcional para desenhar** (a proposta de 06/12, tela Ci)
  - **+** Um rascunho começa na hora.
  - **−** Telas desenhadas antes do kit não se parecem com o produto.
- [x] **B · Obrigatório para gerar qualquer tela de mockup, com a geração do kit visível antes** · decidido pelo dono (09/12)
  - **+** Toda tela já sai parecida com o produto.
  - **+** O kit deixa de ficar escondido como a segunda aba: a pessoa vê o kit sendo gerado e só então faz o mockup.
  - **−** O primeiro mockup espera a geração do kit.

> [!TIP]
> Construído na #502.

### D2 · Ícones no kit
- [x] **O conjunto de ícones do kit (#343) vale para todas as telas** · decidido pelo dono (09/12)
  - **+** A mesma ação tem o mesmo ícone em todo lugar.
  - **−** 62 arquivos do front desenham os próprios SVGs hoje e precisam mudar.

> [!TIP]
> Construído na #503, último passo do refactor do frontend (#482).

### D3 · Como a pessoa monta um fluxo (#347)
- [ ] **A · À mão, como no Figma: arrastar de um botão para outra tela**
  - **+** Conhecido de quem desenha.
  - **−** Lento com muitas telas.
- [x] **B com A · O designer gera um fluxo por jornada do spec vinculado; a pessoa ajusta à mão** · decidido pelo dono (09/12)
  - **+** A apresentação mostra as jornadas que o spec promete.
  - **+** O revisor de UI confere se cada jornada tem o seu fluxo.
  - **−** Um mockup sem spec monta os fluxos só à mão.
- [ ] **C · Uma lista de telas em ordem, sem áreas clicáveis**
  - **+** O mais barato.
  - **−** Vira um passador de slides, não uma interação.

> [!TIP]
> Registrado na #347, que continua fora do roadmap.

### D4 · De onde vem um mockup novo, e o vínculo com o spec
- [x] **Três cards grandes ao criar: mockup livre, a partir de um documento do SDLC (intent ou spec, já nasce vinculado) ou um texto importado; o vínculo aparece no mockup e no spec, e o spec ganha um botão "Criar mockup"** · decidido pelo dono (09/12)
  - **+** O vínculo é escolhido no começo, não escondido num menu depois.
  - **+** O mesmo modelo dos assistentes de configuração e de adicionar projeto.
  - **−** Um passo a mais antes da descrição.

> [!TIP]
> Construído na #504.
