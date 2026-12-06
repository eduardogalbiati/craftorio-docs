---
item: 2026-12-06-mockups-screen
issue: "eduardogalbiati/craftorio#348"
doc_stage: build
status: accepted          # by the product owner on 2026-12-06 (proposal C and its split into issues)
spec: none: the frozen frames (assets/issues/mockups-redesign/, Ca–Cj) and the issues' tasks are the specification
date: 2026-12-06
translation: plan.pt-BR.md
---

# Plan: the Mockups screen, canvas first

Written by hand after the issues were filed (owner, 2026-12-06): each step is an issue already on GitHub, so accepting this plan files nothing. Every step's screen follows its frames under `assets/issues/mockups-redesign/`, linked in the issue under "Design frames" (#361).

## Order of work

On the craftorio roadmap, beside the editor's stages K to P (2026-12-06).

1. **Canvas first, floating toolbar, focus mode, one next step** (#343): frames Ca, Cb.
2. **The designer as a drawer, its moments, queue and failures** (#344): frames Cd, Ce, Cf.
3. **A fresh install runs several workflows at once** (#356), so a mockup can be made while the spec is written.
4. **The UI kit inside the screen, required to freeze** (#345): frames Ci, Cj.
5. **The floating toolbar follows frame Ca** (#360).
6. **Freeze without forcing issues, link a mockup to a spec screen** (#346): frames Cg, Ch.
7. **Frozen at the plan's sign-off, then only clone** (#349): frame Ca.
8. **Interaction flows chaining the mockup's screens** (#347): later, off the roadmap.

## Risks

- The Mockups steps change `fronts/plan/views/mockups/` together: they go one stage after another.
- A screen can follow the tasks and miss the frame (#343 → #360): the UI Reviewer compares with the frames since #361.

## Proof

Each step's run: its unit and E2E tests, the UI Reviewer's comparison with the frames, and the exploratory rehearsal of the demo.

## Progress

Filled in by the Code & Build workflows at each step: the run, the commit and the PR (in remote mode) or the local merge.

| Step | Status | Run | Commit / PR | Issue |
|---|---|---|---|---|
| 1. Canvas first, floating toolbar, focus mode, one next step | done | 20261206-163533-8eb1e370 | e0a3d91c, local merge into main | #343 |
| 2. The designer as a drawer | not started |  |  | #344 |
| 3. Several workflows at once on a fresh install | not started |  |  | #356 |
| 4. The UI kit inside the screen | not started |  |  | #345 |
| 5. The floating toolbar follows frame Ca | not started |  |  | #360 |
| 6. Freeze without forcing issues, link to a spec screen | not started |  |  | #346 |
| 7. Frozen at the plan's sign-off, then only clone | not started |  |  | #349 |
| 8. Interaction flows | not started |  |  | #347 |
