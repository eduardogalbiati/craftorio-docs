---
item: 2026-12-05-workflows-by-intent
issue: "eduardogalbiati/craftorio#276"
doc_stage: plan
status: accepted          # aceito pelo product owner em 05/12/2026 ("esses workflows viram o padrão")
author: Claude (sessão do Code), a partir do pedido do dono de 05/12/2026
approver: Eduardo Galbiati (product owner)
date: 2026-12-05
source: intent.md (English)
stage: released
state_note: "Passos feitos: 1. O tipo da issue; 2. O mapa de tipos para todos os tipos; 3. Conventional Commits, skill e guarda; 3b. Os padrões por tipo, wizard e Configurações; 4. As releases leem os tipos; 5. Tela de Workflows por categoria; 6. Workflow perf; 7. Workflows chore e style; 8. Workflow test; 9. Workflow build/deps; 10. Workflow ci; 11. Análise da release na importação; 12. Workflow revert; 13. Modificador de breaking change"
---

# Intent: workflows por intenção

## Problem

Toda mudança que o Craftorio constrói passa por um de poucos workflows, quase sempre o `feature`, seja qual for o objetivo da mudança. Mas cada tipo de mudança tem o seu jeito de provar que está pronto:

- **Uma correção** precisa reproduzir o bug primeiro e depois mostrar que a reprodução passa.
- **Uma mudança de desempenho** precisa medir antes e depois; hoje nada mede.
- **Uma refatoração** precisa provar que nada mudou por fora: os mesmos testes, sem edição, continuam passando.
- **Uma mudança de formatação** precisa provar que o diff é só formatação.
- **Uma mudança só de testes** não pode tocar no código de produção e precisa ser estável.
- **Uma mudança de dependência ou de build** precisa da instalação e do build em todas as plataformas, mais do que de revisões.
- **Uma mudança de CI ou do processo de release** só se prova na plataforma: o pipeline precisa rodar no GitHub antes do merge.

Hoje a issue não diz o que é além de `bug` / `enhancement`, o mapa de tipos (`packages/shared/default-workflow.js` `KINDS`) conhece três (feature, fix, refactor), tarefas pequenas pagam pelo fluxo inteiro do feature, e as notas e a versão da release saem só dos changesets (a release 1.8.1 saiu com duas funcionalidades fora das notas).

Os tipos do Conventional Commits (`feat`, `fix`, `perf`, `refactor`, `style`, `test`, `docs`, `build`, `ci`, `chore`, `revert`) já dão nome a essas intenções, e o semantic-release os liga às versões (breaking → major, feat → minor, fix e perf → patch).

## Proposed outcome

- **A issue diz o que é.** Ao ser criada (ou na triagem do Product Owner), a issue ganha um tipo: uma etiqueta `type:<t>`, lida junto com as etiquetas antigas `bug`/`enhancement` e os issue types nativos do GitHub.
- **O tipo escolhe o workflow.** Cada tipo tem um workflow padrão que prova aquele tipo de mudança; o projeto pode escolher outro por tipo (Configurações do projeto, `kinds` do `.craftorio/project.yaml`), e o dono ainda pode trocar item a item no roadmap.
- **Esses workflows são o padrão do Craftorio** (decidido pelo dono em 05/12/2026): feature, fix, perf, refactor, style, test, docs, build/deps, ci, chore e revert, com breaking change como modificador de qualquer um.
- **As runs escrevem commits no padrão Conventional Commits**, para o histórico, a sugestão de versão e as notas da release lerem a intenção.
- **O processo de release faz parte.** Na importação, o Craftorio analisa como o projeto faz release (tags, CI, changelog, versionamento) e sugere melhorias; o workflow `ci` as aplica por pull request, por exemplo trocando um projeto de milestones para release candidates.
- **A tela de Workflows põe Code & Build primeiro**, com Planning & Design separado e o AI Arena fora dessa lista.

## Affected users and systems

- O dono e qualquer usuário do Craftorio: criação de issues, triagem, roadmap, Configurações do projeto e as telas de Workflows e Releases.
- Os agentes: o Product Owner (propõe o tipo), os desenvolvedores (mensagens de commit), a run de release (versão e notas).
- A engine: o mapa de tipos, o manifesto, o catálogo de workflows, a visão de releases.

## Constraints

- Projetos sem etiquetas de tipo continuam funcionando como hoje (feature/fix por bug/enhancement).
- A convenção de commit do próprio projeto vence o prefixo.
- O workflow `ci` sempre roda em modo Remote (pull request) e nunca grava segredos em arquivos.
- Nada entra no roadmap até o dono agendar.

## Open questions

- **Q1.** Issues `docs` de um projeto com repositório de docs rodam o write-doc lá por padrão? (proposta: sim, pela localização de docs da #259)
- **Q2.** O `style` roda sem agente quando o formatador faz tudo? (proposta: sim)
- **Q3.** Quais modelos de fluxo de release o workflow `ci` traz primeiro? (proposta: milestone → rc + stable, o primeiro caso do dono)
