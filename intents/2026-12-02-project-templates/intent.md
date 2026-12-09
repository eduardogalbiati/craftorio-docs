---
item: 2026-12-02-project-templates
issue: "none yet (proposal; no issue opened)"
doc_stage: plan
status: accepted          # the owner answered the open questions on 2026-12-02 and 2026-12-03
author: Claude (Code session), from the owner's request of 2026-12-02 and the study of the same day
approver: Eduardo Galbiati (product owner)
date: 2026-12-02
depends_on:
  - 2026-10-31-first-project-onboarding   # the wizard and create() this item extends
  - 2026-10-31-project-mockups            # the kit a template seeds
  - 2026-11-29-modular-monolith           # the module-with-contract layout the boilerplates use
translation: intent.pt-BR.md
stage: plan            # initiative: study | intent | spec | plan | building | released
stage_guess: false
visibility: public
kind: feature
issues: []
prs: []
release: null
roadmap: null            # unknown at migration
state_note: "plan accepted; no issue filed yet. Migrated from the unpushed branch docs/project-templates (the loose copy in the Windows folder is an older draft)"
type: feature
area: [app, engine, workflows]
package: new-project
value: 4
effort: 5
resolves: []
related: [2026-12-09-create-craftorio]   # the module rules as a package, the golden-path back-end and npm create craftorio
---

# Intent: new projects from templates

## Problem

"Create new project" makes an empty repository. Everything after that is left to the first run.

- **It starts with nothing.** `create()` (`packages/engine/service/areas/project-onboarding.js`) writes a one-line `README.md` and a `.gitignore`, or nothing at all. The only question about the code is its kind: full-stack, frontend or backend (#57).
- **The first run pays for the scaffold.** A feature run on an empty repository first chooses a framework, a layout, a linter and a test runner, then writes them. That is the costliest and least reviewable change of the project's life, and each run that follows has to live with what a single agent turn decided.
- **Craftorio's workflows find nothing to run.** The run defaults (`project-run-defaults.js`) read the check, test and E2E commands from the project's files; an empty project has none, so the first runs get no check, no test command and no E2E suite, and its kind stays undecided.
- **Mockups have no kit.** The Mockups kit comes from the project's stylesheets plus a paid `ui-kit-map` run. A new project has no stylesheet, so its first mockups start from references only.
- **The architecture we adopted is not offered.** Modules with a public contract (#172, #239–#248), vertical slices and a monorepo are how this repository is now organised, but a new project gets none of it.

## Proposed outcome

- After "Create new project", the person picks a **type**: landing page, institutional site, web app (full-stack monorepo), desktop app (full-stack monorepo), backend, or frontend. "Start empty" stays, as today.
- For the type, Craftorio offers **one recommended boilerplate and one alternative**, each modern and made for agents: AGENTS.md, one `check` and one `test` command that pass on the first commit, a Playwright smoke test, modules with a contract, and Craftorio's `.craftorio/project.yaml`.
- For the types with a UI, the person picks a **design system** (shadcn/ui with AI Elements recommended: Vercel's AI kit, part of shadcn/ui under MIT since October 2026) and a **template** from a gallery of screenshots, with no install and no network.
- The new repository is **ready for agents with no setup**: the run defaults find its commands, its kind is known, and the Mockups kit exists from the first minute, without a paid run.
- Everything Craftorio ships or fetches is under a **licence that allows it** (MIT, Apache-2.0, BSD, ISC); the rest is only linked.

![The new steps of the wizard](images/wizard-steps.svg)

## Affected users and systems

- **People who start a project in Craftorio**, most of all those who are not developers and cannot choose a stack.
- **The agents of the development workflows**: their first run changes a working project instead of scaffolding one.
- **The wizard**: `fronts/build/views/projects/project-wizard*.js`, `packages/shared/onboarding-model.js`.
- **The engine**: `project-onboarding.js` `create()`, a new templates domain, the run defaults, the Mockups kit (`packages/engine/fronts/plan/domains/mockups.js`).
- **A new repository**, `eduardogalbiati/craftorio-app-templates`, with its own CI and releases.
- **Not affected**: importing a repository or a folder, the analysis, the workflows, the review step.

## Constraints

- **Never write into a repository without the person knowing** (owner's rule, #249). Templates only create a new folder under `<workspace>/repos/`; nothing is ever added to an imported repository unasked.
- **Licences.** Craftorio is MIT. A template ships only files under MIT, Apache-2.0, BSD or ISC, each with its notice. Paid kits (Tailwind Plus, "Pro" blocks) and themes with no licence are links at most.
- **Works offline.** The bundled catalogue creates any project with no network; only installing dependencies needs it, and that is asked.
- **Simulation mode** writes the same files and never installs, pushes or calls a model.
- **No model call to create a project.** Filling a template is deterministic and free.
- **The app stays plain JavaScript** (no bundler in the app); templates are TypeScript, as their ecosystems are, and Rust for the backend type's default (owner, 2026-12-03).
- **Windows first.** Every template must install and pass its check on Windows, macOS and Linux.

## Open questions

The full list, with options, is in [spec.md](spec.md#open-questions-for-the-owner). The owner answered them on 2026-12-02 and the last two (assistant-ui later; Rust as the backend ★) on 2026-12-03.

**Q1. Where do templates live?**
**Recommended:** a separate MIT repository, released with its own tags; the app bundles one release and may update to a newer one of the same major. Not fetched from upstream at create time.
**Decided (owner, 2026-12-02):** a separate repository only for templates, named `craftorio-app-templates`.

**Q2. How many new steps?**
**Recommended:** three (Type, Stack, Look).
**Decided (owner, 2026-12-02):** five, as first asked: Type, Stack, Design system, Template, then Name and place.

**Q3. Which design systems in the first release?**
**Recommended:** shadcn/ui (with AI Elements for the AI templates) only; Mantine and daisyUI after the first feedback.
**Decided (owner, 2026-12-02):** as recommended: shadcn/ui first, the rest later.

**Q4. Desktop: Electron or Tauri?**
**Recommended:** Electron (electron-vite) as the default, Tauri 2 as the alternative.
**Decided (owner, 2026-12-02):** Electron as the default.

**Q5. Backend alternative?**
**Recommended:** FastAPI + uv (Python).
**Decided (owner, 2026-12-02):** a Rust framework. Proposed: Axum (Tokio team, MIT) in a Cargo workspace, one crate per module (spec D11). On 2026-12-03 the owner made it the ★, with Hono as the alternative.

**Q6. Is "install dependencies now" checked by default?**
**Recommended:** yes, when the network is up, with the command shown; unchecked offline and in simulation.
**Decided (owner, 2026-12-02):** as recommended.
