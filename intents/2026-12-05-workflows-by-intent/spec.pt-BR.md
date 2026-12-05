---
item: 2026-12-05-workflows-by-intent
issue: "eduardogalbiati/craftorio#276"
doc_stage: design
status: signed off        # pelo product owner em 05/12/2026 ("li tudo e estou de acordo com as decisões")
intent: intent.md (accepted)
author: Claude (sessão do Code)
approver: Eduardo Galbiati (product owner)
date: 2026-12-05
source: spec.md (English)
---

# Spec: workflows por intenção

## Model

### Tipos

| Tipo | Intenção | Workflow padrão | O que prova que está pronto | Versão |
|---|---|---|---|---|
| `feat` | uma capacidade nova | feature | os testes de aceitação escritos antes passam; o E2E cobre a tela | minor |
| `fix` | um bug corrigido | fix | a reprodução (vermelha antes) passa; nada mais quebra | patch |
| `perf` | mais rápido ou mais leve | perf (novo) | a medida antes e depois atinge a meta; comportamento fixado por testes | patch |
| `refactor` | estrutura, mesmo comportamento | refactor | os mesmos testes, sem edição, continuam passando; API pública igual | — |
| `style` | só formatação | style (novo, leve) | o diff é só formatação (o código analisado antes e depois é igual) | — |
| `test` | só testes | test (novo) | só arquivos de teste mudam; verdes no código atual e estáveis em três rodadas | — |
| `docs` | documentação | write-doc | links e exemplos conferidos; aprovado | — |
| `build` | dependências, ferramentas de build | deps (novo) | instalação e build em todas as plataformas; checagem de dependências e segredos | patch para dependências do app |
| `ci` | pipeline, processo de release | ci (novo) | o pipeline roda verde na plataforma antes do merge | — |
| `chore` | manutenção | chore (novo, leve) | regras e suíte verdes, com custo mínimo | — |
| `revert` | desfazer uma mudança já mergeada | revert (novo) | a regressão some; a issue revertida é reaberta | patch |
| `!` (qualquer) | breaking change | modificador dos acima | notas de migração, docs, portão humano | major |

### Como a issue ganha o seu workflow

```mermaid
flowchart LR
  A[1 · Issue<br/>criada ou triada] --> B[2 · Tipo<br/>etiqueta type:*]
  B --> C[3 · Escolha do projeto<br/>Configurações ou kinds]
  C --> D[4 · Padrão<br/>workflow embutido]
  D --> E[5 · Run<br/>commits type and scope]
  E -.-> F[6 · Release<br/>versão e notas por tipo]
```

A ordem de resolução: o workflow do próprio item do roadmap (a troca do dono) → a escolha do projeto para o tipo (Configurações do projeto) → os `kinds` do manifesto (`.craftorio/project.yaml`) → o padrão embutido do tipo → feature (fix para revert) quando esse workflow não está instalado, avisado no item.

O tipo é lido, nesta ordem, de: uma etiqueta `type:<t>` → um issue type nativo do GitHub (Bug → fix, Feature → feat, Task → chore) → `bug` (fix) / `enhancement` (feat) → nenhum (o do workflow: feature → feat).

### As etapas dos workflows novos

```mermaid
flowchart LR
  P1[perf · linha de base<br/>medir N vezes] --> P2[fixar comportamento<br/>testes verdes] --> P3[otimizar] --> P4[medir de novo<br/>mesmo método] --> P5[portão<br/>ganho ≥ meta] --> P6[revisão · suíte · merge]
```

```mermaid
flowchart LR
  C1[ci · mudança<br/>pipeline ou modelo] --> C2[validar localmente<br/>actionlint, lint do GitLab] --> C3[push da branch · PR<br/>sempre Remote] --> C4[monitor do PR<br/>checks verdes] --> C5[portão humano<br/>processo de release antes/depois] --> C6[merge<br/>atualiza o fluxo de release]
```

- **style:** correção do formatador/lint → checagem de só formatação → suíte rápida → merge (sem agente quando o formatador faz tudo).
- **chore:** develop → regras → suíte → merge (revisão só quando muda código de produção).
- **test:** achar as lacunas → escrever só testes → verdes no código atual → três rodadas, e sozinhos → revisão → merge.
- **deps:** atualizar → instalar → build em todas as plataformas → suíte completa, guarda de dependências, varredura de segredos → nota → merge.
- **revert:** achar os commits → `git revert` → suíte → a regressão sumiu → reabrir a issue → merge.

## Requirements

**R1. O tipo da issue.** Toda issue pode ter um tipo (`feat`, `fix`, `perf`, `refactor`, `style`, `test`, `docs`, `build`, `ci`, `chore`, `revert`) como etiqueta `type:<t>`, criada na plataforma quando não existe. Nova issue pergunta o tipo com uma sugestão já marcada; o Product Owner propõe um na triagem, com o motivo. Etiquetas antigas e issue types nativos são lidos quando não há `type:*` (#277).

**R2. O tipo escolhe o workflow.** O mapa de tipos cobre todos, com a ordem de resolução do Model; as Configurações do projeto listam o workflow de cada tipo; um workflow ausente cai no substituto e avisa; projetos sem tipos funcionam como hoje (#278).

**R3. Commits no padrão Conventional Commits, e uma guarda que garante isso.** Os commits e as mensagens de merge de uma run são `type(scope): assunto (#n)`, com o scope vindo do `area:*` da issue, e `!` com rodapé `BREAKING CHANGE:` quando quebra compatibilidade; a convenção do próprio projeto vence. Hoje nenhuma run faz isso (0 dos últimos 200 commits da main deste repositório; os agentes escrevem `Área (#n): assunto`) e nenhuma skill diz como (#279):
- uma skill `commit-message` (formato, tipo vindo do `type:*` ou do workflow, scope vindo do `area:*`, assunto no imperativo, corpo com o porquê, rodapés, nada secreto ou local), entregue a todo agente que faz commit;
- os commits da própria engine no mesmo padrão (`chore(release): app 1.8.1`, `docs(release): …`, `test: … (#n)`, `chore: initial commit …`, o registro de docs e os commits do Oracle);
- uma etapa de checagem ao lado da `rule_check` que lê os commits da run e devolve ao desenvolvedor um assunto fora do formato, com o formato esperado.

**R4. A release lê a intenção.** A sugestão de versão segue os tipos (breaking → major, feat → minor, fix/perf → patch), com as issues que decidiram; os changesets continuam vencendo e uma diferença é apontada; as notas são agrupadas por tipo em en e pt-BR, então trabalho sem changeset também entra (#280, #268).

**R5. perf.** Linha de base, comportamento fixado, otimizar, medir de novo, portão na meta com no máximo N rodadas, tabela antes e depois como evidência (#281).

**R6. chore e style.** Workflows leves com modelo barato; o style prova um diff só de formatação e recusa mudança de lógica (#282).

**R7. test.** Só arquivos de teste mudam, verdes no código atual, estáveis em três rodadas; um bug real encontrado vira uma issue `fix` (#283).

**R8. build/deps.** Atualizar, instalar, build em todas as plataformas, suíte completa, guarda de dependências e varredura de segredos; um upgrade major com testes falhando vai para um desenvolvedor com o changelog do upstream (#284).

**R9. ci.** Muda o pipeline ou aplica um modelo de fluxo de release numa branch, valida localmente, sempre roda como pull request com o monitor do PR, abre um portão humano com o processo de release antes e depois, e atualiza o fluxo de release do projeto depois do merge; segredos são listados para o dono, nunca gravados (#285).

**R10. Análise da release na importação.** Detecta o fluxo atual e as suas peças (quem cria a tag, o que o CI faz numa tag, de onde vem o changelog, versionamento, assinatura), mostra no wizard e na tela de Releases, lista lacunas com a mudança sugerida, e "Aplicar" cria uma issue `ci` ou inicia o workflow ci (#286).

**R11. revert.** Reverte os commits de uma issue ou run, prova que a regressão sumiu, reabre a issue revertida (#287).

**R12. Breaking change.** Modificador de qualquer workflow: notas de migração, depreciação, docs, portão humano sempre, sugestão major e as notas abrindo com ela (#288).

**R13. Tela de Workflows.** Code & Build primeiro (um card por intenção com o que prova, as etapas e o tipo para o qual roda), Planning & Design separado, o AI Arena como entrada própria, Monitor & Improve separado; um mockup revisado pelo dono antes do código (#289).

**R14. Os padrões por tipo, editáveis na importação e nas Configurações do projeto.** Um projeto importado já vem com o workflow padrão de cada tipo, e a pessoa pode trocar qualquer um (dono, 05/12/2026) (#291).
- **Configurações do projeto › Workflows** vira "Workflow por tipo de issue": uma linha por tipo, com o workflow (etiqueta `padrão`, `ajustado`, `do repositório` ou `em breve · usa feature`), o modo (Merge local / PR remoto, quando o workflow tem modos) e o que prova; filtros (Todos, Ajustados, Ainda não instalados) e "Restaurar padrões". Substitui os dois seletores de hoje (Feature, Fix); o processo de Release e CI fica embaixo, com "Analisar o processo de release" (R10).
- **O passo 3 do wizard** mostra os 11 tipos já preenchidos com os padrões, os ajustes da análise com a etiqueta `da análise` e o motivo, cada um editável, e o processo de release encontrado (R10).

Hoje: só Feature e Fix têm workflow para escolher.

![Configurações do projeto › Workflows hoje](images/settings-workflows-today.png)

Proposta: uma linha por tipo.

![Configurações do projeto › Workflows por tipo de issue (mockup)](images/settings-workflows-by-type.png)

Proposta: o passo 3 do wizard, já preenchido.

![Os workflows por tipo de issue no wizard (mockup)](images/wizard-workflows-by-type.png)

## Decisions

| Requisito | Decisões |
|---|---|
| R1 | D1 |
| R2, R13, R14 | D2, D6 |
| R4 | D5 |
| R6 | D3 |
| R9, R10 | D4 |
| R12 | D7 |
| R3 | D8 |

### D1 · Onde fica o tipo da issue
- [ ] **A · Só os issue types nativos do GitHub**
  - **+** Nativo no GitHub, filtrável no Projects.
  - **−** Três tipos padrão; não existe no GitLab nem no backlog local; precisa configurar por organização.
- [ ] **B · Só etiquetas**
  - **+** Funciona no GitHub, no GitLab e no backlog local.
  - **−** Ignora o que um repositório já definiu como tipo nativo.
- [x] **C · Uma etiqueta `type:*`, lendo tipos nativos e etiquetas antigas como alternativa** · recommended
  - **+** Funciona em todo lugar e respeita o que já existe.
  - **−** Duas fontes para manter coerentes (a etiqueta vence).

### D2 · Um workflow por tipo, ou um workflow com modos
- [ ] **A · Um workflow feature com um modo por tipo**
  - **+** Um arquivo só para manter.
  - **−** Um arquivo longo de condições; a prova de cada tipo se perde nele.
- [x] **B · Um workflow por tipo, com etapas compartilhadas** · decided by the owner
  - **+** Cada workflow mostra exatamente o que prova o seu tipo de mudança; os leves continuam baratos.
  - **−** Mais arquivos; as etapas compartilhadas precisam ficar em sincronia.

### D3 · Como o style prova um diff só de formatação
- [ ] **A · A checagem do próprio linter passa**
  - **+** Usa as ferramentas do projeto.
  - **−** Um linter pode passar numa mudança de lógica.
- [x] **B · O código analisado antes e depois é igual, mais o linter** · recommended
  - **+** Uma mudança de lógica não passa.
  - **−** Um analisador por linguagem; linguagens desconhecidas caem na A com um aviso.

### D4 · Onde o workflow ci prova a sua mudança
- [ ] **A · Localmente (act, um runner local)**
  - **+** Rápido, sem push.
  - **−** Não são os runners, segredos e permissões da plataforma: verde local prova pouco.
- [x] **B · Sempre na plataforma, por pull request** · recommended
  - **+** O pipeline de verdade roda antes do merge; o dono vê.
  - **−** Mais lento; precisa de um remote mesmo em projetos Local.

### D5 · O que decide a versão da release
- [ ] **A · Só changesets (hoje)**
  - **+** Explícito, por pacote.
  - **−** Trabalho mergeado sem changeset fica de fora (as notas da 1.8.1).
- [ ] **B · Só os tipos**
  - **+** Uma fonte, sem arquivos extras.
  - **−** Perde o que os changesets fazem bem (versão por pacote).
- [x] **C · Changesets quando existem, os tipos caso contrário, diferença apontada** · recommended
  - **+** Mantém os changesets e cobre as lacunas.
  - **−** Duas fontes para conciliar.

### D6 · Como a tela de Workflows agrupa
- [x] **A · Por categoria: Code & Build primeiro, Planning & Design separado, AI Arena à parte, Monitor & Improve separado** · decided by the owner
  - **+** Os workflows do dia a dia aparecem primeiro.
  - **−** A tela muda; os cenários E2E dela acompanham.
- [ ] **B · Uma lista única com filtros**
  - **+** Simples.
  - **−** Mistura o AI Arena com os workflows de build, como hoje.

### D7 · Breaking change: um tipo ou um modificador
- [ ] **A · Um tipo próprio**
  - **+** Fácil de escolher.
  - **−** Um fix ou feature que quebra compatibilidade perde a sua intenção real.
- [x] **B · Um modificador (`!`) de qualquer tipo** · recommended
  - **+** Como o Conventional Commits define; roda o workflow da intenção real, com etapas extras.
  - **−** Um campo a mais na criação.

### D8 · A convenção de commit deste repositório
- [ ] **A · Manter `Área (#n): assunto` aqui; Conventional Commits só nos outros projetos**
  - **+** Nada muda nos hábitos nem no histórico.
  - **−** As releases do próprio Craftorio não leem os tipos; a guarda fica desligada no repositório principal.
- [x] **B · Trocar para `type(área): assunto (#n)` antes de ligar a guarda aqui** · recommended
  - **+** As versões e notas do próprio Craftorio saem dos tipos (#280); ele prova o workflow em si mesmo.
  - **−** Uma linha no `CONTRIBUTING.md`; o histórico antigo fica no formato antigo.

## Phases

| Fase | Issues | Estimativa (tempo de run da fábrica) |
|---|---|---|
| 1. A intenção na issue e na run | #277, #278, #279, #291 | ≈ 5,5–7 h |
| 2. Releases e a tela de Workflows | #280, #289 | ≈ 3–4 h |
| 3. Workflows novos | #281, #282, #283, #284 | ≈ 7,5–10 h |
| 4. CI e o processo de release | #285, #286 | ≈ 6–8 h |
| 5. Revert e breaking changes | #287, #288 | ≈ 2,5–3 h |

Cerca de 25–32 h de runs no total; em stages de 2–3 itens em paralelo, 3–4 dias de trabalho. Os portões do dono, a revisão do mockup da tela e uma release por fase ficam fora da conta.

> [!NOTE]
> Pronto quando: cada tipo tem o seu workflow como padrão, o tipo da issue o escolhe, as runs escrevem commits no padrão Conventional Commits, as releases leem os tipos, e um projeto consegue trocar o seu fluxo de release pelo workflow ci.

## Sources

- [Conventional Commits](https://en.wikipedia.org/wiki/Conventional_Commits_Specification) e os seus tipos.
- [semantic-release/commit-analyzer](https://github.com/semantic-release/commit-analyzer): breaking → major, feat → minor, fix e perf → patch.
- [Issue types do GitHub](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/managing-issue-types): Task, Bug e Feature por padrão, editáveis.
