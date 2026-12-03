---
item: 2026-12-02-project-templates
issue: "nenhuma ainda (proposta; nenhuma issue aberta)"
doc_stage: design
status: accepted          # todas as perguntas respondidas pelo owner (2026-12-02; Q9 e Q12 em 2026-12-03)
intent: intent.pt-BR.md (proposed)
approver: Eduardo Galbiati (product owner, tech lead)
date: 2026-12-02
source: spec.md (English)
---

# Spec: projetos novos a partir de templates

"Criar novo projeto" ganha quatro passos antes do nome: **Tipo**, **Stack**, **Design system** e **Template** (cinco com Nome e local, escolha do owner de 2026-12-02). O que eles escolhem é um template de um catálogo versionado, sob MIT, que vem dentro do app. O engine o desempacota na pasta nova, num primeiro commit único, sem chamar modelo.

![Os passos novos do wizard](images/wizard-steps.svg)

## Requisitos

**R1. Tipo.** Depois de "Criar novo projeto", o wizard pergunta o tipo do projeto: Landing page, Site institucional, App web (monorepo full-stack), App desktop (monorepo full-stack), Backend (genérico), Frontend (genérico). "Começar vazio" (só README, ou nada) mantém o caminho de hoje. O tipo define o `kind` do projeto (#57): landing page, site e frontend → `frontend`; web e desktop → `full-stack`; backend → `backend`.

**R2. Stack.** Para o tipo, o wizard mostra a stack recomendada e uma alternativa (catálogo abaixo), cada uma com seu layout, seus comandos e sua licença. A recomendada vem pré-selecionada.

**R3. Design system, depois Template.** Para todo tipo menos Backend, dois passos. **Design system** mostra os design systems que a stack suporta como cards (release 1: shadcn/ui + AI Elements, shadcn/ui, sem design system; os posteriores em cinza com "depois"), e abaixo deles o estilo e o preset de cor do shadcn. **Template** mostra os templates (os "visuais" do catálogo) daquela stack e design system como uma galeria de screenshots no estilo e cor escolhidos. Um card abre uma prévia com suas telas (claro e escuro, largura de desktop e de celular). Nada é instalado nem baixado para mostrá-las.

**R4. Nome e local.** O passo de criação de hoje (nome, pasta `<workspace>/repos/<slug>`, onde as mudanças caem, CI, release, remoto privado), mais um resumo do que será escrito (template, versão, design system, número de arquivos) e **"Instalar dependências agora"** com o comando que roda.

**R5. Criar.** `onboarding:create` recebe `template: { id, version, designSystem, look, options }`. O engine desempacota os arquivos do template na pasta nova, preenche os placeholders, escreve o NOTICE, faz `git init` em `main` e **um** primeiro commit, e só então (se pedido) cria o remoto. Uma falha remove a pasta e o projeto, como hoje. As respostas do R4 moldam o que é escrito: CI "nenhum" deixa `.github/workflows/` de fora.

**R6. Pronto para agentes.** Todo template, criado e instalado, passa no próprio `check` e `test` em menos de 60 s num projeto novo, e traz: `AGENTS.md` (≤ 150 linhas), `CLAUDE.md` com `@AGENTS.md`, `.craftorio/project.yaml`, um teste smoke de Playwright com a tag `@smoke` (tipos com UI), `docs/architecture.md`, `.env.example` e módulos com contrato público que o `check` impõe. Os run defaults do Craftorio acham `check_command`, `test_command` e `e2e_command` sem perguntar nada.

**R7. Kit do Mockups.** Um template com UI traz `kit/` (`tokens.css`, `components.css`, `components.html`, `kit.json` com o `file:line` de cada componente no template). Criar o projeto o grava em `<workspace>/mockups/<project-id>/kit/` num commit "Kit from template", então o Mockups tem kit na hora e nenhuma run de `ui-kit-map` é necessária até o código mudar.

**R8. Licenças.** Todo arquivo de um template está sob MIT, Apache-2.0, BSD-2/3-Clause, ISC ou 0BSD (fontes: OFL-1.1; ícones: MIT ou ISC). Cada template lista suas fontes e licenças no `template.yaml`; o projeto as recebe em `NOTICE.md`. O CI do repositório de templates recusa qualquer outra licença, inclusive na árvore de dependências de produção. Fontes sob outros termos são só linkadas na galeria ("Mais templates") e nunca baixadas pelo Craftorio.

**R9. Catálogo no app.** O app embute um release do catálogo (`resources/templates/`: `catalog.json`, um `.tar.gz` por template, as imagens de prévia), fixado por versão e sha256 no build. Criar um projeto não precisa de rede.

**R10. Atualizações do catálogo.** Com rede, o Craftorio pode baixar um release mais novo da mesma major dos GitHub releases do repositório de templates para `<workspace>/templates/<versão>/`, conferindo o sha256 de cada arquivo contra o `catalog.json` do release. O mais novo válido vence; o embutido é o fallback. Desligado por padrão: Configurações › Projetos › "Buscar templates novos".

**R11. Offline.** Offline, o wizard funciona com o catálogo embutido (ou o último baixado). "Instalar dependências agora" vem desmarcado e diz por quê; o projeto é criado, e o card de Próximos passos oferece "Instalar dependências" depois.

**R12. Importar não muda.** Importar um repositório, uma pasta ou uma URL Git nunca escreve um template. Um item posterior e separado pode oferecer **adicionar** arquivos de agente (AGENTS.md, `.craftorio/project.yaml`) a um repositório importado, sempre como mudança revisada numa branch, nunca direto (regra do owner, #249).

**R13. Simulação.** Com `CRAFTORIO_SIMULATION_ONLY=1` o engine desempacota os mesmos arquivos e os commita, mas nunca instala, nunca faz push, nunca baixa catálogo. Cenários E2E cobrem os quatro passos novos com o catálogo embutido.

**R14. Prévia ao vivo (opcional).** Um template pode trazer um export estático (`preview/`, HTML, CSS e imagens puros, sem script da rede). "Prévia ao vivo" o mostra num frame sandbox com a CSP de mockup do Craftorio (sem rede).

## Design

### Os passos Design system e Template (mock)

![Design system: cards, estilo e cor](images/mock-design.png)

![Template: a galeria de screenshots](images/mock-template.png)

As seis telas estão no [plan.pt-BR.md](plan.pt-BR.md#o-mock) e no [mockups/wizard.html](mockups/wizard.html) clicável.

### Onde os templates vivem: um repositório de templates, embutido por release

![Onde os templates vivem e como chegam a um projeto novo](images/pipeline.svg)

Um repositório público novo, `eduardogalbiati/craftorio-app-templates` (MIT), guarda uma pasta por template. O código do upstream (componentes do shadcn/ui, AI Elements, saída dos create-*) é **copiado para ele numa versão fixada** por um script, revisado como qualquer mudança, e testado lá. O Craftorio nunca roda `create-next-app` ou `shadcn add` na máquina da pessoa para criar um projeto: isso exigiria rede, mudaria a cada release do upstream e não poderia ser testado antes de chegar às pessoas.

```
craftorio-app-templates/
  templates/
    web-next-hono/
      template.yaml          id, tipo, stack, versão, design systems, visuais, fontes + licenças, placeholders
      files/                 o projeto como é escrito (placeholders {{name}}, {{slug}}, {{year}})
      looks/
        shadcn-ai/
          dashboard/         os arquivos que o visual adiciona ou troca (páginas, tema, dados de exemplo)
          ai-chat/
      kit/                   o kit do Mockups de cada visual (R7)
      preview/               export estático por visual (R14), de onde saem os screenshots
  scripts/
    vendor.js                atualiza o código copiado do upstream numa versão fixada
    instantiate.js           o mesmo código de desempacotar e preencher que o engine usa (módulo compartilhado)
    previews.js              Playwright: screenshots por visual, 1280 e 390 px, claro e escuro
    licences.js              checagem por lista permitida de arquivos e dependências de produção
    catalog.js               catalog.json + tarballs + sha256
  .github/workflows/         por template: instanciar → instalar → check → test → build → e2e (Windows, macOS, Linux)
```

Um template é **uma base e seus visuais**: a base é a stack (layout, módulos, ferramentas, AGENTS.md), um visual é um design system mais um conjunto de telas (dashboard, chat de IA, landing…). Instanciar escreve a base e depois os arquivos do visual por cima. Assim o que se testa é "stacks + visuais", não o produto dos dois.

`template.yaml` (esboço):

```yaml
id: web-next-hono
type: web                     # landing | site | web | desktop | backend | frontend
version: 1.4.0
title: Next.js + Hono
recommended: true
kind: full-stack
node: ">=22"
package_manager: pnpm@10
commands: { install: pnpm install, check: pnpm check, test: pnpm test, e2e: pnpm e2e, dev: pnpm dev }
design_systems:
  - id: shadcn-ai
    title: shadcn/ui + AI Elements
    looks: [dashboard, ai-chat, saas, admin, auth, blank]
    default_look: dashboard
sources:
  - { name: shadcn/ui, url: https://github.com/shadcn-ui/ui, licence: MIT, version: "<fixada>" }
  - { name: shadcn/ui AI Elements, url: https://ui.shadcn.com/docs/changelog/2026-10-ai-elements, licence: MIT, version: "<fixada>" }
  - { name: Base UI, url: https://github.com/mui/base-ui, licence: MIT, version: "<fixada>" }
placeholders: [name, slug, year, description]
options:
  ci: { none: { drop: [".github/workflows"] } }
```

### Versões e atualizações

- O catálogo tem seu próprio **semver**, independente do app e do engine (como app e engine já são). Uma **major** muda o schema do `template.yaml` ou o do `onboarding:create`; o app aceita só as majors que conhece.
- Cada template também tem versão própria, gravada no `.craftorio/project.yaml` do projeto novo (`template: { id, version, look }`), para que um item posterior possa dizer "seu projeto veio do web-next-hono 1.4.0" e oferecer notas de atualização.
- O build do app fixa um release do catálogo em `templates.lock.json` (versão, URL, sha256); `scripts/fetch-templates.js` o baixa para `resources/templates/` no build. Um release do Craftorio pega um catálogo mais novo trocando esse lock, num PR normal.
- Um projeto criado nunca é "atualizado" pelo Craftorio: ele é da pessoa desde o primeiro commit.

### Prévias

- O CI do repositório de templates gera o export estático de cada visual e tira **screenshots com Playwright** (`scripts/previews.js`): 3–5 telas por visual, 1280 px e 390 px de largura, claro e escuro, em WebP (cerca de 40–80 KB cada). Fazem parte do release; o app as mostra do disco.
- O próprio export (`preview/`) também vai no release, para a prévia ao vivo opcional (R14). Embeds de StackBlitz/WebContainers não são usados: precisam de rede, e WebContainers exige licença comercial para uso comercial.

### O engine

- Um módulo novo `packages/engine/domains/templates/` (com entrada própria, como os módulos do #172): `catalog(ws)` (os catálogos embutido e baixados, o mais novo válido por major), `files(templateRef)` (lê o tarball e confere o sha256), `instantiate(folder, ref, values)` (puro: escreve a base, o visual, as opções; recusa pasta não vazia), `kitOf(ref)`.
- `create()` de `project-onboarding.js` ganha `template`. Com ele: `createProject` (pasta nova) → `instantiate` → `NOTICE.md` → `initOnMain` → `git add -A` → um commit "Create <nome> from <id do template> <versão>" → o kit (R7) → o remoto se pedido → `install` se pedido (o `depsCache.runCommand` que já existe, um job do estado do onboarding com log próprio, como o clone hoje).
- `OnboardingModel`: para `source: 'new'`, os passos viram `start → type → stack → design → template → repository → analysis → review`; `design` e `template` são pulados para backend, e `type` vai direto a `repository` em "começar vazio". `CREATE_ANSWERS.kind` passa a vir do tipo, sem pergunta.
- Os run defaults não precisam de nada novo: o `package.json` do template tem os scripts `check`, `test` e `e2e`, `playwright.config.ts` e testes `@smoke`, que `project-run-defaults.js` já lê.

## Pesquisa

Todos os fatos foram conferidos em 2026-12-02 (versões nos releases do GitHub e no npm, licenças no arquivo LICENSE de cada repositório). As notas brutas, com link em cada linha, estão na pasta de notas da sessão; as fontes principais estão no fim.

### Stacks por tipo

| Tipo | Recomendada | Alternativa | Por quê |
|---|---|---|---|
| Landing page | **Astro 7** (7.4.14) + Tailwind 4 + shadcn/ui (`shadcn init -t astro`), Vitest, Playwright | Next.js 16.5 com export estático | Não manda JavaScript por padrão; `create-astro` escreve arquivos de agente salvo `--no-ai`; o dev server do Astro 7 roda em background quando detecta um agente. O Next.js tem mais ferramentas para agentes, mas é pesado para uma página. |
| Site institucional | **Astro 7** content collections (Markdown/MDX tipado, rotas i18n); Starlight 0.43 para um visual de documentação | Next.js 16 + MDX | Conteúdo em arquivos que agentes editam com facilidade; os exemplos oficiais `blog`, `portfolio` e `starlog` são MIT. |
| App web (monorepo full-stack) | **pnpm + Turborepo 2.11**: `apps/web` Next.js 16 (App Router), `apps/api` Hono 4, contratos oRPC 1.17, Drizzle 0.45 + Postgres (PGlite nos testes), Better Auth, shadcn/ui | O mesmo monorepo com uma SPA **Vite 8 + React 19 + TanStack Router** em `apps/web` | Next.js e Turborepo escrevem docs para agentes da versão instalada; oRPC dá contratos tipados e OpenAPI; a API fica um serviço Node simples que o tipo desktop reaproveita. |
| App desktop (monorepo full-stack) | **Electron 45 + electron-vite 6** (React + TS) no mesmo layout pnpm + Turborepo; o renderer é a UI do app web gerada como SPA, IPC tipado pelos mesmos contratos; Playwright `_electron` para E2E | **Tauri 2.13** (React + TS, núcleo em Rust) | Tudo TypeScript (main, preload, renderer), o que agentes fazem melhor, e a própria stack do Craftorio. Tauri gera binários bem menores, mas traz Rust e um segundo toolchain. |
| Backend (genérico) | **Rust: Axum 0.8** (Tokio) + utoipa (OpenAPI) + SQLx, `cargo nextest`, clippy, rustfmt (owner: Rust primeiro, 2026-12-03) | **Hono 4** em Node 22 + zod OpenAPI + Drizzle, Vitest | Hono: pequeno, tipado, vários runtimes, `llms.txt`; a escolha para um backend que compartilha TypeScript com um front. Rust por velocidade, segurança de memória e um binário só para entregar; um workspace Cargo com um crate por módulo faz do contrato do módulo uma regra do compilador (API `pub` no `lib.rs`, o resto `pub(crate)`). FastAPI (Python) e NestJS 12 eram os outros candidatos; o Loco (estilo Rails, sobre o Axum) está no D11. |
| Frontend (genérico) | **Vite 8 + React 19 + TanStack Router + TanStack Query** + shadcn/ui, Vitest, Playwright, cliente de API tipado a partir de um OpenAPI | Next.js 16 como SPA estática | Rotas de arquivo tipadas, CLI oficial com skills para agentes, o mesmo kit de UI do app web. |

> [!NOTE]
> **Nenhum estudo compara o sucesso de agentes por layout** (vertical slices contra camadas, monorepo contra vários repositórios). O argumento para módulos com contrato se apoia em duas coisas medidas em outros contextos: agentes seguem a saída de um check que falha, e um AGENTS.md curto escrito por pessoas reduz custo (arXiv:2601.20404: −28,6 % de tempo, −16,6 % de tokens de saída), enquanto arquivos longos ou gerados não ajudam (arXiv:2602.11988). Por isso as fronteiras são **impostas pelo `check`**, não só descritas.

### Starters e boilerplates

O que o Craftorio poderia reaproveitar, como **fonte de código copiado para o repositório de templates** (nunca rodado na máquina da pessoa).

| Starter | Licença | Último release (conferido) | Uso | Veredito |
|---|---|---|---|---|
| `create-next-app` 16.5 | MIT | 2026-12-02 | Base do `apps/web`; escreve AGENTS.md + CLAUDE.md por padrão | Pode distribuir (saída do CLI fixado) |
| Exemplos do Next.js | MIT | mesmo repo | Referência por integração | Pode, conferir cada um |
| `create-astro` 7 + exemplos oficiais (`blog`, `portfolio`, `starlog`, `with-tailwindcss`, `with-vitest`) | MIT | 2026-12-01 | Base da landing e do site | Pode |
| Starlight | MIT | 0.43.2, 2026-11-26 | Visual "Docs" do site | Pode |
| `create-turbo` + exemplos (`basic`, `with-vitest`, `with-vite-react`) | MIT | 2.11.13, 2026-11-18 | Esqueleto do monorepo; `basic` traz AGENTS.md | Pode |
| CLI do shadcn (`init --monorepo`, blocks) | MIT | 4.23.1, 2026-11-25 | `packages/ui`, blocks de dashboard, login, sidebar | Pode |
| AI Elements do shadcn/ui | MIT | out/2026 | Visuais de chat de IA | Pode |
| Better-T-Stack | MIT | 3.49.3, 2026-11-30 | Gerador de referência (Hono, oRPC, Drizzle, Better Auth, Turborepo) | Pode; aprender com ele, não depender |
| create-t3-turbo / create-t3-app | MIT | último commit dez/2025 | Só referência de arquitetura | Pode, parado |
| ixartz/Next-js-Boilerplate | MIT (edição grátis) | 6.4.3, 2026-12-02 | Referência de AGENTS.md, oxlint, knip, lefthook | Pode (só o repo grátis) |
| nextjs/saas-starter | MIT | último commit 2025-12-11 | Referência do visual SaaS (preços, time) | Pode, parado |
| vercel/chatbot | Apache-2.0 | push 2026-11-03 | Referência do visual de chat de IA | Pode, com NOTICE |
| satnaing/shadcn-admin | MIT | push 2026-11-29 | Visuais de dashboard, configurações, admin | Pode |
| electron-vite quick-start (`react-ts`) | MIT | 6.0.0, 2026-10-14 | Base do desktop | Pode |
| Electron Forge 8 (`vite --typescript`) | MIT | 8.0.1, 2026-09-29 | Referência de empacotamento | Pode |
| create-tauri-app (`react-ts`) | Apache-2.0 / MIT | 4.7.5, 2026-10-09 | Alternativa do desktop | Pode |
| create-hono (`nodejs`) | MIT | 2026-11 | Base do backend | Pode |
| FastAPI full-stack-template | MIT | 0.12.0, 2026-08-12 | Referência de backend Python (uv, SQLModel, Alembic, pytest, `.claude/skills`) | Pode (agora só referência) |
| Axum (tokio-rs/axum) + seus `examples/` | MIT | 0.8.9, 2026-04-14 (repo com push em 2026-11-30) | Base do backend Rust | Pode |
| Loco (loco-rs/loco) | Apache-2.0 | 1.3.1, 2026-11-06 | Gerador estilo Rails sobre o Axum; referência para jobs, e-mails, auth | Pode; referência (D11) |
| Actix Web | Apache-2.0 / MIT | actix-http 3.22.2, 2026-12-01 | Alternativa Rust considerada | Pode; não escolhido |
| create-vite / TanStack CLI | MIT | 8.4.1 / 0.7x | Base do frontend | Pode |
| Launch UI (kit grátis), Magic UI (grátis) | MIT | 2026 | Seções de landing | Só as partes grátis |
| Diretório de temas do Astro, galeria de templates da Vercel | varia por tema | — | Links em "Mais templates" | Só link |

### Design systems

| Design system | Licença | Versão (2026-12-02) | Estilo | Código | Kit de IA | Ferramentas para agentes | Posição |
|---|---|---|---|---|---|---|---|
| **shadcn/ui** | MIT | CLI 4.23.1 | Tailwind 4 + variáveis CSS; Base UI por padrão desde 2026-07 (Radix e React Aria ainda oferecidos) | **do projeto, no repo** | **AI Elements** (21 padrões de agente + Trace, Code Block), MIT | servidor MCP, skill de agente, `llms.txt`, registries, 8 estilos, presets | 1 |
| assistant-ui | MIT | 0.15.38 | registry do shadcn, mesmas variáveis | do projeto | runtime de chat completo (threads, ramificação, AI SDK, LangGraph) | `llms.txt`, MCP de docs | 2 (complemento) |
| Mantine | MIT | 9.8.3 | CSS Modules, sem CSS-in-JS em runtime | pacote npm | nenhum (monta-se com as peças dele) | `llms.txt`, AGENTS.md no repo | 3 |
| HeroUI v3 | Apache-2.0 (Pro é pago) | 3.2.8 | Tailwind 4 | pacote npm | nenhum | `llms.txt`, MCP | 4 |
| daisyUI | MIT | 5.8.3 | plugin Tailwind, CSS puro, 35 temas | classes no repo | nenhum | docs em texto para IA | 5 (sites) |
| Chakra UI v3 | MIT | 3.38.0 | Emotion em runtime | npm | nenhum | MCP, `llms.txt` | 7 |
| Material UI / Ant Design | MIT | 9.6 / 6.7 | CSS-in-JS em runtime | npm | nenhum | parcial | 7 |
| Radix Themes, Park UI, Tremor, Origin UI | MIT / Apache-2.0 | pouca atividade em 2026 | — | — | — | — | 8 |
| Vercel AI Elements (repo) | Apache-2.0 | 1.9.1 | registry do shadcn | do projeto | migrou para o shadcn/ui; repo descontinuado no fim de 2026-11 | — | não começar nele |
| LlamaIndex chat-ui | MIT | arquivado em 2026-11-03 | — | — | — | — | evitar |

> [!TIP]
> **Por que shadcn/ui primeiro:** o código é copiado para o projeto, então agentes o leem e mudam como o resto do código; tem servidor MCP, skill e `llms.txt` próprios; seus temas são variáveis CSS, exatamente o que o kit do Mockups lê (`MockupModel.extractTokens`); e desde outubro de 2026 o kit de chat de IA de que o owner gosta (AI Elements) faz parte dele, sob MIT.

### Tabela de licenças

O que o Craftorio pode distribuir (embutir num template, ou baixar numa versão fixada) e o que só pode linkar.

| Fonte | Licença | Distribuir? | Nota |
|---|---|---|---|
| shadcn/ui, seus blocks e AI Elements | MIT | **Sim** | manter o aviso |
| Base UI, Radix, React Aria, ícones Lucide | MIT / Apache-2.0 / ISC | **Sim** | |
| Next.js, Astro, Starlight, Vite, Turborepo, TanStack, Hono, oRPC, tRPC, Electron, electron-vite, Electron Forge | MIT | **Sim** | |
| Tauri, create-tauri-app | Apache-2.0 / MIT | **Sim** | |
| Drizzle, Prisma, Playwright | Apache-2.0 | **Sim** | NOTICE |
| FastAPI, uv, ruff | MIT / Apache-2.0 | **Sim** | |
| Axum, Tokio, Tower | MIT | **Sim** | |
| SQLx, utoipa, Loco, Actix Web | MIT OR Apache-2.0 / Apache-2.0 | **Sim** | NOTICE para Apache-2.0 |
| vercel/chatbot, vercel/ai-elements | Apache-2.0 | **Sim** | NOTICE; ai-elements descontinuado |
| assistant-ui, Mantine, daisyUI, HeroUI (grátis), Chakra, MUI (templates grátis), Ant Design, Magic UI (grátis), Launch UI (grátis), Tremor | MIT / Apache-2.0 | **Sim** | |
| satnaing/shadcn-admin, nextjs/saas-starter, boilerplates grátis do ixartz, create-t3-* | MIT | **Sim** | |
| Fontes (Inter, Geist etc.) | OFL-1.1 | **Sim** | texto da OFL no NOTICE |
| Tailwind Plus (antigo Tailwind UI) | proprietária; proíbe construtores de sites | **Não**, só link | confirmado |
| shadcnblocks.com | MIT **+ Commons Clause**; a licença paga proíbe ferramentas de IA e construtores | **Não**, só link | |
| Aceternity UI | sem licença open source; proíbe redistribuir | **Não**, só link | |
| Magic UI Pro, HeroUI Pro, Chakra UI Pro, temas da MUI Store | proprietárias | **Não**, só link | |
| Once UI Magic Portfolio | CC BY-NC 4.0 | **Não** | não comercial |
| Diretório de temas do Astro, galeria da Vercel | varia; os temas em destaque do Astro são pagos | **Caso a caso**, link por padrão | conferir cada um antes de copiar |
| StackBlitz WebContainers (para prévias) | uso comercial exige licença | **Não usado** | |
| Repositórios sem licença (p. ex. starter kits "agentic" vistos no GitHub) | nenhuma | **Não** | só ideias |

### O que todo boilerplate traz

Do estudo de convenções para agentes (fontes no fim), cada template tem:

1. **`AGENTS.md`** na raiz, escrito por pessoas, com no máximo umas 150 linhas: os comandos (instalar, dev, `check`, um arquivo de teste, todos os testes, E2E), uma linha por pasta de topo e por módulo, as convenções que não são óbvias, armadilhas, links para `docs/`. Sem texto de visão geral, nada gerado.
2. **`CLAUDE.md`** só com `@AGENTS.md` (o Claude Code só lê o AGENTS.md sozinho quando não há CLAUDE.md), e `.gemini/settings.json` apontando para o AGENTS.md. Um `AGENTS.md` curto por módulo.
3. Blocos de agente mantidos pelos frameworks ligados (`agentRules` do Next.js, `agentGuidance` do Turborepo, os arquivos de agente do Astro): indexam a documentação da versão instalada, que os evals da Vercel acharam a forma mais eficaz de contexto.
4. **Scripts**: `check` (checagem de formato, lint, tipos, fronteiras de módulo, dependências sem uso; nunca reescreve arquivo, então o passo de check do Craftorio o roda), `fix`, `test`, `test <arquivo>`, `e2e`, `dev`, `build`.
5. **Ferramentas**: TypeScript strict, **Biome 2** (lint + formatação, estável, uma ferramenta só), `tsc --noEmit`, Vitest, Playwright, knip. Rust: `cargo fmt --check`, `cargo clippy -D warnings`, `cargo nextest` (o passo de check do Craftorio já conhece o cargo, #82).
6. **Módulos com contrato**: `modules/<nome>/contract.ts` + `index.ts`, slices em `features/<slice>/`, e uma regra de fronteiras no `check` (dependency-cruiser, que funciona com o Biome) que recusa imports profundos, como o #172 faz com o engine do Craftorio.
7. **Contrato tipado do front ao back**: oRPC (OpenAPI gerado) nas stacks TypeScript, o OpenAPI do utoipa em Rust (um frontend gera seu cliente a partir dele).
8. **`.claude/settings.json`** com um hook `Stop` rodando o `check` e regras de bloqueio para `.env*` e pastas geradas; **lefthook** rodando uma checagem rápida dos arquivos em stage no commit.
9. **`.mcp.json`** só com o que a stack usa, versões fixadas: MCP do shadcn em projetos shadcn, `next-devtools-mcp` no Next.js. (Cada pessoa aprova os servidores MCP do projeto na primeira vez.)
10. **`.env.example`** e um módulo de env validado; `.devcontainer/devcontainer.json` para agentes na nuvem.
11. **`.github/workflows/ci.yml`** (instalar → check → test → e2e) quando a resposta de CI não é "nenhum"; `dependabot.yml`.
12. **`docs/`**: `architecture.md` (o mapa de módulos e contratos), `adr/0001-record-architecture-decisions.md`, `specs/README.md` (a convenção `docs/work/<data>-<slug>/` que o write-doc do Craftorio já usa).
13. **`.craftorio/project.yaml`**: `version: 1`, os workflows que o wizard escolhe depois, `template: { id, version, look }`; e **`kit/`** para o Mockups (R7).
14. **Não traz**: `llms.txt` (sem uso num app), AGENTS.md gerado em massa, ensaios longos sobre testes no AGENTS.md (aumentam custo sem ganho de acerto), arquivos de regras duplicados por ferramenta.

![O layout comum dos templates full-stack](images/boilerplate-layout.svg)

## Catálogo recomendado

Seis tipos × uma stack recomendada (★) e uma alternativa × design systems × visuais. O **release 1** está em negrito; o resto vem depois do feedback do release 1.

| Tipo | Stack | Design systems | Visuais (templates) | Fontes do upstream copiadas |
|---|---|---|---|---|
| Landing page | **★ Astro 7 + Tailwind 4** | **shadcn/ui** · daisyUI | **Lançamento de produto** · **SaaS com preços** · Lista de espera · Evento | create-astro, shadcn (astro), Launch UI grátis, Magic UI grátis |
| | Next.js 16 estático | shadcn/ui | os mesmos visuais | create-next-app, shadcn |
| Site institucional | **★ Astro 7 content collections + i18n (en, pt-BR)** | **shadcn/ui** · daisyUI | **Empresa** · **Blog / revista** · Portfólio · Docs (Starlight) | Astro `blog`, `portfolio`, `starlog`, Starlight |
| | Next.js 16 + MDX | shadcn/ui | Empresa · Blog | create-next-app |
| App web (monorepo) | **★ Next.js 16 + Hono + oRPC + Drizzle + Better Auth** | **shadcn/ui + AI Elements** · Mantine | **Dashboard** · **Chat de IA** · SaaS · Admin / CRUD · **Só autenticação** · **Em branco** | create-turbo, create-next-app, blocks do shadcn, AI Elements, shadcn-admin, saas-starter (ref.), vercel/chatbot (ref.) |
| | SPA Vite + TanStack Router + a mesma API | shadcn/ui + AI Elements · Mantine | Dashboard · Chat de IA · Em branco | create-vite, TanStack CLI |
| App desktop (monorepo) | **★ Electron 45 + electron-vite 6 + núcleo local Hono/IPC** | **shadcn/ui + AI Elements** | **Workspace (sidebar + painéis)** · **Assistente de IA** · Em branco | electron-vite quick-start, shadcn |
| | Tauri 2 + React | shadcn/ui + AI Elements | Workspace · Em branco | create-tauri-app |
| Backend | **★ Rust: Axum + utoipa + SQLx (workspace Cargo)** | — | **API inicial** (um módulo, auth, health, OpenAPI) | exemplos do Axum, Loco (referência) |
| | Hono 4 + zod-OpenAPI + Drizzle | — | API inicial | create-hono |
| Frontend | **★ Vite 8 + React 19 + TanStack Router/Query** | **shadcn/ui + AI Elements** · Mantine | **Dashboard** · Chat de IA · **Em branco** | create-vite, TanStack CLI, blocks do shadcn |
| | Next.js 16 SPA estática | shadcn/ui | Dashboard · Em branco | create-next-app |

O release 1 tem portanto **6 bases** (uma por tipo) e **13 visuais**, todos em shadcn/ui; cerca de 65 imagens de prévia.

**Temas.** Dentro do shadcn/ui, o passo Design system também oferece o estilo (os 8 estilos do shadcn: Vega, Nova, Maia, Lyra, Mira, Luma, Sera, Rhea) e um preset de cor. Eles mudam só os tokens do `globals.css` e as classes dos componentes, então não precisam de template extra; as prévias são geradas por estilo só para o visual padrão, e os outros mostram uma amostra de cor.

**Chat de IA.** Os visuais de IA usam o AI Elements do shadcn com o Vercel AI SDK e um provedor escolhido por variáveis de ambiente (nenhuma chave no template; o chat responde de um mock local até haver uma, então o teste smoke passa offline). O assistant-ui é oferecido como opção do visual de chat quando a pessoa quer threads e ramificação.

## Decisões

| Requisito | Decisões |
|---|---|
| R1–R4 Passos do wizard | D1, D7 |
| R5, R13 Criar, simulação | D2, D6 |
| R6 Pronto para agentes | D8 |
| R7 Kit do Mockups | D9 |
| R8 Licenças | D3 |
| R9–R11 Catálogo, atualizações, offline | D3, D4 |
| R3, R14 Prévias | D5 |
| R12 Importar | D10 |
| R2 Alternativa de backend | D11 |

### D1 · Quantos passos novos
- [x] **A · Cinco passos, como pedido: Tipo, Stack, Design system, Template, Nome** · decidido pelo owner
  - **+** Uma escolha por tela; o passo de design system tem espaço para os cards, o estilo e a cor.
  - **−** Oito pílulas no stepper (o de hoje tem quatro): as pílulas precisam de um layout compacto.
- [ ] **B · Três passos: Tipo, Stack, Visual (chips de design system sobre a galeria de templates), depois Nome**
  - **+** A galeria muda conforme os chips.
  - **−** Duas escolhas numa tela.
- [ ] **C · Uma galeria de tudo**
  - **+** Mais rápido para quem sabe o que quer.
  - **−** Mais de 30 cards; tipo e stack escondidos em filtros.

> [!TIP]
> **Decidido (owner, 2026-12-02):** A, cinco passos. Stack, design system e template vêm pré-selecionados, então o caminho comum continua Tipo → Próximo → Próximo → um template → Nome.

### D2 · Como um projeto é gerado
- [ ] **A · Rodar os CLIs do upstream na máquina da pessoa** (`create-next-app`, `shadcn init`, `create-astro`…)
  - **+** Sempre o upstream mais novo.
  - **−** Precisa de rede; lento; mudanças do upstream quebram o wizard sem aviso; o resultado nunca é testado antes de chegar às pessoas.
- [x] **B · Desempacotar um template fixado e testado do catálogo** · recomendado
  - **+** Offline, rápido, determinístico, testado em três sistemas antes do release.
  - **+** Os mesmos arquivos em simulação e no E2E.
  - **−** Os templates ficam atrás do upstream até o próximo release do catálogo; o repositório de templates precisa de cuidado.
- [ ] **C · Pedir a um agente que monte o projeto**
  - **+** Tudo é possível.
  - **−** Custa dinheiro, não é reproduzível, e é exatamente o problema que este item resolve.

> [!TIP]
> **Recomendação:** B. Os CLIs do upstream continuam rodando, mas no `vendor.js` do repositório de templates, numa versão fixada, revisados num PR.

### D3 · Onde os templates vivem
- [ ] **A · Neste repositório (`templates/`)**
  - **+** Um repositório, um release.
  - **−** Toda mudança de template passa pela suíte pesada deste repositório; o CI dos templates (instalar em três sistemas) atrasaria toda run; o app cresce.
- [x] **B · Um repositório MIT separado, embutido no app por release, opcionalmente atualizado pelos releases dele** · decidido pelo owner (`craftorio-app-templates`)
  - **+** CI e ritmo próprios; o app fixa um release por versão e sha256.
  - **+** Checagem de licenças e screenshots ficam onde os templates estão.
  - **−** Mais um repositório para manter e lançar.
- [ ] **C · Baixado do upstream na hora de criar** (degit de cada fonte num commit fixado)
  - **+** Nenhum código copiado.
  - **−** Precisa de rede; várias fontes por projeto; nenhum lugar único para testar a combinação.

> [!TIP]
> **Recomendação:** B, com o snapshot embutido como fallback offline e atualizações desligadas por padrão.

### D4 · Atualizar templates
- [x] **A · Com o app, mais um download opcional de releases mais novos da mesma major** · recomendado
  - **+** Funciona offline; o opt-in mantém o comportamento do app previsível.
  - **−** Quem nunca atualiza o app fica com templates antigos.
- [ ] **B · Sempre baixar o mais novo na hora de criar**
  - **+** Templates mais novos.
  - **−** O wizard depende da rede e de um release que ninguém testou com aquela versão do app.

### D5 · Prévias
- [x] **A · Screenshots gerados pelo CI do repositório de templates, mais uma prévia estática ao vivo opcional** · recomendado
  - **+** Offline, instantâneo, sem questão de licença ou rede.
  - **−** Imagens para regerar a cada release (automático).
- [ ] **B · Embed de StackBlitz / WebContainers**
  - **+** Um app rodando de verdade.
  - **−** Rede, isolamento cross-origin, e licença comercial para uso comercial.
- [ ] **C · Gerar o template localmente sob demanda**
  - **+** Exato.
  - **−** Minutos e uma instalação pela rede antes de a pessoa ter escolhido algo.

### D6 · Instalar dependências
- [x] **A · Perguntado no passo Nome, marcado quando há rede, rodado como job do onboarding com log** · decidido pelo owner
  - **+** O projeto fica utilizável na hora; o comando aparece antes de rodar.
  - **−** Mais um job no estado do onboarding.
- [ ] **B · Nunca: a primeira run instala**
  - **+** Nada novo.
  - **−** A primeira run falha no check até algo instalar; Mockups e Rodar localmente esperam.

### D7 · Passo Stack quando um tipo tem uma stack só
- [x] **A · Sempre mostrado, recomendada pré-selecionada** · recomendado
  - **+** A pessoa vê o layout e os comandos antes de criar.
  - **−** Um clique a mais.
- [ ] **B · Pulado quando há uma escolha só**
  - **+** Mais rápido.
  - **−** O layout nunca aparece.

### D8 · Ferramenta de lint e formatação nos templates
- [x] **A · Biome 2** · decidido pelo owner
  - **+** Uma ferramenta estável para lint e formatação, rápida, suportada pelo create-next-app.
  - **−** Menos regras com tipos que o oxlint.
- [ ] **B · oxlint (com tipos, estável desde 2026-07) + oxfmt (beta)**
  - **+** O que os starters mais novos usam; regras com tipos.
  - **−** O formatador ainda é beta.
- [ ] **C · ESLint + Prettier**
  - **+** O mais conhecido.
  - **−** Lento; duas ferramentas e muitos plugins.

### D9 · Kit do Mockups de um projeto novo
- [x] **A · O template traz seu kit; criar o projeto o copia** · recomendado
  - **+** O Mockups funciona desde o primeiro minuto, sem run paga.
  - **−** O kit precisa ser regerado quando o visual muda (no CI do repositório de templates, com o passo de máquina grátis mais uma run de `ui-kit-map` por visual por release).
- [ ] **B · Rodar `ui-kit-map` depois de criar**
  - **+** Nada a manter nos templates.
  - **−** Uma run paga por projeto novo, antes de a pessoa ter mudado algo.

### D10 · Projetos importados
- [x] **A · Sem templates para importação; um item posterior oferece "adicionar arquivos de agente" como branch revisada** · recomendado
  - **+** Respeita o #249: nada é escrito no repositório de alguém sem revisão.
- [ ] **B · Oferecer aplicar as ferramentas de um template a um repositório importado**
  - **+** Arquivos de agente para projetos existentes.
  - **−** Mesclar um template numa base de código existente é uma mudança de código, não um template: pertence a um workflow.

### D11 · A alternativa de backend em Rust
O owner pediu um framework Rust (2026-12-02). Qual?
- [x] **A · Axum 0.8 + utoipa + SQLx, num workspace Cargo** · recomendado
  - **+** O framework do time do Tokio, MIT, o mais usado em APIs Rust novas em 2026; middleware Tower; o código web Rust que os agentes mais viram.
  - **+** Um crate por módulo (`modules/<nome>/`, o `lib.rs` é o contrato, o resto `pub(crate)`): o compilador impõe as fronteiras para as quais o #172 precisa de uma regra de lint.
  - **−** Um roteador, não um framework completo: auth, jobs e migrações são escolhidos e ligados pelo template.
- [ ] **B · Loco 1.3 (estilo Rails, sobre o Axum)**
  - **+** Geradores, jobs, e-mails e auth incluídos; Apache-2.0, ativo.
  - **−** Convenções e CLI próprios; menos código no treino dos agentes; os geradores se sobrepõem ao que os agentes do Craftorio fazem.
- [ ] **C · Actix Web**
  - **+** O mais rápido sob carga alta; crates próprios de sessão, CORS e multipart.
  - **−** Idiomas próprios da era dos atores; menos projetos novos que o Axum.

> [!TIP]
> **Recomendação:** A. **Decidido (owner, 2026-12-03):** Rust primeiro: o Axum é o ★ do tipo backend e o Hono a alternativa (Q12). Os templates web e desktop mantêm a API em Hono. O template precisa do Rust (rustup) na máquina; o wizard confere o `cargo` como confere gh / glab e diz como instalar.

## Riscos

> [!WARNING]
> **O upstream anda rápido.** O shadcn trocou suas primitivas padrão (Radix → Base UI) e os nomes dos estilos dentro de 2026, e o AI Elements mudou de repositório em novembro. Um release do catálogo fixa tudo; o job noturno do repositório de templates instancia cada template com o upstream mais novo e abre uma issue quando quebra, então uma atualização é um PR revisado, não uma surpresa.

> [!WARNING]
> **Windows.** pnpm, navegadores do Playwright, módulos nativos do Electron e Postgres se comportam diferente no Windows. O CI de todo template roda em Windows, macOS e Linux; o template web usa PGlite (Postgres em WASM) em dev e nos testes, sem servidor de banco.

> [!WARNING]
> **Rust no Windows.** O template Rust precisa do rustup e, no Windows, das build tools do MSVC; o primeiro `cargo build` leva minutos. O wizard avisa no passo Stack, a instalação é perguntada, e o CI guarda a pasta target em cache.

> [!WARNING]
> **Licenças podem mudar.** Uma fonte pode passar a uma licença restritiva depois (o shadcnblocks adicionou uma Commons Clause; o Aceternity nunca teve licença). O código copiado mantém a licença da versão copiada; `licences.js` roda em todo PR e release, e as notas do release listam toda fonte e licença.

> [!WARNING]
> **Custo de manutenção.** 6 bases e 13 visuais para manter verdes. O release 1 fica só com shadcn; um template sem CI verde por 30 dias some da galeria pelo gerador do catálogo.

> [!WARNING]
> **Tamanho do app.** Tarballs embutidos (sem `node_modules`) têm uns 0,2–1 MB cada, prévias cerca de 60 × 60 KB: 6–10 MB no total. Prévias ao vivo (exports estáticos) ficam só no catálogo baixado se estourarem o orçamento do app.

> [!WARNING]
> **AGENTS.md desatualizado.** O AGENTS.md de um template pode discordar do código depois de uma atualização do upstream. Um passo do CI confere que todo comando listado existe no `package.json` e roda, e que todo módulo citado existe.

## Perguntas em aberto para o owner

O owner respondeu em 2026-12-02; a Q9 e a Q12 em 2026-12-03. Nenhuma pergunta aberta.

**Q1. Onde os templates vivem?**
**Recomendado:** um repositório MIT separado, embutido por release, atualizações opcionais (D3, D4).
**Decidido (owner, 2026-12-02):** um repositório só de templates, `eduardogalbiati/craftorio-app-templates`.

**Q2. Cinco passos como pedido, ou três (Tipo, Stack, Visual)?**
**Recomendado:** três.
**Decidido (owner, 2026-12-02):** cinco passos (D1). O mock agora mostra Design system e Template como duas telas.

**Q3. Quais design systems no release 1?**
**Recomendado:** só shadcn/ui (com AI Elements, seus 8 estilos e presets de cor); depois Mantine e daisyUI.
**Decidido (owner, 2026-12-02):** como recomendado: primeiro shadcn/ui, depois o resto.

**Q4. Desktop: Electron ou Tauri?**
**Recomendado:** Electron + electron-vite como ★, Tauri 2 como alternativa.
**Decidido (owner, 2026-12-02):** Electron como padrão.

**Q5. App web: Next.js ou SPA Vite como ★?**
**Recomendado:** Next.js, com a SPA Vite como alternativa.
**Decidido (owner, 2026-12-02):** como recomendado.

**Q6. Alternativa de backend?**
**Recomendado:** FastAPI + uv (Python).
**Decidido (owner, 2026-12-02):** um framework Rust. Proposta: Axum + utoipa + SQLx num workspace Cargo (D11).

**Q7. Biome ou oxlint + oxfmt?**
**Recomendado:** Biome 2 agora; rever quando o oxfmt ficar estável.
**Decidido (owner, 2026-12-02):** Biome (D8).

**Q8. "Instalar dependências agora" marcado por padrão?**
**Recomendado:** sim, com rede.
**Decidido (owner, 2026-12-02):** sim (D6).

**Q9. O template de chat de IA também oferece o assistant-ui?**
O template de chat de IA é feito com o AI Elements do shadcn: as peças de uma tela de chat (balões de mensagem, a caixa de prompt, chamadas de ferramenta, fontes), mas quem guarda a conversa é o código do próprio projeto. O assistant-ui é outra biblioteca grátis (MIT), também feita para o shadcn, que acrescenta o motor por trás do chat: conversas salvas como threads, editar uma mensagem e ramificar a partir dela, reconectar a uma resposta em andamento, adaptadores prontos para o Vercel AI SDK e o LangGraph. A pergunta: o template de chat deve ter uma caixa "Motor de chat completo (assistant-ui)" que o adiciona, ou só o AI Elements?
**Recomendado:** só o AI Elements no release 1 (menos peças, tudo shadcn); o assistant-ui como essa caixa opcional depois, se as pessoas pedirem threads e ramificação.
**Decidido (owner, 2026-12-03):** como recomendado.

**Q10. Um editor de tema (tweakcn, Apache-2.0) no passo Design system?**
**Recomendado:** não no release 1; um link para o tweakcn.
**Decidido (owner, 2026-12-02):** como recomendado.

**Q11. Links em "Mais templates" para fontes pagas ou sem licença?**
**Recomendado:** não.
**Decidido (owner, 2026-12-02):** não.

**Q12. Backend ★: Hono (TypeScript) ou Axum (Rust)?**
**Recomendado:** Hono como ★ e Axum como alternativa: os templates web e desktop já compartilham uma API TypeScript, e quem escolhe "Backend" num wizard costuma esperar a stack do resto do projeto. Se o owner quiser Rust primeiro, as duas linhas trocam.
**Decidido (owner, 2026-12-03):** Rust primeiro. Axum é o ★, Hono a alternativa.

## Fontes

As mesmas do [spec.md](spec.md#sources), conferidas em 2026-12-02.
