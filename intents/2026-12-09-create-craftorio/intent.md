---
item: 2026-12-09-create-craftorio
issue: null
doc_stage: intent
status: draft             # waiting for the product owner's acceptance
author: Claude (Code session), from the owner's request of 2026-12-09
approver: Eduardo Galbiati (product owner)
date: 2026-12-09
translation: intent.pt-BR.md
depends_on:
  - 2026-11-29-modular-monolith     # the module map, layers, ratchets and test selection this item packages (#172)
  - 2026-12-02-project-templates    # the templates repository, instantiate() and the wizard this item reuses
  - 2026-12-02-frontend-modules     # the front's module map and test selection (#482), so the package covers both ends
stage: intent
stage_guess: false
visibility: public
kind: feature
issues: []
prs: []
release: null
roadmap: null
state_note: "Opened on 2026-12-09, right after the engine refactor (#172) closed. No issue yet: the owner answers the open questions first. To be built after the frontend refactor (#482)."
type: feature
area: [engine, workflows, templates]
package: new-project
value: 4
effort: 4
resolves: []
related: [2026-12-02-project-templates]
---

# A golden path for new back-ends: the engine's module rules as a package, and `npm create craftorio` to start a project on them

## Why

The engine refactor (#172) turned Craftorio's engine into code that agents read and test cheaply, and the gain was measured on real runs:

- **Unit tests of a small run: from about 12 minutes to under one** (2,077 tests in 43 s instead of the whole suite of about 21,000), because a run now selects the tests of the modules its change reaches (#175, #520, #521). A change that reaches many modules runs every E2E lane (#522).
- **Tests reaching a typical engine file: from 356 to 202** (median), and every engine file now belongs to exactly one module (#528).
- **Rules that only tighten.** The lists of exceptions (deep imports, unchecked types, the module-cycle edges) may shrink but never grow, and `npm run check` says which file broke which rule, so agents fix it on their own.

All of this lives in Craftorio's own scripts (`scripts/layers.js`, `scripts/affected-tests.js`, `scripts/module-cycle.js`, `scripts/module-metrics.js`, `scripts/typecheck.js` and their JSON lists). Only Craftorio benefits from them.

Two other facts make this the right moment:

- **New projects start with nothing.** The templates intent (2026-12-02-project-templates) gives new projects modules with a contract, checked by dependency-cruiser. It does not give them test selection by module, rules that only tighten, or metrics. And its generator lives only inside the app's wizard.
- **The engine shows what a late start costs.** The engine's domains grew without layers among them. Measured by the module map, they form one cycle of 24 modules and about 174 links. That is architecture, not a handful of imports, so it was frozen (#536) rather than fixed. A new project that has layers among its domains from the first commit never pays that cost.

## Proposed outcome

### 1. A package with the module rules (working name `@craftorio/modules`)

One MIT package, published to npm, that reads a project's **declared module map** (modules, the layer of each, and their public entry) and offers:

- **`check`**: every source file belongs to one module, no module imports a higher layer, no import reaches into another module's internals, no new cycle, and the size limits hold (files per module, test files per module). Each failure names the file, the rule and the fix.
- **Ratchets**: exception lists that may only shrink, with a one-line command to write the list the first time.
- **`affected`**: the test files a change reaches, by module map first and import graph second. A change that reaches a shared root or many modules selects everything, and the E2E suites that cover the touched screens.
- **`metrics`**: the numbers of #172's reports (files per module, tests reaching a file, cycles, layer violations), as JSON and as a short table.

**Craftorio's engine is its first user.** The engine's scripts move into the package and the engine calls it, so there is one copy of each rule. The engine's suite, its check and a probe run (as in #523) must give the same numbers before and after the move.

### 2. A golden-path back-end in the templates repository

A back-end base in `craftorio-app-templates`, built on the package:

- **Domains in layers from the first commit**, with the layer map in `docs/architecture.md`, generated from the module map.
- **Each module with its contract, its tests in its own folder and a short `AGENTS.md`.** The root `AGENTS.md` follows the templates intent (at most about 150 lines, written by people).
- **`npm test` runs only the affected tests.** The whole suite stays one command away and runs in CI.
- **A playbook for agents**: how to add a module, how to add a domain in the right layer, and how to change a contract. It reuses the three kinds of #495: keep, move, change.
- **Craftorio's run defaults find everything**: `check`, `test` (affected), `test:all` and `e2e`. A run in Craftorio on this project selects tests exactly as runs on Craftorio itself do.

### 3. `npm create craftorio@latest`: the same generator in the terminal

An interactive command, in the spirit of `create-next-app`, for people who start from a terminal instead of the app:

- **It asks in the terminal, one question at a time**, with arrow keys and checkboxes: type, stack, design system and template (for the types with a UI), name and folder, and whether to install dependencies now. These are the same questions and the same recommended answers as the wizard.
- **Flags answer everything with no questions** (for example `--type backend --stack hono --yes`), so an agent or a CI job can create a project too.
- **The same code as the wizard.** It calls the templates repository's `instantiate()`, so the app and the terminal can never produce different projects.
- **It ends ready to work**: it runs the project's `check` and `test` once, then prints the next steps, including how to import the project into Craftorio.
- **Free and offline.** No model call, no network except installing dependencies (which it asks first), and it refuses a folder that is not empty.

## Affected users and systems

- **People who start a new back-end**, in the app or in the terminal.
- **The agents that work on those projects**: they get a project whose rules tell them, through `check`, where code goes.
- **Craftorio's engine**: its module scripts move to the package (no behaviour change).
- **The templates repository** (`craftorio-app-templates`): a new back-end base, and the `create-craftorio` command next to `instantiate()`.
- **npm**: two new public packages (`@craftorio/modules` and `create-craftorio`; both names were free on 2026-12-09). Publishing them is a new release step that the owner approves.
- **Not affected**: importing a repository (it is never rewritten, #249), the workflows, the review step.

## Constraints

- **MIT**, like Craftorio, and only dependencies that allow it.
- **Never write into an existing repository** without the person knowing (#249). The command creates new folders only.
- **No model call to create a project.** Filling a template stays deterministic and free (as in the templates intent).
- **Windows first.** The package and the command work and pass their tests on Windows, macOS and Linux (the path separators of #501 included).
- **One copy of each rule.** The engine and every template use the package; nothing is copied into a template.

## Open questions

**Q1. Which back-end gets the golden path first?**
The templates intent made Rust (Axum) the recommended back-end, with Hono (TypeScript) as the alternative (owner, 2026-12-03).
**Recommended:** Hono first. The package is born from the engine's JavaScript, so it applies to a TypeScript project almost as it is. Rust comes second and needs less: Cargo already refuses cycles between crates, and `cargo test -p` already selects by crate. A Rust golden path only adds the layer rule on the crate graph and the metrics. Rust stays the recommended back-end in the wizard.

**Q2. The package's name.**
**Recommended:** `@craftorio/modules`: it says what it checks. Alternatives: `@craftorio/guardrails` or `@craftorio/blueprint`. The `@craftorio` scope must be created on npm by the owner.

**Q3. Where the package lives.**
**Recommended:** in Craftorio's repository, as `packages/modules`, published from there. The engine is its first user, and its tests run with the engine's. A separate repository would mean two releases for every rule change.

**Q4. Where `create-craftorio` lives.**
**Recommended:** in `craftorio-app-templates`, next to `instantiate()`, released with the catalogue.

**Q5. When.**
**Recommended:** after the frontend refactor (#482) ends, so the package also covers the front's module map (#239) and front test selection (#244). It also has to come after step 1 of the templates plan (the templates repository and its schema).

## How we know it worked

- The engine on the package gives the same check result, the same selected tests and the same probe numbers as today.
- A back-end created by the command passes its `check` and `test` in under 60 s on a fresh machine (the templates intent's R6), on all three systems.
- In that project, a change inside one module runs only that module's tests (and its dependents'), measured as #523 measured the engine.
- An agent asked to add a feature in the wrong layer is stopped by `check` and fixes it on its own within the same run.
