---
title: Convenções dos documentos do SDLC
source: CONVENTIONS.md (English)
---

# Convenções dos documentos do SDLC

Como os artefatos do AI-native SDLC em `intents/<item>/` são escritos. Os agentes (o writer do write doc, o agente de documentação) e o portal (o leitor em `portal/`, montado por `scripts/site.js`) seguem este arquivo. Cada bloco é markdown comum do GitHub, então os arquivos também ficam legíveis no GitHub; o leitor transforma os blocos em visões mais ricas.

A pasta de um item começa com o dia em que ele foi criado, em formato ISO: `intents/YYYY-MM-DD-<nome>/` (ex.: `intents/2026-11-29-modular-monolith/`). O nome inteiro da pasta é o id do item (o `item:` do front matter, o `depends_on:`, o `item.html?item=` do leitor); as telas mostram o nome sem a data, e a data à parte. O leitor redireciona um id antigo sem data para a pasta datada.

## Arquivos de um item

| Arquivo | Etapa | Quem escreve | Quem aprova |
|---|---|---|---|
| `intent.md` | Plan | o writer, com o dono | product owner (`status: accepted`) |
| `spec.md` | Design | o writer, com o dono | product owner, tech lead nas partes de risco (`status: signed off`) |
| `plan.md` | Build | o writer ou o desenvolvedor | engenheiro (`status: accepted`) |
| `test.md` | Test | os runs | code owner |
| `deploy.md` | Deploy | a revisão e a release | code owner, release manager |
| `maintain.md` | Maintain | o Monitor e o Night watch | service owner |
| `images/` | todas | screenshots e imagens dos mocks | — |

- **Idiomas:** o arquivo em inglês é a fonte (`spec.md`), e a tradução em português fica ao lado (`spec.pt-BR.md`). Edite o inglês primeiro, depois a tradução. O front matter liga o par: `translation: spec.pt-BR.md` na fonte, `source: spec.md (English)` na tradução.
- **Nenhum HTML renderizado é commitado.** O leitor renderiza o markdown na hora.

## Estado da iniciativa (craftorio-docs)

O arquivo principal de cada iniciativa (`intent.md`, ou `study.md` / `milestone.md`) também traz o estado da iniciativa: `stage` (`study | intent | spec | plan | building | released`; um estudo tem `study.md` no lugar do `intent.md`), `stage_guess`, `visibility` (`public | private`), `kind`, `issues`, `prs`, `release` e `roadmap`. Veja o [README.pt-BR.md](README.pt-BR.md#estado-da-iniciativa). Neste repositório o estágio de cada documento, abaixo, se escreve `doc_stage:`, para `stage` ser só o estágio da iniciativa. Só iniciativas `visibility: public` chegam ao portal; as privadas ficam na pasta `private/`, que está no gitignore.

## Front matter

```yaml
---
item: 2026-10-31-first-project-onboarding
issue: "#628"
doc_stage: design        # plan | design | build | test | deploy | maintain
status: signed off       # proposed | accepted | draft | signed off | not started | …
approver: Eduardo Galbiati (product owner)
date: 2026-10-31
translation: spec.pt-BR.md
---
```

Campos opcionais:
- `depends_on: 2026-10-31-write-doc` (ou uma lista: `depends_on:` seguido de linhas `- 2026-10-31-write-doc`): as pastas dos itens em que este item se apoia, com o motivo num comentário `#`. O leitor ordena um item depois dos itens de que ele depende e mostra "after write-doc" no cartão dele.

## Requisitos

No `spec.md`, cada requisito é um parágrafo em negrito que começa pelo id. O leitor lista todos os requisitos no índice.

```md
**R3. Import.**
- The repository and the project name.
```

## Decisões

Uma seção `## Decisions` no `spec.md` guarda cada decisão com as opções que foram pesadas, para quem lê ver o que foi escolhido e o que foi descartado. Uma tabela liga cada requisito às suas decisões. Cada decisão tem:

- um título `### Dn · Título`;
- uma linha de pergunta, opcional;
- uma **task list**: `- [x]` é a opção escolhida, `- [ ]` as outras. Depois do nome da opção, `· recommended` ou `· decided by the owner` marca por que ela foi escolhida;
- embaixo de cada opção, os pontos: `- **+** …` para um pró, `- **−** …` para um contra (em negrito, porque um `+` solto começa outra lista);
- um alerta `> [!TIP]` com o motivo, opcional.

```md
### D3 · How the clone happens
- [ ] **A · Synchronous, as today**
  - **+** Nothing new.
  - **−** A big repository blocks the screen for minutes.
- [x] **B · A background job with a progress tray** · recommended
  - **+** The user picks analyses and workflows while it clones.
  - **−** A new job in the service, with state and events.

> [!TIP]
> **Recommendation:** B with a full clone.
```

No GitHub isso aparece com as caixas marcadas e a dica destacada. O leitor desenha um cartão por opção: a escolhida em verde, prós e contras coloridos, a dica embaixo.

## Alertas

Os alertas do GitHub, estilizados pelo leitor: `> [!TIP]` (uma recomendação ou motivo), `> [!NOTE]` (contexto, "pronto quando"), `> [!WARNING]` (um risco), `> [!IMPORTANT]`, `> [!CAUTION]`.

## Fluxo

Um flowchart `mermaid`. O GitHub desenha como diagrama, e o leitor desenha como uma faixa de passos, na ordem em que os nós aparecem pela primeira vez. Uma ligação tracejada (`-.->`) marca um passo posterior. Os rótulos dos nós usam `Título<br/>subtítulo`.

````md
```mermaid
flowchart LR
  A[1 · Start<br/>create or import] --> B[2 · Repository<br/>background clone]
  B -.-> C[6 · Monitor<br/>later]
```
````

## Progresso

O `plan.md` termina com uma tabela `## Progress`, uma linha por passo da ordem do trabalho, preenchida pelos runs. O leitor mostra "plan: N of M steps" a partir das linhas com Status `done`.

```md
| Step | Status | Run | Commit / PR |
|---|---|---|---|
| 1. `onboarding-model.js` and tests | done | run-0142 | a1b2c3d |
```

## Imagens e telas

- Screenshots de antes e depois e imagens de mocks ficam em `images/` e são referenciados pelo caminho relativo (`![Step 1](images/mock-1.jpg)`).
- Mocks interativos em HTML, quando o leitor suportar, ficam em `mockups/` e são embutidos num iframe com sandbox, com a imagem como alternativa.

## Como o trabalho é organizado (dono, 08/12/2026)

- **Pacote**: um grupo executivo de iniciativas com horizonte (próxima semana, próximas semanas, por vir). Não é issue; o site de documentação mostra os pacotes (e, depois, o produto: craftorio#487).
- **Iniciativa**: os documentos do SDLC em `intents/<pasta>/` **mais exatamente um épico** — o porquê/o quê e a execução, sempre 1 para 1. O documento principal traz `type`, `area`, `package`, `value`, `effort`, `resolves`, `related`.
- **Issue**: sempre sub-issue de um épico. Nenhuma issue fica sem épico: o PO ou o criador de issues a pendura ao cadastrar.
- **Trilha**: um épico sem intent para trabalho contínuo numa área (correções, polimento, melhorias pequenas), com o título `Trail: …` (ex.: Trail: releases, Trail: app polish, Trail: security, Trail: E2E improvement). Uma mudança grande o bastante para precisar de design (ex.: um refactor de segurança) vira iniciativa com intent próprio.
