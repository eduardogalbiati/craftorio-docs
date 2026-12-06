---
item: 2026-12-06-documents-screens
issue: "eduardogalbiati/craftorio#260"
doc_stage: build
status: accepted          # by the product owner on 2026-12-06 (the split into issues and the roadmap order)
spec: none: the frozen frames (assets/issues/editor-redesign/, C1–C8) and the issues' tasks are the specification
date: 2026-12-06
translation: plan.pt-BR.md
---

# Plan: the Documents screens, from the list to the editor

Written by hand after the issues were filed (owner, 2026-12-06): each step is an issue already on GitHub, so accepting this plan files nothing. The list (#319) shipped before this plan. Every step's screen follows its frames under `assets/issues/editor-redesign/`, linked in the issue under "Design frames" (#361).

## Order of work

On the craftorio roadmap, stages J to R (2026-12-06); one stage at a time because the editor's steps change the same files.

1. **Sections layout and next-step bar** (#325): frames C2, C3, C6.
2. **Changes one at a time** (#326): frame C1.
3. **Decision cards, recorded in one writer pass** (#327): frame C2.
4. **Plan sign-off: issues preview, epic and roadmap** (#331): frame C5b.
5. **Writer drawer with its queue, and the run's moments** (#328): frames C3, C3b, C4a–C4f.
6. **The stepper uses the list's stage names** (#352).
7. **Reviewer verdict and notes pinned to sections** (#329): frame C5a.
8. **The change review follows frame C1** (#362).
9. **Optional intent interview** (#333): frames C7a–C7c.
10. **Document language as a preference** (#332): frames C6, C6b.
11. **Plan sign-off validates the mockups and says what happens next** (#350): frame C5b.
12. **Mockups from the spec** (#334): frames C8a–C8c.
13. **History timeline and whole-document compare** (#330): later, off the roadmap.

## Risks

- The editor's steps change `fronts/plan/views/docs/` together: parallel runs conflict, so they go one stage after another.
- A screen can follow the tasks and miss the frame (#343, #326): the UI Reviewer compares with the frames since #361.

## Proof

Each step's run: its unit and E2E tests, the UI Reviewer's comparison with the frames, and the exploratory rehearsal of the demo (`workspace/ensaio-exploratorio.md`).

## Progress

Filled in by the Code & Build workflows at each step: the run, the commit and the PR (in remote mode) or the local merge.

| Step | Status | Run | Commit / PR | Issue |
|---|---|---|---|---|
| 1. Sections layout and next-step bar | done | 20261206-150615-98e0e3ab | 79d85af6, local merge into main | #325 |
| 2. Changes one at a time | done | 20261206-163532-55c56afe | 6fd7ed3b, local merge into main | #326 |
| 3. Decision cards, recorded in one writer pass | not started |  |  | #327 |
| 4. Plan sign-off: issues preview, epic and roadmap | not started |  |  | #331 |
| 5. Writer drawer with its queue, and the run's moments | not started |  |  | #328 |
| 6. The stepper uses the list's stage names | not started |  |  | #352 |
| 7. Reviewer verdict and notes pinned to sections | not started |  |  | #329 |
| 8. The change review follows frame C1 | not started |  |  | #362 |
| 9. Optional intent interview | not started |  |  | #333 |
| 10. Document language as a preference | not started |  |  | #332 |
| 11. Plan sign-off validates the mockups | not started |  |  | #350 |
| 12. Mockups from the spec | not started |  |  | #334 |
| 13. History timeline and whole-document compare | not started |  |  | #330 |
