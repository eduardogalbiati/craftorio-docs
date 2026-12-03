---
item: 2026-12-02-project-templates
issue: "none yet (proposal; no issue opened)"
doc_stage: design
status: accepted          # all owner questions answered (2026-12-02, Q9 and Q12 on 2026-12-03)
intent: intent.md (proposed)
approver: Eduardo Galbiati (product owner, tech lead)
date: 2026-12-02
translation: spec.pt-BR.md
---

# Spec: new projects from templates

"Create new project" gains four steps before the name: **Type**, **Stack**, **Design system** and **Template** (five with Name and place, the owner's choice of 2026-12-02). What they pick is a template from a versioned, MIT-licensed catalogue that ships inside the app. The engine unpacks it into the new folder, in one first commit, with no model call.

![The new steps of the wizard](images/wizard-steps.svg)

## Requirements

**R1. Type.** After "Create new project", the wizard asks the project's type: Landing page, Institutional site, Web app (full-stack monorepo), Desktop app (full-stack monorepo), Backend (generic), Frontend (generic). "Start empty" (README only, or nothing) keeps today's path. The type sets the project's `kind` (#57): landing page, site and frontend → `frontend`; web and desktop → `full-stack`; backend → `backend`.

**R2. Stack.** For the type, the wizard shows the recommended stack and one alternative (catalogue below), each with its layout, its commands and its licence. The recommended one is preselected.

**R3. Design system, then Template.** For every type but Backend, two steps. **Design system** shows the design systems the stack supports as cards (release 1: shadcn/ui + AI Elements, shadcn/ui, no design system; the later ones greyed with "later"), and under them the shadcn style and colour preset. **Template** shows the templates (the "looks" of the catalogue) of that stack and design system as a gallery of screenshots in the chosen style and colour. A card opens a preview with its screens (light and dark, desktop and phone width). Nothing is installed and nothing is downloaded to show them.

**R4. Name and place.** Today's create step (name, folder `<workspace>/repos/<slug>`, where changes land, CI, release, private remote), plus a summary of what will be written (template, version, design system, number of files) and **"Install dependencies now"** with the command it runs.

**R5. Create.** `onboarding:create` takes `template: { id, version, designSystem, look, options }`. The engine unpacks that template's files into the new folder, fills its placeholders, writes its NOTICE, makes `git init` on `main` and **one** first commit, and only then (if asked) creates the remote. A failure removes the folder and the project, as today. The answers of R4 shape what is written: CI "none" leaves `.github/workflows/` out.

**R6. Ready for agents.** Every template, once created and installed, passes its own `check` and `test` in under 60 s on a fresh project, and ships: `AGENTS.md` (≤ 150 lines), `CLAUDE.md` with `@AGENTS.md`, `.craftorio/project.yaml`, a Playwright smoke test tagged `@smoke` (UI types), `docs/architecture.md`, `.env.example`, and modules with a public contract that `check` enforces. Craftorio's run defaults find `check_command`, `test_command` and `e2e_command` with no question.

**R7. Mockups kit.** A UI template carries `kit/` (`tokens.css`, `components.css`, `components.html`, `kit.json` with each component's `file:line` in the template). Creating the project writes it into `<workspace>/mockups/<project-id>/kit/` in one "Kit from template" commit, so Mockups has a kit at once and no `ui-kit-map` run is needed until the code changes.

**R8. Licences.** Every file of a template is under MIT, Apache-2.0, BSD-2/3-Clause, ISC or 0BSD (fonts: OFL-1.1; icons: MIT or ISC). Each template lists its sources and their licences in `template.yaml`; the project gets them in `NOTICE.md`. The templates repository's CI refuses any other licence, including in the production dependency tree. Sources under other terms are only linked from the gallery ("More templates") and never downloaded by Craftorio.

**R9. Catalogue in the app.** The app bundles one release of the catalogue (`resources/templates/`: `catalog.json`, one `.tar.gz` per template, the preview images), pinned by version and sha256 at build time. Creating a project needs no network.

**R10. Catalogue updates.** With the network up, Craftorio may download a newer catalogue release of the same major from the templates repository's GitHub releases into `<workspace>/templates/<version>/`, checking each file's sha256 against the release's `catalog.json`. The newest valid one wins; the bundled one is the fallback. Off by default: Settings › Projects › "Get new templates".

**R11. Offline.** Offline, the wizard works with the bundled (or last downloaded) catalogue. "Install dependencies now" is unchecked and says why; the project is created, and the Next steps card offers "Install dependencies" later.

**R12. Import is unchanged.** Importing a repository, a folder or a Git URL never writes a template. A later, separate item may offer to **add** agent files (AGENTS.md, `.craftorio/project.yaml`) to an imported repository, always as a reviewed change on a branch, never directly (owner's rule, #249).

**R13. Simulation.** Under `CRAFTORIO_SIMULATION_ONLY=1` the engine unpacks the same files and commits them, but never installs, never pushes, never downloads a catalogue. E2E scenarios cover the three new steps with the bundled catalogue.

**R14. Live preview (optional).** A template may ship a static export (`preview/`, plain HTML, CSS and images, no script from the network). "Live preview" shows it in a sandboxed frame with Craftorio's mockup CSP (no network).

## Design

### The Design system and Template steps (mock)

![Design system: cards, style and colour](images/mock-design.png)

![Template: the gallery of screenshots](images/mock-template.png)

All six screens are in [plan.md](plan.md#the-mock) and in the clickable [mockups/wizard.html](mockups/wizard.html).

### Where templates live: a templates repository, bundled by release

![Where templates live and how they reach a new project](images/pipeline.svg)

A new public repository, `eduardogalbiati/craftorio-app-templates` (MIT), holds one folder per template. Upstream code (shadcn/ui components, AI Elements, create-* output) is **vendored into it at a pinned version** by a script, reviewed like any other change, and tested there. Craftorio never runs `create-next-app` or `shadcn add` on the person's machine to create a project: that would need the network, change with every upstream release, and could not be tested before it reaches people.

```
craftorio-app-templates/
  templates/
    web-next-hono/
      template.yaml          id, type, stack, version, design systems, looks, sources + licences, placeholders
      files/                 the project as it is written (placeholders {{name}}, {{slug}}, {{year}})
      looks/
        shadcn-ai/
          dashboard/         the files that look adds or replaces (pages, theme, sample data)
          ai-chat/
      kit/                   the Mockups kit of each look (R7)
      preview/               static export per look (R14), screenshots made from it
  scripts/
    vendor.js                refreshes the vendored upstream code at a pinned version
    instantiate.js           the same unpack-and-fill code the engine uses (shared module)
    previews.js              Playwright: screenshots per look, 1280 and 390 px, light and dark
    licences.js              allow-list check of files and production dependencies
    catalog.js               catalog.json + tarballs + sha256
  .github/workflows/         per template: instantiate → install → check → test → build → e2e (Windows, macOS, Linux)
```

A template is **a base and its looks**: the base is the stack (layout, modules, tooling, AGENTS.md), a look is a design system plus a screen set (dashboard, AI chat, landing…). Instantiating writes the base, then the look's files over it. This keeps the number of things to test at "stacks + looks", not their product.

`template.yaml` (sketch):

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
  - { name: shadcn/ui, url: https://github.com/shadcn-ui/ui, licence: MIT, version: "<pinned>" }
  - { name: shadcn/ui AI Elements, url: https://ui.shadcn.com/docs/changelog/2026-10-ai-elements, licence: MIT, version: "<pinned>" }
  - { name: Base UI, url: https://github.com/mui/base-ui, licence: MIT, version: "<pinned>" }
placeholders: [name, slug, year, description]
options:
  ci: { none: { drop: [".github/workflows"] } }
```

### Versions and updates

- The catalogue has its own **semver**, independent of the app's and the engine's (as the app and the engine already are). A **major** changes `template.yaml`'s schema or `onboarding:create`'s; the app accepts only the majors it knows.
- Each template has its own version too, written into the new project's `.craftorio/project.yaml` (`template: { id, version, look }`), so a later item can say "your project came from web-next-hono 1.4.0" and offer upgrade notes.
- The app's build pins one catalogue release in `templates.lock.json` (version, URL, sha256); `scripts/fetch-templates.js` downloads it into `resources/templates/` at build time. A Craftorio release picks up a newer catalogue by changing that lock, through a normal PR.
- A created project is never "updated" by Craftorio: it belongs to the person from the first commit.

### Previews

- The templates repository's CI builds each look's static export and takes **screenshots with Playwright** (`scripts/previews.js`): 3–5 screens per look, 1280 px and 390 px wide, light and dark, saved as WebP (about 40–80 KB each). They are part of the release; the app shows them from disk.
- The export itself (`preview/`) is also in the release for the optional live preview (R14). StackBlitz/WebContainers embeds are not used: they need the network and WebContainers needs a commercial licence for commercial use.

### The engine

- A new module `packages/engine/domains/templates/` (its own entry, as #172's modules have): `catalog(ws)` (the bundled and downloaded catalogues, the newest valid per major), `files(templateRef)` (tarball read and sha256 checked), `instantiate(folder, ref, values)` (pure: writes the base, the look, the options; refuses a non-empty folder), `kitOf(ref)`.
- `project-onboarding.js` `create()` gains `template`. With it: `createProject` (fresh folder) → `instantiate` → `NOTICE.md` → `initOnMain` → `git add -A` → one commit "Create <name> from <template id> <version>" → the kit (R7) → the remote if asked → `install` if asked (the existing `depsCache.runCommand`, a job of the onboarding state with its own log, as the clone is today).
- `OnboardingModel`: for `source: 'new'`, the steps become `start → type → stack → design → template → repository → analysis → review`; `design` and `template` are skipped for backend, and `type` leads straight to `repository` for "start empty". `CREATE_ANSWERS.kind` is set by the type, no longer asked.
- The run defaults need nothing new: the template's `package.json` has `check`, `test` and `e2e` scripts, `playwright.config.ts` and `@smoke` tests, which `project-run-defaults.js` already reads.

## Research

All facts were checked on 2026-12-02 (versions from GitHub releases and npm, licences from each repository's LICENSE file). The raw notes, with a link for every line, are in the session's notes folder; the main sources are listed at the end.

### Stacks per type

| Type | Recommended | Alternative | Why |
|---|---|---|---|
| Landing page | **Astro 7** (7.4.14) + Tailwind 4 + shadcn/ui (`shadcn init -t astro`), Vitest, Playwright | Next.js 16.5 with static export | Ships no JavaScript by default; `create-astro` writes agent files unless `--no-ai`; Astro 7's dev server runs in the background when it detects an agent. Next.js has the most agent tooling but is heavy for one page. |
| Institutional site | **Astro 7** content collections (typed Markdown/MDX, i18n routing); Starlight 0.43 for a docs-like look | Next.js 16 + MDX | Content as files that agents edit easily; the official `blog`, `portfolio` and `starlog` examples are MIT. |
| Web app (full-stack monorepo) | **pnpm + Turborepo 2.11**: `apps/web` Next.js 16 (App Router), `apps/api` Hono 4, oRPC 1.17 contracts, Drizzle 0.45 + Postgres (PGlite in tests), Better Auth, shadcn/ui | Same monorepo with a **Vite 8 + React 19 + TanStack Router** SPA in `apps/web` | Next.js and Turborepo both write version-matched agent docs; oRPC gives typed contracts and OpenAPI; the API stays a plain Node service the desktop type can reuse. |
| Desktop app (full-stack monorepo) | **Electron 45 + electron-vite 6** (React + TS) in the same pnpm + Turborepo layout; the renderer is the web app's UI built as a SPA, IPC typed by the same contracts; Playwright `_electron` for E2E | **Tauri 2.13** (React + TS, Rust core) | All TypeScript (main, preload, renderer), which agents handle best, and Craftorio's own stack. Tauri gives far smaller binaries but adds Rust and a second toolchain. |
| Backend (generic) | **Rust: Axum 0.8** (Tokio) + utoipa (OpenAPI) + SQLx, `cargo nextest`, clippy, rustfmt (owner: Rust first, 2026-12-03) | **Hono 4** on Node 22 + zod OpenAPI + Drizzle, Vitest | Hono: small, typed, many runtimes, `llms.txt`; the pick for a backend that shares TypeScript with a front. Rust for speed, memory safety and one binary to ship; a Cargo workspace with one crate per module makes the module contract a compiler rule (`pub` API in `lib.rs`, the rest `pub(crate)`). FastAPI (Python) and NestJS 12 were the other candidates; Loco (Rails-like, on Axum) is noted in D11. |
| Frontend (generic) | **Vite 8 + React 19 + TanStack Router + TanStack Query** + shadcn/ui, Vitest, Playwright, typed API client from an OpenAPI file | Next.js 16 as a static SPA | Typed file routes, an official CLI with agent skills, the same UI kit as the web app. |

> [!NOTE]
> **No study compares agent success by layout** (vertical slices against layers, monorepo against several repositories). The case for modules with contracts rests on two things that are measured elsewhere: agents follow the output of a failing check, and a small AGENTS.md written by people lowers cost (arXiv:2601.20404: −28.6 % runtime, −16.6 % output tokens) while long or generated ones do not help (arXiv:2602.11988). So the boundaries are **enforced by `check`**, not only described.

### Starters and boilerplates

What Craftorio could reuse, as **source of vendored code in the templates repository** (never run on the person's machine).

| Starter | Licence | Last release (checked) | Use | Verdict |
|---|---|---|---|---|
| `create-next-app` 16.5 | MIT | 2026-12-02 | Base of `apps/web`; writes AGENTS.md + CLAUDE.md by default | Ship (pinned CLI output) |
| Next.js examples | MIT | same repo | Reference per integration | Ship, check each |
| `create-astro` 7 + official examples (`blog`, `portfolio`, `starlog`, `with-tailwindcss`, `with-vitest`) | MIT | 2026-12-01 | Base of landing and site | Ship |
| Starlight | MIT | 0.43.2, 2026-11-26 | "Docs" look of the site | Ship |
| `create-turbo` + examples (`basic`, `with-vitest`, `with-vite-react`) | MIT | 2.11.13, 2026-11-18 | Monorepo skeleton; `basic` ships AGENTS.md | Ship |
| shadcn CLI (`init --monorepo`, blocks) | MIT | 4.23.1, 2026-11-25 | `packages/ui`, dashboard, login, sidebar blocks | Ship |
| shadcn/ui AI Elements | MIT | Oct 2026 | AI chat looks | Ship |
| Better-T-Stack | MIT | 3.49.3, 2026-11-30 | Reference generator (Hono, oRPC, Drizzle, Better Auth, Turborepo) | Ship; learn from, not depend on |
| create-t3-turbo / create-t3-app | MIT | last commit Dec 2025 | Architecture reference only | Ship, stale |
| ixartz/Next-js-Boilerplate | MIT (free edition) | 6.4.3, 2026-12-02 | Reference for AGENTS.md, oxlint, knip, lefthook | Ship (free repo only) |
| nextjs/saas-starter | MIT | last commit 2025-12-11 | SaaS look reference (pricing, team) | Ship, stale |
| vercel/chatbot | Apache-2.0 | push 2026-11-03 | AI chat look reference | Ship with NOTICE |
| satnaing/shadcn-admin | MIT | push 2026-11-29 | Dashboard, settings, admin looks | Ship |
| electron-vite quick-start (`react-ts`) | MIT | 6.0.0, 2026-10-14 | Desktop base | Ship |
| Electron Forge 8 (`vite --typescript`) | MIT | 8.0.1, 2026-09-29 | Packaging reference | Ship |
| create-tauri-app (`react-ts`) | Apache-2.0 / MIT | 4.7.5, 2026-10-09 | Desktop alternative | Ship |
| create-hono (`nodejs`) | MIT | 2026-11 | Backend base | Ship |
| FastAPI full-stack-template | MIT | 0.12.0, 2026-08-12 | Python backend reference (uv, SQLModel, Alembic, pytest, `.claude/skills`) | Ship (reference only now) |
| Axum (tokio-rs/axum) + its `examples/` | MIT | 0.8.9, 2026-04-14 (repo pushed 2026-11-30) | Rust backend base | Ship |
| Loco (loco-rs/loco) | Apache-2.0 | 1.3.1, 2026-11-06 | Rails-like generator on Axum; reference for jobs, mailers, auth | Ship; reference (D11) |
| Actix Web | Apache-2.0 / MIT | actix-http 3.22.2, 2026-12-01 | Rust alternative considered | Ship; not chosen |
| create-vite / TanStack CLI | MIT | 8.4.1 / 0.7x | Frontend base | Ship |
| Launch UI (free kit), Magic UI (free) | MIT | 2026 | Landing sections | Ship free parts only |
| Astro themes directory, Vercel templates gallery | varies per theme | — | "More templates" links | Link only |

### Design systems

| Design system | Licence | Version (2026-12-02) | Styling | Code | AI kit | Agent tooling | Rank |
|---|---|---|---|---|---|---|---|
| **shadcn/ui** | MIT | CLI 4.23.1 | Tailwind 4 + CSS variables; Base UI by default since 2026-07 (Radix and React Aria still offered) | **owned, in the repo** | **AI Elements** (21 agent patterns + Trace, Code Block), MIT | MCP server, agent skill, `llms.txt`, registries, 8 styles, presets | 1 |
| assistant-ui | MIT | 0.15.38 | shadcn registry, same variables | owned | full chat runtime (threads, branching, AI SDK, LangGraph) | `llms.txt`, docs MCP | 2 (add-on) |
| Mantine | MIT | 9.8.3 | CSS Modules, no runtime CSS-in-JS | npm package | none (build with its parts) | `llms.txt`, AGENTS.md in its repo | 3 |
| HeroUI v3 | Apache-2.0 (Pro is paid) | 3.2.8 | Tailwind 4 | npm package | none | `llms.txt`, MCP | 4 |
| daisyUI | MIT | 5.8.3 | Tailwind plugin, pure CSS, 35 themes | classes in the repo | none | text docs for AI | 5 (sites) |
| Chakra UI v3 | MIT | 3.38.0 | Emotion at runtime | npm | none | MCP, `llms.txt` | 7 |
| Material UI / Ant Design | MIT | 9.6 / 6.7 | CSS-in-JS at runtime | npm | none | partial | 7 |
| Radix Themes, Park UI, Tremor, Origin UI | MIT / Apache-2.0 | little activity in 2026 | — | — | — | — | 8 |
| Vercel AI Elements (repo) | Apache-2.0 | 1.9.1 | shadcn registry | owned | moved into shadcn/ui; repo deprecated at the end of 2026-11 | — | do not start on it |
| LlamaIndex chat-ui | MIT | archived 2026-11-03 | — | — | — | — | avoid |

> [!TIP]
> **Why shadcn/ui first:** the code is copied into the project, so agents read and change it like the rest of the code; it has its own MCP server, skill and `llms.txt`; its themes are CSS variables, which is exactly what the Mockups kit reads (`MockupModel.extractTokens`); and since October 2026 the AI chat kit the owner likes (AI Elements) is part of it, under MIT.

### Licence table

What Craftorio may ship (bundle in a template, or fetch at a pinned version) and what it may only link to.

| Source | Licence | Ship? | Note |
|---|---|---|---|
| shadcn/ui, its blocks and AI Elements | MIT | **Yes** | keep the notice |
| Base UI, Radix, React Aria, Lucide icons | MIT / Apache-2.0 / ISC | **Yes** | |
| Next.js, Astro, Starlight, Vite, Turborepo, TanStack, Hono, oRPC, tRPC, Electron, electron-vite, Electron Forge | MIT | **Yes** | |
| Tauri, create-tauri-app | Apache-2.0 / MIT | **Yes** | |
| Drizzle, Prisma, Playwright | Apache-2.0 | **Yes** | NOTICE |
| FastAPI, uv, ruff | MIT / Apache-2.0 | **Yes** | |
| Axum, Tokio, Tower | MIT | **Yes** | |
| SQLx, utoipa, Loco, Actix Web | MIT OR Apache-2.0 / Apache-2.0 | **Yes** | NOTICE for Apache-2.0 |
| vercel/chatbot, vercel/ai-elements | Apache-2.0 | **Yes** | NOTICE; ai-elements deprecated |
| assistant-ui, Mantine, daisyUI, HeroUI (free), Chakra, MUI (free templates), Ant Design, Magic UI (free), Launch UI (free), Tremor | MIT / Apache-2.0 | **Yes** | |
| satnaing/shadcn-admin, nextjs/saas-starter, ixartz free boilerplates, create-t3-* | MIT | **Yes** | |
| Fonts (Inter, Geist, etc.) | OFL-1.1 | **Yes** | OFL text in NOTICE |
| Tailwind Plus (ex Tailwind UI) | proprietary; bans site builders | **No**, link only | confirmed |
| shadcnblocks.com | MIT **+ Commons Clause**; paid licence bans AI and builder tools | **No**, link only | |
| Aceternity UI | no open-source licence; no redistribution | **No**, link only | |
| Magic UI Pro, HeroUI Pro, Chakra UI Pro, MUI Store themes | proprietary | **No**, link only | |
| Once UI Magic Portfolio | CC BY-NC 4.0 | **No** | non-commercial |
| Astro themes directory, Vercel templates gallery | varies; featured Astro themes are paid | **Per item**, link by default | check each before vendoring |
| StackBlitz WebContainers (for previews) | commercial use needs a licence | **Not used** | |
| Repositories with no licence (e.g. agentic starter kits seen on GitHub) | none | **No** | ideas only |

### What every boilerplate ships

From the agentic-conventions study (sources at the end), each template has:

1. **`AGENTS.md`** at the root, written by people, at most about 150 lines: the commands (install, dev, `check`, one test file, all tests, E2E), one line per top-level folder and per module, the conventions that are not obvious, gotchas, links into `docs/`. No overview text, nothing generated.
2. **`CLAUDE.md`** with only `@AGENTS.md` (Claude Code reads AGENTS.md itself only when no CLAUDE.md exists), and `.gemini/settings.json` pointing at AGENTS.md. One nested `AGENTS.md` per module, short.
3. Framework-managed agent blocks left on (Next.js `agentRules`, Turborepo `agentGuidance`, Astro's agent files): they index the docs of the installed version, which Vercel's evals found the most effective form of context.
4. **Scripts**: `check` (format check, lint, types, module boundaries, unused dependencies; never rewrites a file, so Craftorio's check step runs it), `fix`, `test`, `test <file>`, `e2e`, `dev`, `build`.
5. **Tooling**: TypeScript strict, **Biome 2** (lint + format, stable, one tool), `tsc --noEmit`, Vitest, Playwright, knip. Rust: `cargo fmt --check`, `cargo clippy -D warnings`, `cargo nextest` (Craftorio's check step already knows cargo, #82).
6. **Modules with a contract**: `modules/<name>/contract.ts` + `index.ts`, slices in `features/<slice>/`, and a boundaries rule in `check` (dependency-cruiser, so it works with Biome) that refuses deep imports, as #172 does for Craftorio's engine.
7. **Typed front-to-back contract**: oRPC (OpenAPI generated) for TypeScript stacks, utoipa's OpenAPI for Rust (a frontend generates its client from it).
8. **`.claude/settings.json`** with a `Stop` hook running `check` and deny rules for `.env*` and generated folders; **lefthook** running a fast staged-file check on commit.
9. **`.mcp.json`** with only what the stack uses, versions pinned: shadcn MCP for shadcn projects, `next-devtools-mcp` for Next.js. (Each person approves project MCP servers the first time.)
10. **`.env.example`** and one validated env module; `.devcontainer/devcontainer.json` for cloud agents.
11. **`.github/workflows/ci.yml`** (install → check → test → e2e) when the CI answer is not "none"; `dependabot.yml`.
12. **`docs/`**: `architecture.md` (the module map and contracts), `adr/0001-record-architecture-decisions.md`, `specs/README.md` (the `docs/work/<date>-<slug>/` convention Craftorio's write-doc already uses).
13. **`.craftorio/project.yaml`**: `version: 1`, the workflows the wizard picks later, `template: { id, version, look }`; and **`kit/`** for Mockups (R7).
14. **Not shipped**: `llms.txt` (no use in an app), generated AGENTS.md dumps, long testing essays in AGENTS.md (they raise cost without accuracy), duplicate rule files per tool.

![The shared layout of the full-stack templates](images/boilerplate-layout.svg)

## Recommended catalogue

Six types × one recommended stack (★) and one alternative × design systems × looks. **Release 1** is in bold; the rest follows once release 1 has had feedback.

| Type | Stack | Design systems | Looks (templates) | Upstream sources vendored |
|---|---|---|---|---|
| Landing page | **★ Astro 7 + Tailwind 4** | **shadcn/ui** · daisyUI | **Product launch** · **SaaS with pricing** · Waitlist · Event | create-astro, shadcn (astro), Launch UI free, Magic UI free |
| | Next.js 16 static | shadcn/ui | same looks | create-next-app, shadcn |
| Institutional site | **★ Astro 7 content collections + i18n (en, pt-BR)** | **shadcn/ui** · daisyUI | **Company** · **Blog / magazine** · Portfolio · Docs (Starlight) | Astro `blog`, `portfolio`, `starlog`, Starlight |
| | Next.js 16 + MDX | shadcn/ui | Company · Blog | create-next-app |
| Web app (monorepo) | **★ Next.js 16 + Hono + oRPC + Drizzle + Better Auth** | **shadcn/ui + AI Elements** · Mantine | **Dashboard** · **AI chat** · SaaS · Admin / CRUD · **Auth only** · **Blank** | create-turbo, create-next-app, shadcn blocks, AI Elements, shadcn-admin, saas-starter (ref.), vercel/chatbot (ref.) |
| | Vite SPA + TanStack Router + the same API | shadcn/ui + AI Elements · Mantine | Dashboard · AI chat · Blank | create-vite, TanStack CLI |
| Desktop app (monorepo) | **★ Electron 45 + electron-vite 6 + local Hono/IPC core** | **shadcn/ui + AI Elements** | **Workspace (sidebar + panes)** · **AI assistant** · Blank | electron-vite quick-start, shadcn |
| | Tauri 2 + React | shadcn/ui + AI Elements | Workspace · Blank | create-tauri-app |
| Backend | **★ Rust: Axum + utoipa + SQLx (Cargo workspace)** | — | **API starter** (one module, auth, health, OpenAPI) | Axum examples, Loco (reference) |
| | Hono 4 + zod-OpenAPI + Drizzle | — | API starter | create-hono |
| Frontend | **★ Vite 8 + React 19 + TanStack Router/Query** | **shadcn/ui + AI Elements** · Mantine | **Dashboard** · AI chat · **Blank** | create-vite, TanStack CLI, shadcn blocks |
| | Next.js 16 static SPA | shadcn/ui | Dashboard · Blank | create-next-app |

Release 1 is therefore **6 bases** (one per type) and **13 looks**, all on shadcn/ui; about 65 preview images.

**Themes.** Inside shadcn/ui, the Design system step also offers the style (shadcn's 8 styles: Vega, Nova, Maia, Lyra, Mira, Luma, Sera, Rhea) and a colour preset. They change only `globals.css` tokens and the components' class names, so they need no extra template; the previews are rendered per style for the default look only, and the others show a swatch.

**AI chat.** The AI looks use shadcn's AI Elements with the Vercel AI SDK and a provider chosen by environment variables (no key in the template; the chat answers from a local mock until one is set, so the smoke test passes offline). assistant-ui is offered as an option of the AI chat look when the person wants threads and branching.

## Decisions

| Requirement | Decisions |
|---|---|
| R1–R4 Wizard steps | D1, D7 |
| R5, R13 Create, simulation | D2, D6 |
| R6 Ready for agents | D8 |
| R7 Mockups kit | D9 |
| R8 Licences | D3 |
| R9–R11 Catalogue, updates, offline | D3, D4 |
| R3, R14 Previews | D5 |
| R12 Import | D10 |
| R2 Backend alternative | D11 |

### D1 · How many new steps
- [x] **A · Five steps as asked: Type, Stack, Design system, Template, Name** · decided by the owner
  - **+** One choice per screen; the design system step has room for its cards, the style and the colour.
  - **−** Eight pills in the stepper (today's has four): the pills need a compact layout.
- [ ] **B · Three steps: Type, Stack, Look (design system chips over the template gallery), then Name**
  - **+** The gallery updates as the chips change.
  - **−** Two choices on one screen.
- [ ] **C · One gallery of everything**
  - **+** Fastest for someone who knows what they want.
  - **−** 30+ cards; the type and stack are hidden in filters.

> [!TIP]
> **Decided (owner, 2026-12-02):** A, five steps. The stack, design system and template come preselected, so the common path is still Type → Next → Next → a template → Name.

### D2 · How a project is generated
- [ ] **A · Run the upstream CLIs on the person's machine** (`create-next-app`, `shadcn init`, `create-astro`…)
  - **+** Always the newest upstream.
  - **−** Needs the network; slow; upstream changes break the wizard without warning; the result is never tested before it reaches people.
- [x] **B · Unpack a pinned, tested template from the catalogue** · recommended
  - **+** Offline, fast, deterministic, tested on three systems before release.
  - **+** The same files in simulation and in E2E.
  - **−** Templates lag upstream until the next catalogue release; the templates repository needs care.
- [ ] **C · Ask an agent to scaffold it**
  - **+** Anything is possible.
  - **−** Costs money, is not reproducible, and is exactly the problem this item removes.

> [!TIP]
> **Recommendation:** B. The upstream CLIs still run, but in the templates repository's `vendor.js`, at a pinned version, reviewed in a PR.

### D3 · Where templates live
- [ ] **A · In this repository (`templates/`)**
  - **+** One repository, one release.
  - **−** Every template change goes through this repository's heavy suite; template CI (installs on three systems) would slow every run; the app grows.
- [x] **B · A separate MIT repository, bundled by release in the app, optionally updated from its releases** · decided by the owner (`craftorio-app-templates`)
  - **+** Its own CI and cadence; the app pins a release by version and sha256.
  - **+** Licence checks and screenshots live where the templates do.
  - **−** One more repository to maintain and release.
- [ ] **C · Fetched from upstream at create time** (degit of each source at a pinned commit)
  - **+** No vendored code.
  - **−** Needs the network; several sources per project; no single place to test the combination.

> [!TIP]
> **Recommendation:** B, with the bundled snapshot as the offline fallback and updates off by default.

### D4 · Updating templates
- [x] **A · With the app, plus an opt-in download of newer releases of the same major** · recommended
  - **+** Works offline; an opt-in keeps the app's behaviour predictable.
  - **−** People who never update the app keep older templates.
- [ ] **B · Always download the newest at create time**
  - **+** Newest templates.
  - **−** The wizard depends on the network and on a release nobody tested with that app version.

### D5 · Previews
- [x] **A · Screenshots rendered by the templates repository's CI, plus an optional static live preview** · recommended
  - **+** Offline, instant, no licence or network question.
  - **−** Images to regenerate at each release (automatic).
- [ ] **B · StackBlitz / WebContainers embed**
  - **+** A real running app.
  - **−** Network, cross-origin isolation, and a commercial licence for commercial use.
- [ ] **C · Build the template locally on demand**
  - **+** Exact.
  - **−** Minutes and a network install before the person has chosen anything.

### D6 · Installing dependencies
- [x] **A · Asked on the Name step, checked when online, run as a job of the onboarding with its log** · decided by the owner
  - **+** The project is usable at once; the command is shown before it runs.
  - **−** One more job in the onboarding state.
- [ ] **B · Never: the first run installs**
  - **+** Nothing new.
  - **−** The first run fails its check until something installs; Mockups and Run locally wait.

### D7 · Stack step when a type has only one stack
- [x] **A · Always shown, recommended preselected** · recommended
  - **+** The person sees the layout and the commands before creating.
  - **−** One more click.
- [ ] **B · Skipped when there is one choice**
  - **+** Faster.
  - **−** The layout is never shown.

### D8 · Lint and format tool in the templates
- [x] **A · Biome 2** · decided by the owner
  - **+** One stable tool for lint and format, fast, supported by create-next-app.
  - **−** Fewer type-aware rules than oxlint.
- [ ] **B · oxlint (type-aware, stable since 2026-07) + oxfmt (beta)**
  - **+** What the newest starters use; type-aware rules.
  - **−** The formatter is still beta.
- [ ] **C · ESLint + Prettier**
  - **+** The most known.
  - **−** Slow; two tools and many plugins.

### D9 · Mockups kit of a new project
- [x] **A · The template carries its kit; creating the project copies it** · recommended
  - **+** Mockups works from the first minute, with no paid run.
  - **−** The kit must be regenerated when the look changes (in the templates repository's CI, with the free machine step plus one `ui-kit-map` run per look per release).
- [ ] **B · Run `ui-kit-map` after creating**
  - **+** Nothing to keep in the templates.
  - **−** A paid run per new project, before the person has changed anything.

### D10 · Imported projects
- [x] **A · No templates for imports; a later item offers "add agent files" as a reviewed branch** · recommended
  - **+** Respects #249: nothing is written into someone's repository without a review.
- [ ] **B · Offer to apply a template's tooling to an imported repository**
  - **+** Agent files for existing projects.
  - **−** Merging a template into an existing codebase is a code change, not a template: it belongs to a workflow.

### D11 · The backend alternative in Rust
The owner asked for a Rust framework (2026-12-02). Which one?
- [x] **A · Axum 0.8 + utoipa + SQLx, in a Cargo workspace** · recommended
  - **+** The Tokio team's framework, MIT, the most used for new Rust APIs in 2026; Tower middleware; the most Rust web code agents have seen.
  - **+** One crate per module (`modules/<name>/`, its `lib.rs` the contract, the rest `pub(crate)`): the compiler enforces the boundaries #172 needs a lint rule for.
  - **−** A router, not a full framework: auth, jobs and migrations are chosen and wired by the template.
- [ ] **B · Loco 1.3 (Rails-like, on Axum)**
  - **+** Generators, jobs, mailers and auth included; Apache-2.0, active.
  - **−** Its own conventions and CLI; less code in agents' training; generators overlap with what Craftorio's agents do.
- [ ] **C · Actix Web**
  - **+** The fastest under heavy load; first-party session, CORS and multipart crates.
  - **−** Its own actor-era idioms; fewer new projects than Axum.

> [!TIP]
> **Recommendation:** A. **Decided (owner, 2026-12-03):** Rust first: Axum is the backend type's ★ and Hono the alternative (Q12). The web and desktop templates keep their Hono API. The template needs Rust (rustup) on the machine; the wizard checks `cargo` as it checks gh / glab and says how to install it.

## Risks

> [!WARNING]
> **Upstream moves fast.** shadcn changed its default primitives (Radix → Base UI) and its style names within 2026, and AI Elements moved repositories in November. A catalogue release pins everything; the templates repository's nightly job instantiates each template with the newest upstream and opens an issue when it breaks, so a refresh is a reviewed PR, not a surprise.

> [!WARNING]
> **Windows.** pnpm, Playwright browsers, Electron native modules and Postgres differ on Windows. Every template's CI runs on Windows, macOS and Linux; the web template uses PGlite (Postgres in WASM) for dev and tests so no database server is needed.

> [!WARNING]
> **Rust on Windows.** The Rust template needs rustup and, on Windows, the MSVC build tools; a first `cargo build` takes minutes. The wizard says so on the Stack step, installing is asked, and its CI caches the target folder.

> [!WARNING]
> **Licences can change.** A source may move to a restrictive licence later (shadcnblocks added a Commons Clause; Aceternity never had a licence). Vendored code keeps the licence of the version vendored; `licences.js` runs on every PR and release, and the release notes list every source and licence.

> [!WARNING]
> **Maintenance cost.** 6 bases and 13 looks to keep green. Release 1 stays shadcn-only; a template with no green CI for 30 days is hidden from the gallery by the catalogue builder.

> [!WARNING]
> **App size.** Bundled tarballs (no `node_modules`) are about 0.2–1 MB each, previews about 60 × 60 KB: 6–10 MB in total. Live previews (static exports) are only in the downloaded catalogue if they push the app over budget.

> [!WARNING]
> **AGENTS.md drift.** A template's AGENTS.md can disagree with its code after an upstream refresh. A CI step checks that every command it lists exists in `package.json` and runs, and that every module it names exists.

## Open questions for the owner

The owner answered on 2026-12-02; Q9 and Q12 on 2026-12-03. No question is open.

**Q1. Where do templates live?**
**Recommended:** a separate MIT repository, bundled by release, updates opt-in (D3, D4).
**Decided (owner, 2026-12-02):** a repository only for templates, `eduardogalbiati/craftorio-app-templates`.

**Q2. Five steps as asked, or three (Type, Stack, Look)?**
**Recommended:** three.
**Decided (owner, 2026-12-02):** five steps (D1). The mock now shows Design system and Template as two screens.

**Q3. Which design systems in release 1?**
**Recommended:** shadcn/ui only (with AI Elements, its 8 styles and colour presets); then Mantine and daisyUI.
**Decided (owner, 2026-12-02):** as recommended: shadcn/ui first, the rest later.

**Q4. Desktop: Electron or Tauri?**
**Recommended:** Electron + electron-vite as ★, Tauri 2 as the alternative.
**Decided (owner, 2026-12-02):** Electron as the default.

**Q5. Web app: Next.js or a Vite SPA as ★?**
**Recommended:** Next.js, with the Vite SPA as the alternative.
**Decided (owner, 2026-12-02):** as recommended.

**Q6. Backend alternative?**
**Recommended:** FastAPI + uv (Python).
**Decided (owner, 2026-12-02):** a Rust framework. Proposed: Axum + utoipa + SQLx in a Cargo workspace (D11).

**Q7. Biome or oxlint + oxfmt?**
**Recommended:** Biome 2 now; revisit when oxfmt is stable.
**Decided (owner, 2026-12-02):** Biome (D8).

**Q8. "Install dependencies now" checked by default?**
**Recommended:** yes when online.
**Decided (owner, 2026-12-02):** yes (D6).

**Q9. Does the AI chat template also offer assistant-ui?**
The AI chat template is built with shadcn's AI Elements: the pieces of a chat screen (message bubbles, the prompt box, tool calls, sources), but the project's own code keeps the conversation. assistant-ui is another free (MIT) library, made for shadcn too, that adds the engine behind the chat: conversations saved as threads, editing a message and branching from it, reconnecting to a running answer, ready adapters for the Vercel AI SDK and LangGraph. The question: should the AI chat template have a box "Full chat engine (assistant-ui)" that adds it, or only AI Elements?
**Recommended:** only AI Elements in release 1 (fewer parts, all shadcn); assistant-ui as that optional box later, if people ask for threads and branching.
**Decided (owner, 2026-12-03):** as recommended.

**Q10. A theme editor (tweakcn, Apache-2.0) in the Design system step?**
**Recommended:** not in release 1; a link to tweakcn.
**Decided (owner, 2026-12-02):** as recommended.

**Q11. "More templates" links to paid or unlicensed sources?**
**Recommended:** no.
**Decided (owner, 2026-12-02):** no.

**Q12. Backend ★: Hono (TypeScript) or Axum (Rust)?**
**Recommended:** Hono as ★ and Axum as the alternative: the web and desktop templates already share a TypeScript API, and most people who pick "Backend" from a wizard expect the stack of the rest of their project. If the owner wants Rust first, the two rows swap.
**Decided (owner, 2026-12-03):** Rust first. Axum is ★, Hono the alternative.

## Sources

Checked on 2026-12-02 unless another date is given.

- Next.js and agents: https://nextjs.org/docs/app/guides/ai-agents (updated 2026-12-01), https://nextjs.org/blog/next-16-2-ai, https://nextjs.org/docs/app/api-reference/cli/create-next-app
- Astro 7: https://astro.build/blog/astro-7/, https://docs.astro.build/en/guides/build-with-ai/, https://github.com/withastro/astro/tree/main/examples
- Turborepo AGENTS.md: https://github.com/vercel/turborepo/blob/main/examples/basic/AGENTS.md, https://turborepo.dev/docs/reference/boundaries
- shadcn/ui: https://ui.shadcn.com/docs/changelog, https://ui.shadcn.com/docs/changelog/2026-07-base-ui-default, https://ui.shadcn.com/docs/changelog/2026-10-ai-elements, https://ui.shadcn.com/docs/cli, https://ui.shadcn.com/docs/mcp, https://ui.shadcn.com/docs/monorepo
- Vercel AI Elements (deprecation note): https://github.com/vercel/ai-elements
- assistant-ui: https://www.assistant-ui.com/llms.txt; Mantine: https://mantine.dev/llms.txt; HeroUI: https://github.com/heroui-inc/heroui; daisyUI: https://daisyui.com/docs/themes/; Chakra (Emotion): https://chakra-ui.com/docs/get-started/installation
- Licences: https://tailwindcss.com/plus/license, https://www.shadcnblocks.com/license, https://ui.aceternity.com/licence, https://pro.magicui.design/license, https://mui.com/store/license/, https://www.heroui.pro/, https://vercel.com/blog/vercel-acquires-tremor
- Starters: https://github.com/AmanVarshney01/create-better-t-stack, https://github.com/t3-oss/create-t3-turbo, https://github.com/ixartz/Next-js-Boilerplate, https://github.com/nextjs/saas-starter, https://github.com/vercel/chatbot, https://github.com/satnaing/shadcn-admin, https://github.com/alex8088/quick-start, https://github.com/electron/forge/releases/tag/v8.0.1, https://github.com/tauri-apps/create-tauri-app, https://github.com/honojs/starter, https://github.com/fastapi/full-stack-fastapi-template, https://tanstack.com/cli/latest/docs/cli-reference
- Previews: https://playwright.dev/docs/screenshots, https://webcontainers.io/enterprise, https://webcontainers.io/guides/browser-support
- Agent context files: https://agents.md/, https://code.claude.com/docs/en/memory, https://code.claude.com/docs/en/best-practices, https://arxiv.org/abs/2602.11988, https://arxiv.org/abs/2601.20404, https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals (2026-01-27)
- Rust backend: https://github.com/tokio-rs/axum (0.8.9, 2026-04-14), https://github.com/loco-rs/loco (1.3.1, 2026-11-06), https://github.com/juhaku/utoipa, https://github.com/transact-rs/sqlx, https://github.com/actix/actix-web, https://encore.dev/articles/best-rust-web-frameworks (2026-10-23)
- Tooling: https://oxc.rs/blog/2026-07-22-type-aware-linting-stable, https://oxc.rs/blog/2026-02-24-oxfmt-beta, https://playwright.dev/docs/test-agents, https://orpc.unnoq.com/blog/v1-announcement
