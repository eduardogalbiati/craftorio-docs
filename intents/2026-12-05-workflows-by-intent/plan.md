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

About 25–32 h of runs; 3–4 working days in stages of 2–3 items. Not on the roadmap until the owner schedules it.

> [!NOTE]
> Before step 3's guard is turned on in this repository, `CONTRIBUTING.md` records the switch to `type(area): subject (#n)` (spec D8).

## Risks

> [!WARNING]
> - **Existing projects**: projects without type labels must keep working as today (R2); a test on a project with only `bug`/`enhancement` guards it.
> - **The guard blocking runs**: a project with its own convention must not be forced into Conventional Commits (R3: the project's convention wins).
> - **The ci workflow needs a remote**: Local-only projects get the analysis (step 11) but no pipeline change until they have one.

## Progress

| Step | Status | Run | Commit / PR |
|---|---|---|---|
| 1. The issue's type | not started | — | — |
| 2. The kinds map for every type | not started | — | — |
| 3. Conventional Commits, skill and guard | not started | — | — |
| 3b. The defaults per type, wizard and Settings | not started | — | — |
| 4. Releases read the types | not started | — | — |
| 5. Workflows screen by category | not started | — | — |
| 6. perf workflow | not started | — | — |
| 7. chore and style workflows | not started | — | — |
| 8. test workflow | not started | — | — |
| 9. build/deps workflow | not started | — | — |
| 10. ci workflow | not started | — | — |
| 11. Release analysis on import | not started | — | — |
| 12. revert workflow | not started | — | — |
| 13. Breaking change modifier | not started | — | — |
