---
item: 2026-12-02-project-templates
issue: "nenhuma ainda (proposta; cada passo abaixo tem o tamanho de uma issue, nenhuma aberta)"
doc_stage: build
status: accepted          # o owner respondeu em 2026-12-02 e 2026-12-03 (nenhuma pergunta aberta)
spec: spec.pt-BR.md (proposed)
date: 2026-12-02
source: plan.md (English)
---

# Plano: projetos novos a partir de templates

Doze passos. Os passos 1–4 acontecem no repositório novo de templates e nunca tocam o Craftorio; os passos 5–10 tornam o release 1 alcançável pelo wizard; 11–12 ampliam o catálogo. Cada passo deixa a main verde e pode parar ali: até o passo 7 sair, o wizard não muda.

```mermaid
flowchart LR
  A[1 · Repo de templates<br/>schema e ferramentas] --> B[2 · Primeiro template<br/>app web]
  B --> C[3 · CI dos templates<br/>3 sistemas, prévias]
  C --> D[4 · Release do catálogo<br/>templates-v1.0.0]
  D --> E[5 · Módulo templates<br/>no engine]
  E --> F[6 · create com<br/>template]
  F --> G[7 · Wizard: Tipo<br/>e Stack]
  G --> H[8 · Wizard: Design system,<br/>Template e prévia]
  F --> I[9 · Job de instalação<br/>e offline]
  F --> J[10 · Kit do Mockups<br/>do template]
  D -.-> K[11 · As outras<br/>cinco bases]
  E -.-> L[12 · Atualização<br/>do catálogo]
```

## O mock

As seis telas abaixo são o mock HTML [mockups/wizard.html](mockups/wizard.html) (abra num navegador; as abas trocam de tela). O texto do mock está em inglês, como a interface do app; o catálogo pt-BR traduz.

![Passo 2: o tipo](images/mock-type.png)

![Passo 3: a stack](images/mock-stack.png)

![Passo 4: o design system, estilo e cor](images/mock-design.png)

![Passo 5: a galeria de templates](images/mock-template.png)

![Passo 5: a prévia de um template](images/mock-preview.png)

![Passo 6: nome e local](images/mock-name.png)

![Passo 5: nome e local](images/mock-name.png)

## Arquivos que mudam

**Repositório novo `eduardogalbiati/craftorio-app-templates` (MIT)**
- `templates/<id>/template.yaml`, `files/`, `looks/<design>/<visual>/`, `kit/`, `preview/`.
- `scripts/instantiate.js` (o módulo compartilhado de desempacotar e preencher), `vendor.js`, `previews.js`, `licences.js`, `catalog.js`, `agents-md-check.js`.
- `.github/workflows/template.yml` (matriz: template × Windows/macOS/Linux), `release.yml`, `nightly-upstream.yml`.

**Craftorio, novos**
- `packages/engine/domains/templates/` (entrada `index.js`, `catalog.js`, `instantiate.js` (cópia fixada do módulo do repositório de templates), `kit.js`) e `packages/engine/test/templates/`.
- `templates.lock.json` e `scripts/fetch-templates.js`; `resources/templates/` (gerado no build, no gitignore).
- `fronts/build/views/projects/project-wizard-type.js`, `project-wizard-stack.js`, `project-wizard-design.js`, `project-wizard-template.js`, `project-wizard-preview.js`.
- E2E: `fronts/build/features/project-templates.feature` e seus steps.

**Craftorio, alterados**
- `packages/shared/onboarding-model.js`: passos de `source: 'new'`, o mapa tipo → kind.
- `packages/engine/service/areas/project-onboarding.js` (`create()`), `packages/engine/service/channels/onboarding.js` (`template` no `onboarding:create`, um canal novo `templates:catalog`).
- `fronts/build/views/projects/project-wizard.js`, `project-wizard.css`, os catálogos `en.json` / `pt-BR.json`.
- `packages/engine/fronts/plan/domains/mockups.js` (`seedKit`), `apps/desktop/package.json` (recursos extras), `THIRD_PARTY_NOTICES.md`.
- Docs: `docs/features/` (um `project-templates.md` novo), `docs/agents/engine.md` (o módulo templates), a nota do R4 no spec do onboarding.

## Ordem de trabalho

### 1. Repositório de templates: schema e ferramentas
**Arquivos esperados:** no `craftorio-app-templates`: `README.md` (+ pt-BR), `LICENSE` (MIT), `schema/template.schema.json`, `scripts/instantiate.js`, `scripts/licences.js`, `scripts/catalog.js`, seus testes (Vitest), `.github/workflows/ci.yml`.
**Critérios de aceite:**
- `template.yaml` é validado contra o schema; campo, tipo ou licença desconhecidos falham.
- `instantiate(folder, ref, values)` escreve a base, depois o visual, depois as opções (CI nenhum remove `.github/workflows`), preenche `{{name}}`, `{{slug}}`, `{{year}}`, `{{description}}` só em arquivos de texto, recusa pasta não vazia e escreve `NOTICE.md` a partir das fontes.
- `licences.js` falha em qualquer arquivo ou dependência de produção cuja licença não esteja na lista permitida (MIT, Apache-2.0, BSD-2/3-Clause, ISC, 0BSD, OFL-1.1 para fontes).
- `catalog.js` gera o `catalog.json` (ids, tipos, stacks, design systems, visuais, versões, licenças, sha256 por tarball) a partir de um template falso nos testes.
**Complexidade:** 3 · **Impacto:** 4

### 2. Primeiro template: app web (Next.js + Hono), shadcn/ui + AI Elements, visuais Dashboard, Chat de IA, Só autenticação, Em branco
**Arquivos esperados:** `templates/web-next-hono/` (base, 4 visuais, `kit/` por visual, `preview/` por visual), `scripts/vendor.js` (create-turbo, create-next-app, `shadcn init --monorepo -b base`, `shadcn add` dos blocks e do AI Elements, tudo fixado).
**Critérios de aceite:**
- Instanciado e instalado, `pnpm check` e `pnpm test` passam em menos de 60 s; `pnpm e2e` roda um teste `@smoke` de Playwright contra os dev servers; `pnpm build` passa.
- Layout como na figura do spec: `apps/web`, `apps/api`, `modules/<nome>/{contract.ts,index.ts,features/,AGENTS.md}`, `packages/{ui,db,config}`, `e2e/`. Um import profundo entre módulos falha no `pnpm check` (regra do dependency-cruiser), mostrado por um teste.
- AGENTS.md ≤ 150 linhas com os comandos que existem; `CLAUDE.md` = `@AGENTS.md`; `.craftorio/project.yaml` com `template:`; `.mcp.json` com os servidores do shadcn e do next-devtools fixados; `.claude/settings.json` com hook Stop rodando `pnpm check`.
- O visual de chat de IA responde de um mock local sem chave; com `AI_PROVIDER` e uma chave no `.env`, usa o AI SDK.
- Banco: PGlite em dev e nos testes, Postgres via `DATABASE_URL`.
**Complexidade:** 5 · **Impacto:** 5

### 3. CI dos templates em três sistemas e prévias
**Arquivos esperados:** `.github/workflows/template.yml`, `scripts/previews.js`, `scripts/agents-md-check.js`.
**Critérios de aceite:**
- Para cada template e visual: instanciar → instalar → check → test → build → e2e em `windows-latest`, `macos-latest`, `ubuntu-latest`; uma falha nomeia o template, o visual e o sistema.
- `previews.js` gera o export estático de cada visual e salva 3–5 telas em 1280 e 390 px, claro e escuro, em WebP com menos de 100 KB cada; as imagens sobem como artifact nos PRs para quem revisa ver.
- `agents-md-check.js` falha quando o AGENTS.md cita um script, pasta ou módulo que não existe.
- Um job noturno instancia com as versões mais novas do upstream e abre uma issue no repositório de templates quando falha.
**Complexidade:** 4 · **Impacto:** 4

### 4. Release do catálogo `templates-v1.0.0`
**Arquivos esperados:** `.github/workflows/release.yml`, `CHANGELOG.md` (+ pt-BR).
**Critérios de aceite:**
- Uma tag `templates-vX.Y.Z` publica um release no GitHub com `catalog.json`, um `.tar.gz` por template (sem `node_modules`), `previews/*.webp`, `previews/*/preview.tar.gz` e `SHA256SUMS`.
- As notas do release listam todo template, visual e fonte do upstream com versão e licença.
- Um template com CI vermelho fica fora do `catalog.json`, com o motivo nas notas.
**Complexidade:** 2 · **Impacto:** 3

### 5. Engine: o módulo `templates` e o catálogo embutido
**Arquivos esperados:** `packages/engine/domains/templates/{index.js,catalog.js,instantiate.js,kit.js}`, `packages/engine/test/templates/*.test.js` (com um catálogo pequeno de fixture), `templates.lock.json`, `scripts/fetch-templates.js`, `apps/desktop/package.json` (recursos extras), `.gitignore`, `THIRD_PARTY_NOTICES.md`.
**Critérios de aceite:**
- `fetch-templates.js` baixa o release fixado em `templates.lock.json` para `resources/templates/` e recusa arquivo com sha256 diferente; `npm run build` o roda; os testes usam a fixture, nunca a rede.
- `catalog(ws)` devolve o catálogo embutido, filtrado pelas majors que o app conhece; `files(ref)` confere o sha256 do tarball; `instantiate` é o mesmo código do repositório de templates (um teste compara o cabeçalho de versão).
- Um canal `templates:catalog` devolve o catálogo (tipos, stacks, visuais, caminhos das prévias) ao wizard; as imagens de prévia são servidas pelo protocolo do app que já existe, só leitura.
- O módulo tem uma entrada tipada (`// @ts-check`), como os módulos do #172.
**Complexidade:** 3 · **Impacto:** 4

### 6. `create()` com template
**Arquivos esperados:** `packages/engine/service/areas/project-onboarding.js`, `packages/engine/service/channels/onboarding.js`, `packages/shared/onboarding-model.js`, testes em `packages/engine/test/` para o create.
**Critérios de aceite:**
- `onboarding:create` aceita `template: { id, version, designSystem, look, style?, preset?, options? }` (schema no canal); id, versão ou visual desconhecidos são erro do cliente e nada é escrito.
- Com template: a pasta é preenchida, `NOTICE.md` escrito, `git init` em `main`, um commit "Create <nome> from <id> <versão>"; o `kind` do projeto segue o tipo (R1); sem template, os caminhos readme / vazio de hoje não mudam.
- Uma falha em qualquer ponto remove a pasta e o projeto, como hoje; o remoto só é criado depois do commit.
- Os run defaults do projeto novo (`projects:inputHints`) dão `check_command`, `test_command` e `e2e_command` a partir dos scripts do template, mostrado por um teste com o template de fixture.
- Simulação (`CRAFTORIO_SIMULATION_ONLY=1`) escreve e commita os mesmos arquivos e nunca instala nem faz push.
**Complexidade:** 3 · **Impacto:** 5

### 7. Wizard: passos Tipo e Stack
**Arquivos esperados:** `project-wizard-type.js`, `project-wizard-stack.js`, `project-wizard.js`, `project-wizard.css`, `packages/shared/onboarding-model.js`, `en.json` / `pt-BR.json`, `fronts/build/features/project-templates.feature` + steps, entrada em `scripts/screenshot/views/` para os passos novos.
**Critérios de aceite:**
- Depois de "Criar novo projeto", o stepper mostra Adicionar projeto · Tipo · Stack · Design system · Template · Nome e local · Workflows · Revisão (cinco passos, owner 2026-12-02; as pílulas usam um layout compacto); o passo Tipo mostra os seis cards e "começar vazio" (só README / nada), que vai direto a Nome e local como hoje.
- O passo Stack mostra a stack recomendada pré-selecionada e a alternativa (quando o catálogo tem), com layout, comandos e licença, como o mock 3.
- Backend pula Design system e Template. Voltar mantém todas as escolhas; retomar um onboarding (#741) restaura o passo e as escolhas.
- A pergunta de kind some do passo de criação com template (o tipo a define); continua para "começar vazio".
- Cenários E2E `@issue-…`: caminho do app web, caminho do backend, caminho começar vazio, todos em simulação com o catálogo embutido.
**Complexidade:** 3 · **Impacto:** 4

### 8. Wizard: Design system, Template e prévia
**Arquivos esperados:** `project-wizard-design.js`, `project-wizard-template.js`, `project-wizard-preview.js`, `project-wizard.css`, catálogos, steps de E2E.
**Critérios de aceite:**
- Passo Design system: cards dos design systems que a stack suporta (release 1: shadcn/ui + AI Elements, shadcn/ui, nenhum; os posteriores em cinza com "depois"), com os chips de estilo e cor do shadcn abaixo; o par recomendado pré-selecionado; como o mock 4.
- Passo Template: a galeria dos templates daquela stack e design system a partir das imagens de prévia, no estilo e cor escolhidos; o recomendado pré-selecionado; como o mock 5.
- O "Prévia" de um card abre as telas com chaves claro/escuro e desktop/celular; "Prévia ao vivo", quando o visual tem export estático, o mostra num iframe sandbox com a CSP de mockup (sem rede).
- Cada card mostra sua linha de licença; a prévia lista toda fonte e licença.
- Imagens carregadas sob demanda; o passo renderiza em menos de 300 ms com 13 visuais.
**Complexidade:** 3 · **Impacto:** 4

### 9. Job de instalação e comportamento offline
**Arquivos esperados:** `project-onboarding.js` (um job `install` no estado do onboarding, usando `depsCache.runCommand`), `project-wizard.js` (a caixa e sua dica), `project-wizard-review.js` / card de Próximos passos ("Instalar dependências" quando pulado), catálogos, testes.
**Critérios de aceite:**
- "Instalar dependências agora" mostra o comando exato; marcado por padrão com rede, desmarcado com o motivo offline e em simulação.
- A instalação roda depois do commit, com log no terminal do onboarding (#140) e status na bandeja; uma falha deixa o projeto criado, com Tentar de novo.
- Offline, criar qualquer template funciona com o catálogo embutido; o card de Próximos passos oferece Instalar depois.
- Gerenciador de pacotes ausente (pnpm, uv) é avisado com como obtê-lo (`corepack enable`, o link do instalador do uv), como as checagens de CLI fazem hoje.
**Complexidade:** 3 · **Impacto:** 3

### 10. Kit do Mockups a partir do template
**Arquivos esperados:** `packages/engine/fronts/plan/domains/mockups.js` (`seedKit(ws, id, kitDir)`), `packages/engine/domains/templates/kit.js`, `project-onboarding.js`, testes, `docs/agents/storage/mockups.md`.
**Critérios de aceite:**
- Criar um projeto com UI grava o `kit/` do visual em `<workspace>/mockups/<project-id>/kit/` num commit "Kit from template"; a aba Kit mostra os componentes sem run de `ui-kit-map`.
- O `source` (file:line) de cada componente aponta para o projeto novo e abre no visualizador de arquivos (#191).
- Projetos backend e "começar vazio" não recebem kit (comportamento de hoje).
**Complexidade:** 2 · **Impacto:** 4

### 11. As outras cinco bases (um passo cada, quando agendadas)
Landing (Astro), site (Astro content + i18n), desktop (Electron + electron-vite), backend (Rust: Axum + utoipa + SQLx), frontend (Vite + TanStack Router), cada uma com os visuais do release 1 do catálogo, o mesmo CI e prévias; depois as alternativas (Next.js estático, Tauri 2, backend Hono, SPA Vite para web) no release 2.
**Critérios de aceite (cada):** os mesmos do passo 2 para o seu tipo; listada num release novo do catálogo; `templates.lock.json` do Craftorio atualizado num PR.
**Complexidade:** 3–4 cada · **Impacto:** 4

### 12. Atualização do catálogo (opcional)
**Arquivos esperados:** `packages/engine/domains/templates/catalog.js` (download), chave em Configurações › Projetos, catálogos, testes com um servidor falso de releases local.
**Critérios de aceite:**
- Desligado por padrão; ligado, o app consulta os releases do repositório de templates no máximo uma vez por dia, baixa um release mais novo da mesma major para `<workspace>/templates/<versão>/`, confere o `SHA256SUMS`, e o wizard usa o catálogo válido mais novo; um download ruim é apagado e registrado no log.
- Nunca em simulação; nunca trava o wizard (o catálogo embutido é usado enquanto baixa).
**Complexidade:** 2 · **Impacto:** 2

> [!NOTE]
> **Pronto quando:** uma pessoa cria um app web a partir do visual Dashboard offline, instala, e a primeira run de `feature` acha o check, os testes e o smoke E2E, e o Mockups mostra o kit, sem nenhuma pergunta e sem nenhuma run paga antes dessa feature.

## Riscos

> [!WARNING]
> **O passo 2 é o grande.** Ele define a forma que todo outro template copia. Revisar o layout com o owner no projeto instanciado antes do passo 3.

> [!WARNING]
> **Os passos 7–8 mudam a lista de passos do wizard.** Todo cenário E2E de onboarding que conta pílulas ou passos muda; entregar quando poucas runs mexem no wizard.

> [!WARNING]
> **O release 1 depende de um segundo repositório.** Se ele travar, os passos 5–10 ainda podem sair com um template copiado como fixture, a galeria mostrando só ele.

## Progresso

| Passo | Status | Run | Commit / PR |
|---|---|---|---|
| 1. Repositório de templates: schema e ferramentas | não iniciado | | |
| 2. Primeiro template: app web | não iniciado | | |
| 3. CI dos templates e prévias | não iniciado | | |
| 4. Release do catálogo templates-v1.0.0 | não iniciado | | |
| 5. Módulo templates no engine | não iniciado | | |
| 6. create() com template | não iniciado | | |
| 7. Wizard: Tipo e Stack | não iniciado | | |
| 8. Wizard: Design system, Template e prévia | não iniciado | | |
| 9. Job de instalação e offline | não iniciado | | |
| 10. Kit do Mockups do template | não iniciado | | |
| 11. As outras cinco bases | não iniciado | | |
| 12. Atualização do catálogo | não iniciado | | |
