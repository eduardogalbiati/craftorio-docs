---
item: 2026-12-05-workflows-by-intent
issue: "eduardogalbiati/craftorio#276"
doc_stage: build
status: accepted          # the order of work of the signed-off spec, accepted by the product owner on 2026-12-05
author: Claude (Code session)
approver: Eduardo Galbiati (product owner)
date: 2026-12-05
translation: plan.pt-BR.md
---

# Plan: workflows by intent

The spec ([spec.md](spec.md)) was signed off on 2026-12-05. Each step below is one issue of the epic [#276](https://github.com/eduardogalbiati/craftorio/issues/276), run on the feature workflow in Local mode, merged into the local main and shipped with a release per phase. The steps of a phase can run in parallel (a roadmap stage of 2–3 items); a phase starts when the one before it is merged.

## Files that change

From the issues' expected files (each issue lists its own):

- `packages/shared/default-workflow.js`, `packages/engine/domains/project/project-manifest.js`, `packages/engine/domains/project/projects.js`: the types, the kinds map and its resolution (#277, #278).
- `packages/engine/domains/po/product-owner.js`, the issue creation and triage screens, `skills/` (a `commit-message` skill): the type at creation and triage, the commit convention (#277, #279).
- `workflows/*.yaml`: the commit prefix and the `commit_check` guard (#279); the new workflows `perf`, `chore`, `style`, `test`, `deps`, `ci`, `revert` (#281–#285, #287).
- `packages/shared/release-version.js`, `packages/engine/domains/releases/`: version and notes by type, the release analysis (#280, #286).
- `fronts/analyser/views/project/project-settings.js`, the project wizard's step 3, `fronts/build/views/workflows/`: the per-type settings and the Workflows screen (#291, #289).
- `packages/shared/i18n/en.json`, `pt-BR.json`; tests under `packages/engine/test/`, `fronts/*/test/`.

## Order of work

```mermaid
flowchart LR
  A[Phase 1<br/>type, kinds, commits] --> B[Phase 2<br/>releases, Workflows screen]
  B --> C[Phase 3<br/>perf, chore/style, test, deps]
  C --> D[Phase 4<br/>ci, release analysis]
  D --> E[Phase 5<br/>revert, breaking]
```

| Step | Issue | Phase | Complexity | Estimate | Depends on |
|---|---|---|---|---|---|
| 1. The issue's type (`type:*`, creation and triage) | #277 | 1 | 3 | 1.5–2 h | — |
| 2. The kinds map for every type | #278 | 1 | 3 | 1.5–2 h | 1 |
| 3. Conventional Commits messages, the `commit-message` skill and the guard | #279 | 1 | 3 | 1.5–2 h | — (the type from step 1 when present) |
| 3b. The defaults per type in the wizard and Project Settings (mockups in `images/`) | #291 | 1 | 3 | 1.5–2 h | 2 |
| 4. Releases read the types (version, notes) | #280 | 2 | 3 | 1.5–2 h | 1, 3 |
| 5. Workflows screen by category (mockup first) | #289 | 2 | 3 | 1.5–2 h | 2 |
| 6. perf workflow | #281 | 3 | 4 | 3–4 h | 2 |
| 7. chore and style workflows | #282 | 3 | 3 | 1.5–2 h | 2 |
| 8. test workflow | #283 | 3 | 3 | 1.5–2 h | 2 |
| 9. build/deps workflow | #284 | 3 | 3 | 1.5–2 h | 2 |
| 10. ci workflow and release-flow templates | #285 | 4 | 4 | 3–4 h | 2 |
| 11. Release analysis on import | #286 | 4 | 4 | 3–4 h | 10 |
| 12. revert workflow | #287 | 5 | 2 | 45–60 min | 2 |
| 13. Breaking change modifier | #288 | 5 | 3 | 1.5–2 h | 3, 4 |

About 25–32 h of runs; 3–4 working days in stages of 2–3 items. Scheduled by the owner on 2026-12-05 (below).

Roadmap of 2026-12-05: phase 1 (steps 1–3b) ran first; stage A ran steps 7–9 (#282–#284, with #306: this repository on the bundled workflows only); stage B runs steps 6, 10 and 12 (#281, #285, #287), then stage C step 11 (#286). Steps 4, 5 and 13 (#280, #289, #288) wait for the owner's review of the mockups.

> [!NOTE]
> Before step 3's guard is turned on in this repository, `CONTRIBUTING.md` records the switch to `type(area): subject (#n)` (spec D8).

## Risks

> [!WARNING]
> - **Existing projects**: projects without type labels must keep working as today (R2); a test on a project with only `bug`/`enhancement` guards it.
> - **The guard blocking runs**: a project with its own convention must not be forced into Conventional Commits (R3: the project's convention wins).
> - **The ci workflow needs a remote**: Local-only projects get the analysis (step 11) but no pipeline change until they have one.

## Proof

- Each step's run: its acceptance tests (written first), the full unit suite and the affected E2E pass; the review approves.
- The run's commits use the Conventional Commits form once #279 is merged (its own commits already do).
- Each finished step marks its row of the Progress table below (sdlc-record, #290) and the portal shows it.
- Phase 2 onwards: a release whose version and notes come from the issues' types (#280).

## Progress

| Step | Status | Run | Commit / PR | Issue |
|---|---|---|---|---|
| 1. The issue's type | done | 20261205-123121-ca991810 | c24fe1f4 | #277 |
| 2. The kinds map for every type | done | 20261205-153522-6c3f7172 | e719551 | #278 |
| 3. Conventional Commits, skill and guard | done | 20261205-123122-5a62acd0 | 0c0123c0 | #279 |
| 3b. The defaults per type, wizard and Settings | done | 20261205-153524-9cce0ebf | 24255e8 | #291 |
| 4. Releases read the types | done | 20261206-013858-7fc4ad1a | 46d160c | #280 |
| 5. Workflows screen by category | done | 20261206-030340-a657201d | f6ab314 | #289 |
| 6. perf workflow | done | 20261205-211256-22a32532 | 8e3e33e | #281 |
| 7. chore and style workflows | done | 20261205-183054-cb104bf5 | 50ed211 | #282 |
| 8. test workflow | done | 20261205-183056-7d96f816 | 0786989 | #283 |
| 9. build/deps workflow | done | 20261205-183057-3e8d1b57 | 5d70943 | #284 |
| 10. ci workflow | done | 20261205-211258-cec34257 | 1466a7a | #285 |
| 11. Release analysis on import | done | 20261205-231324-d4f695ba | 5c1eeb4 | #286 |
| 12. revert workflow | done | 20261205-211300-f7c76237 | 580ea4c | #287 |
| 13. Breaking change modifier | not started | — | — | #288 |
