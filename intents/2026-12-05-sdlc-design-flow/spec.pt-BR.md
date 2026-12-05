---
item: 2026-12-05-sdlc-design-flow
issue: "eduardogalbiati/craftorio#292"
doc_stage: design
status: draft             # escrita em 05/12/2026 a partir das decisões do dono; Q1 (onde ficam) em aberto; aguardando a aprovação do product owner
intent: intent.md (accepted)
author: Claude (sessão do Code)
approver: Eduardo Galbiati (product owner)
date: 2026-12-05
source: spec.md (English)
---

# Spec: o fluxo de design do SDLC

## Flow

```mermaid
flowchart LR
  A[1 · Intent<br/>o problema e o resultado] --> B[2 · Entrevista<br/>pontos esquecidos, uma pergunta por vez]
  B --> C[3 · Spec<br/>requisitos e decisões]
  C --> D[4 · Mockups<br/>feitos na ferramenta de Mockups, congelados]
  D --> E[5 · Protótipo em código<br/>tela LAB com dados falsos]
  E --> F[6 · Issues<br/>com o mockup e a branch do protótipo]
  F -.-> G[7 · Runs<br/>backend real, o LAB removido]
```

As etapas 4 e 5 valem para telas; uma mudança sem tela vai da spec direto para as issues. A etapa 5 é opcional por tela (Q2).

## Requirements

**R1. A entrevista da spec.** Antes de uma spec ser oferecida para aprovação, o write-doc entrevista o dono uma pergunta por vez, com uma opção recomendada em cada, seguindo as decisões como uma árvore e respondendo pelo código e pelos documentos quando dá. Termina quando a lista (R2) está coberta ou o dono diz "chega"; nunca bloqueia uma aprovação (#293).

**R2. A lista de pontos esquecidos.** A entrevista sempre cobre, cada um respondido ou escrito como fora do escopo: configurações e onde são editadas; padrões na importação e no onboarding; migração de projetos e dados existentes; telas e seus estados (vazio, erro, carregando, muitos itens); modos local, remoto e fork; permissões; i18n (en e pt-BR); efeitos em release, versão e changelog; documentação; cobertura E2E; custo e limites. Cada resposta vira um requisito, uma decisão ou uma linha de "fora do escopo"; a transcrição fica ao lado da spec (#293).

**R3. Mockups propostos e feitos.** Quando um requisito acrescenta ou muda uma tela, o escritor propõe o mockup e, aceito (com a estimativa antes), o cria na ferramenta de Mockups do projeto a partir de uma referência (a captura da tela atual ou um esboço) com o kit do projeto; o dono itera no editor e congela (#294).

**R4. Mockups ligados.** A imagem e o HTML da versão congelada vão para a pasta do item no local da documentação (`mockups/`, `images/`); o requisito os mostra, com a captura de hoje ao lado, e cita `mockup: <tela>@<commit>` (#294).

**R5. Os mockups chegam à run.** O Product Owner e as runs acham os mockups da spec no local da documentação (o `docs/work` do próprio projeto ou a pasta de outro repositório); uma issue criada a partir da spec cita os mockups por um link legível e a versão congelada; um item do roadmap roda com o input `mockup` do feature preenchido a partir dela (#295).

**R6. O protótipo em código.** A partir de um mockup congelado, uma run de protótipo constrói a tela no código do produto como uma tela LAB com dados falsos (componentes reais, navegação, interações, sem backend), visível só no modo desenvolvedor; o dono navega e pede mudanças no portão da run; aprovado, a branch dele é onde começa a issue que implementa o backend, e o item LAB sai quando a tela real substitui a antiga (#296).

**R7. Prontidão de projetos importados para protótipos.** Para um projeto importado, o Craftorio informa se ele comporta protótipos em código (modo desenvolvedor ou feature flags, um lugar para itens LAB, fontes de dados falsos, um servidor de desenvolvimento), com a evidência; quando falta algo, "Preparar para protótipos" cria a issue que acrescenta as peças na stack do próprio projeto; até lá, a etapa de protótipo e tudo o que precisa de modo desenvolvedor aparecem indisponíveis, com o motivo. O Craftorio aparece como pronto (#298).

**R8. O fluxo por escrito.** As etapas, as suas saídas e quais são obrigatórias por tipo de trabalho vão para o `CONVENTIONS.md` do craftorio-docs e para a ajuda da tela de Documentos, depois de uma revisão com o dono (#297).

## Lista de pontos esquecidos aplicada a esta spec

| Ponto | Resposta |
|---|---|
| Configurações | onde ficam os protótipos, por projeto (R7, Q1); a entrevista não precisa de nenhuma |
| Padrões na importação | prontidão checada na importação (R7) |
| Migração | specs existentes mantêm os seus mockups; `docs/work` continua lido (R5) |
| Estados de tela | o estado indisponível com o motivo (R7); o portão do protótipo (R6) |
| Modos | protótipos em Local e Remote; a issue de prontidão segue o modo do projeto |
| Permissões | nada entra num projeto importado sem uma issue aceita |
| i18n | a entrevista e a lista no idioma do dono; documentos en + pt-BR |
| Release e changelog | protótipos nunca são entregues: itens LAB só no modo desenvolvedor, removidos na substituição |
| Documentação | R8 |
| E2E | um protótipo não tem E2E; a tela real tem (#271) |
| Custo | mockups e protótipos mostram uma estimativa antes (R3, R6) |

## Decisions

| Requisito | Decisões |
|---|---|
| R1, R2 | D1 |
| R3, R4 | D2 |
| R6 | D3 |
| R7 | D4, D5 |

### D1 · Onde fica a entrevista
- [ ] **A · Um workflow separado antes do write-doc**
  - **+** Reutilizável para qualquer documento.
  - **−** Mais uma run para iniciar; as respostas precisam chegar à spec.
- [x] **B · Uma etapa da spec no write-doc, com uma skill `spec-interview`** · recommended
  - **+** As respostas caem na spec que está sendo escrita.
  - **−** O write-doc cresce.

### D2 · Onde ficam os mockups
- [ ] **A · Só na pasta da documentação**
  - **+** Um lugar só.
  - **−** Perde as versões, o kit, as variantes e o chat da ferramenta.
- [x] **B · Feitos e versionados na ferramenta de Mockups, a versão congelada exportada para a pasta da documentação** · recommended
  - **+** A ferramenta guarda o histórico; a spec, o portal e a run leem uma cópia estável.
  - **−** Duas cópias (a exportada é a referência).

### D3 · Etapas de fidelidade
- [ ] **A · Mockup → protótipo clicável → protótipo em código**
  - **+** O caminho clássico de UX.
  - **−** Mais uma etapa para fazer e revisar.
- [x] **B · Mockup → protótipo em código** · decided by the owner
  - **+** Código é barato com agentes; o protótipo é a tela real com dados falsos.
  - **−** Precisa de um projeto pronto para telas LAB (R7).

### D4 · Um projeto importado sem prontidão para protótipos
- [ ] **A · Avisar e deixar a run de protótipo rodar mesmo assim**
  - **+** Sem atrito.
  - **−** Falha tarde, no código de alguém, sem lugar para aparecer.
- [x] **B · Indisponível, com o motivo, até "Preparar para protótipos" ser feito** · decided by the owner
  - **+** Claro; o desenvolvimento que falta vira uma issue.
  - **−** Mais um passo para projetos novos.

### D5 · Onde os protótipos aparecem no app do projeto (Q1, em aberto)
- [ ] **A · Um menu "Labs" com todos os protótipos como subitens**
  - **+** Um lugar só; fácil de esconder.
  - **−** Longe da tela que vai substituir.
- [ ] **B · Itens próprios no menu, marcados como LAB**
  - **+** O que o Craftorio fez em 04/12/2026; lado a lado com a tela atual.
  - **−** O menu cresce enquanto houver protótipos.
- [ ] **C · Uma variante "Labs" dentro da própria tela**
  - **+** Compara no lugar.
  - **−** Toda tela precisa do seletor.

> [!TIP]
> **A decidir com o dono**, talvez por repositório: o projeto grava a escolha e a run de protótipo a segue.

## Phases

| Fase | Issues | Estimativa (tempo de run da fábrica) |
|---|---|---|
| 1. Entrevista e lista | #293 | ≈ 1,5–2 h |
| 2. Mockups na spec e até a run | #294, #295 | ≈ 4,5–6 h |
| 3. Protótipos em código e prontidão | #296, #298 | ≈ 6–8 h |
| 4. O fluxo por escrito | #297 | uma sessão + ≈ 1 h |

Cerca de 12–16 h de runs. A fase 3 espera a D5.

> [!NOTE]
> Pronto quando: uma spec com telas passa pela entrevista, recebe mockups feitos na ferramenta e ligados, um protótipo em código aprovado pelo dono no modo desenvolvedor, e issues cujas runs começam deles; um projeto importado fica sabendo o que falta para ter protótipos.

## Sources

- [Boas práticas do Claude Code](https://code.claude.com/docs/en/best-practices): "deixe o Claude te entrevistar" antes de escrever uma spec.
- [grill-me](https://www.aihero.dev/skills-grill-me): uma pergunta por vez, seguindo a árvore de decisões.
- [Smashing Magazine, wireframes e protótipos](https://www.smashingmagazine.com/2018/03/guide-wireframing-prototyping/) e [UX Design Institute, prototipagem](https://www.uxdesigninstitute.com/blog/prototyping/): o caminho de fidelidade, com protótipos em código por último antes do desenvolvimento.
