---
item: 2026-12-02-project-templates
issue: "none yet (proposal; each step below is sized as one issue, none opened)"
doc_stage: build
status: accepted          # owner answered on 2026-12-02 and 2026-12-03 (no question open)
spec: spec.md (proposed)
date: 2026-12-02
translation: plan.pt-BR.md
---

# Plan: new projects from templates

Twelve steps. Steps 1–4 happen in the new templates repository and never touch Craftorio; steps 5–10 make release 1 reachable from the wizard; 11–12 widen the catalogue. Each step leaves main green and can stop there: until step 7 ships, the wizard is unchanged.

```mermaid
flowchart LR
  A[1 · Templates repo<br/>schema and tools] --> B[2 · First template<br/>web app]
  B --> C[3 · Template CI<br/>3 systems, previews]
  C --> D[4 · Catalogue release<br/>templates-v1.0.0]
  D --> E[5 · Engine templates<br/>module]
  E --> F[6 · create with<br/>a template]
  F --> G[7 · Wizard: Type<br/>and Stack]
  G --> H[8 · Wizard: Design system,<br/>Template and preview]
  F --> I[9 · Install job<br/>and offline]
  F --> J[10 · Mockups kit<br/>from template]
  D -.-> K[11 · The other<br/>five bases]
  E -.-> L[12 · Catalogue<br/>updates]
```

## The mock

The six screens below are the HTML mock [mockups/wizard.html](mockups/wizard.html) (open it in a browser; the tabs switch screens).

![Step 2: the type](images/mock-type.png)

![Step 3: the stack](images/mock-stack.png)

![Step 4: the design system, style and colour](images/mock-design.png)

![Step 5: the template gallery](images/mock-template.png)

![Step 5: a template's preview](images/mock-preview.png)

![Step 6: name and place](images/mock-name.png)

![Step 5: name and place](images/mock-name.png)

## Files that change

**New repository `eduardogalbiati/craftorio-app-templates` (MIT)**
- `templates/<id>/template.yaml`, `files/`, `looks/<design>/<look>/`, `kit/`, `preview/`.
- `scripts/instantiate.js` (the shared unpack-and-fill module), `vendor.js`, `previews.js`, `licences.js`, `catalog.js`, `agents-md-check.js`.
- `.github/workflows/template.yml` (matrix: template × Windows/macOS/Linux), `release.yml`, `nightly-upstream.yml`.

**Craftorio, new**
- `packages/engine/domains/templates/` (`index.js` entry, `catalog.js`, `instantiate.js` (a copy of the templates repository's module, pinned), `kit.js`) and `packages/engine/test/templates/`.
- `templates.lock.json` and `scripts/fetch-templates.js`; `resources/templates/` (generated at build, gitignored).
- `fronts/build/views/projects/project-wizard-type.js`, `project-wizard-stack.js`, `project-wizard-design.js`, `project-wizard-template.js`, `project-wizard-preview.js`.
- E2E: `fronts/build/features/project-templates.feature` and its steps.

**Craftorio, changed**
- `packages/shared/onboarding-model.js`: steps for `source: 'new'`, the type → kind map.
- `packages/engine/service/areas/project-onboarding.js` (`create()`), `packages/engine/service/channels/onboarding.js` (`template` in `onboarding:create`, a new `templates:catalog` channel).
- `fronts/build/views/projects/project-wizard.js`, `project-wizard.css`, the catalogues `en.json` / `pt-BR.json`.
- `packages/engine/fronts/plan/domains/mockups.js` (`seedKit`), `apps/desktop/package.json` (extra resources), `THIRD_PARTY_NOTICES.md`.
- Docs: `docs/features/` (a new `project-templates.md`), `docs/agents/engine.md` (the templates module), the onboarding spec's R4 note.

## Order of work

### 1. Templates repository: schema and tools
**Expected files:** in `craftorio-app-templates`: `README.md` (+ pt-BR), `LICENSE` (MIT), `schema/template.schema.json`, `scripts/instantiate.js`, `scripts/licences.js`, `scripts/catalog.js`, their tests (Vitest), `.github/workflows/ci.yml`.
**Acceptance criteria:**
- `template.yaml` is validated against the schema; an unknown field, type or licence fails.
- `instantiate(folder, ref, values)` writes the base, then the look, then the options (CI none drops `.github/workflows`), fills `{{name}}`, `{{slug}}`, `{{year}}`, `{{description}}` in text files only, refuses a non-empty folder, and writes `NOTICE.md` from the sources.
- `licences.js` fails on any file or production dependency whose licence is not in the allow-list (MIT, Apache-2.0, BSD-2/3-Clause, ISC, 0BSD, OFL-1.1 for fonts).
- `catalog.js` builds `catalog.json` (ids, types, stacks, design systems, looks, versions, licences, sha256 per tarball) from a fake template in the tests.
**Complexity:** 3 · **Impact:** 4

### 2. First template: web app (Next.js + Hono), shadcn/ui + AI Elements, looks Dashboard, AI chat, Auth only, Blank
**Expected files:** `templates/web-next-hono/` (base, 4 looks, `kit/` per look, `preview/` per look), `scripts/vendor.js` (create-turbo, create-next-app, `shadcn init --monorepo -b base`, `shadcn add` of the blocks and AI Elements, all pinned).
**Acceptance criteria:**
- Instantiated and installed, `pnpm check` and `pnpm test` pass in under 60 s; `pnpm e2e` runs a `@smoke` Playwright test against the dev servers; `pnpm build` passes.
- Layout as in the spec's figure: `apps/web`, `apps/api`, `modules/<name>/{contract.ts,index.ts,features/,AGENTS.md}`, `packages/{ui,db,config}`, `e2e/`. A deep import between modules fails `pnpm check` (dependency-cruiser rule), shown by a test.
- AGENTS.md ≤ 150 lines with the commands that exist; `CLAUDE.md` = `@AGENTS.md`; `.craftorio/project.yaml` with `template:`; `.mcp.json` with the shadcn and next-devtools servers pinned; `.claude/settings.json` Stop hook running `pnpm check`.
- The AI chat look answers from a local mock with no key; with `AI_PROVIDER` and a key in `.env` it uses the AI SDK.
- Database: PGlite in dev and tests, Postgres by `DATABASE_URL`.
**Complexity:** 5 · **Impact:** 5

### 3. Template CI on three systems and previews
**Expected files:** `.github/workflows/template.yml`, `scripts/previews.js`, `scripts/agents-md-check.js`.
**Acceptance criteria:**
- For every template and look: instantiate → install → check → test → build → e2e on `windows-latest`, `macos-latest`, `ubuntu-latest`; a failure names the template, look and system.
- `previews.js` builds each look's static export and saves 3–5 screens at 1280 and 390 px, light and dark, as WebP under 100 KB each; the images are uploaded as an artifact on PRs so a reviewer sees them.
- `agents-md-check.js` fails when AGENTS.md names a script, folder or module that does not exist.
- A nightly job instantiates with the newest upstream versions and opens an issue in the templates repository on failure.
**Complexity:** 4 · **Impact:** 4

### 4. Catalogue release `templates-v1.0.0`
**Expected files:** `.github/workflows/release.yml`, `CHANGELOG.md` (+ pt-BR).
**Acceptance criteria:**
- A tag `templates-vX.Y.Z` publishes a GitHub release with `catalog.json`, one `.tar.gz` per template (no `node_modules`), `previews/*.webp`, `previews/*/preview.tar.gz` and `SHA256SUMS`.
- The release notes list every template, look and upstream source with its version and licence.
- A template whose CI is red is left out of `catalog.json`, with the reason in the notes.
**Complexity:** 2 · **Impact:** 3

### 5. Engine: the `templates` module and the bundled catalogue
**Expected files:** `packages/engine/domains/templates/{index.js,catalog.js,instantiate.js,kit.js}`, `packages/engine/test/templates/*.test.js` (with a small fixture catalogue), `templates.lock.json`, `scripts/fetch-templates.js`, `apps/desktop/package.json` (extra resources), `.gitignore`, `THIRD_PARTY_NOTICES.md`.
**Acceptance criteria:**
- `fetch-templates.js` downloads the release pinned in `templates.lock.json` into `resources/templates/` and refuses a file whose sha256 differs; `npm run build` runs it; tests use the fixture, never the network.
- `catalog(ws)` returns the bundled catalogue, filtered to the majors the app knows; `files(ref)` checks the tarball's sha256; `instantiate` is the same code as the templates repository's (a test compares the version header).
- A `templates:catalog` channel returns the catalogue (types, stacks, looks, preview paths) to the wizard; preview images are served on the existing app protocol, read-only.
- The module has one typed entry (`// @ts-check`), as #172's modules do.
**Complexity:** 3 · **Impact:** 4

### 6. `create()` with a template
**Expected files:** `packages/engine/service/areas/project-onboarding.js`, `packages/engine/service/channels/onboarding.js`, `packages/shared/onboarding-model.js`, tests in `packages/engine/test/` for create.
**Acceptance criteria:**
- `onboarding:create` accepts `template: { id, version, designSystem, look, style?, preset?, options? }` (schema in the channel); an unknown id, version or look is a client error and nothing is written.
- With a template: the folder is filled, `NOTICE.md` written, `git init` on `main`, one commit "Create <name> from <id> <version>"; the project's `kind` follows the type (R1); without a template today's readme / empty paths are unchanged.
- A failure at any point removes the folder and the project, as today; the remote is created only after the commit.
- The run defaults of the new project (`projects:inputHints`) give `check_command`, `test_command` and `e2e_command` from the template's scripts, shown by a test with the fixture template.
- Simulation (`CRAFTORIO_SIMULATION_ONLY=1`) writes and commits the same files and never installs or pushes.
**Complexity:** 3 · **Impact:** 5

### 7. Wizard: Type and Stack steps
**Expected files:** `project-wizard-type.js`, `project-wizard-stack.js`, `project-wizard.js`, `project-wizard.css`, `packages/shared/onboarding-model.js`, `en.json` / `pt-BR.json`, `fronts/build/features/project-templates.feature` + steps, `scripts/screenshot/views/` entry for the new steps.
**Acceptance criteria:**
- After "Create new project", the stepper reads Add a project · Type · Stack · Design system · Template · Name and place · Workflows · Review (five steps, owner 2026-12-02; the pills use a compact layout); the type step shows the six cards and "start empty" (README only / nothing), which goes straight to Name and place as today.
- The stack step shows the recommended stack preselected and the alternative (when the catalogue has one), its layout, commands and licence, as mock 3.
- Backend skips Design system and Template. Back keeps every pick; resuming an onboarding (#741) restores the step and picks.
- The kind question disappears from the create step for a template (the type sets it); it stays for "start empty".
- E2E `@issue-…` scenarios: web app path, backend path, start-empty path, all in simulation with the bundled catalogue.
**Complexity:** 3 · **Impact:** 4

### 8. Wizard: Design system, Template and preview
**Expected files:** `project-wizard-design.js`, `project-wizard-template.js`, `project-wizard-preview.js`, `project-wizard.css`, catalogues, E2E steps.
**Acceptance criteria:**
- Design system step: cards for the design systems the stack supports (release 1: shadcn/ui + AI Elements, shadcn/ui, none; later ones greyed "later"), with the shadcn style and colour chips below; the recommended pair preselected; as mock 4.
- Template step: the gallery of that stack and design system's templates from the preview images, in the chosen style and colour; the recommended one preselected; as mock 5.
- A card's "Preview" opens the screens with light/dark and desktop/phone switches; "Live preview", when the look has a static export, shows it in a sandboxed iframe with the mockup CSP (no network).
- Each card shows its licence line; the preview lists every source and licence.
- Images are lazy-loaded; the step renders in under 300 ms with 13 looks.
**Complexity:** 3 · **Impact:** 4

### 9. Install job and offline behaviour
**Expected files:** `project-onboarding.js` (an `install` job in the onboarding state, using `depsCache.runCommand`), `project-wizard.js` (the checkbox and its hint), `project-wizard-review.js` / Next steps card ("Install dependencies" when skipped), catalogues, tests.
**Acceptance criteria:**
- "Install dependencies now" shows the exact command; checked by default when online, unchecked with the reason offline and in simulation.
- The install runs after the commit, with its log in the onboarding terminal (#140) and its status in the tray; a failure leaves the project created, with Retry.
- Offline, creating any template works with the bundled catalogue; the Next steps card offers Install later.
- The package manager missing (pnpm, uv) is reported with how to get it (`corepack enable`, the uv installer link), as the CLI checks do today.
**Complexity:** 3 · **Impact:** 3

### 10. Mockups kit from the template
**Expected files:** `packages/engine/fronts/plan/domains/mockups.js` (`seedKit(ws, id, kitDir)`), `packages/engine/domains/templates/kit.js`, `project-onboarding.js`, tests, `docs/agents/storage/mockups.md`.
**Acceptance criteria:**
- Creating a UI project writes the look's `kit/` into `<workspace>/mockups/<project-id>/kit/` in one "Kit from template" commit; the Kit tab shows its components with no `ui-kit-map` run.
- Each component's `source` (file:line) points into the new project and opens in the file viewer (#191).
- Backend and "start empty" projects get no kit (today's behaviour).
**Complexity:** 2 · **Impact:** 4

### 11. The other five bases (one step each when scheduled)
Landing (Astro), site (Astro content + i18n), desktop (Electron + electron-vite), backend (Rust: Axum + utoipa + SQLx), frontend (Vite + TanStack Router), each with its looks of the catalogue's release 1, the same CI and previews; then the alternatives (Next.js static, Tauri 2, Hono backend, Vite SPA for web) in release 2.
**Acceptance criteria (each):** the same as step 2 for its type; listed in a new catalogue release; Craftorio's `templates.lock.json` bumped in a PR.
**Complexity:** 3–4 each · **Impact:** 4

### 12. Catalogue updates (opt-in)
**Expected files:** `packages/engine/domains/templates/catalog.js` (download), Settings › Projects toggle, catalogues, tests with a local fake release server.
**Acceptance criteria:**
- Off by default; when on, the app checks the templates repository's releases at most once a day, downloads a newer release of the same major into `<workspace>/templates/<version>/`, checks `SHA256SUMS`, and the wizard uses the newest valid catalogue; a bad download is deleted and logged.
- Never in simulation; never blocks the wizard (the bundled catalogue is used while it downloads).
**Complexity:** 2 · **Impact:** 2

> [!NOTE]
> **Done when:** a person creates a web app from the Dashboard look offline, installs it, and the first `feature` run finds its check, tests and E2E smoke, and Mockups shows the kit, with no question and no paid run before that feature.

## Risks

> [!WARNING]
> **Step 2 is the big one.** It sets the shape every other template copies. Review its layout with the owner on the instantiated project before step 3.

> [!WARNING]
> **Steps 7–8 change the wizard's step list.** Every onboarding E2E scenario that counts pills or steps changes; land them when few runs touch the wizard.

> [!WARNING]
> **Release 1 depends on a second repository.** If it stalls, steps 5–10 can still ship with one template vendored as a fixture, the gallery showing only it.

## Progress

| Step | Status | Run | Commit / PR |
|---|---|---|---|
| 1. Templates repository: schema and tools | not started | | |
| 2. First template: web app | not started | | |
| 3. Template CI and previews | not started | | |
| 4. Catalogue release templates-v1.0.0 | not started | | |
| 5. Engine templates module | not started | | |
| 6. create() with a template | not started | | |
| 7. Wizard: Type and Stack | not started | | |
| 8. Wizard: Design system, Template and preview | not started | | |
| 9. Install job and offline | not started | | |
| 10. Mockups kit from the template | not started | | |
| 11. The other five bases | not started | | |
| 12. Catalogue updates | not started | | |
