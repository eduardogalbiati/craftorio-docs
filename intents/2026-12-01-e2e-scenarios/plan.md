---
item: 2026-12-01-e2e-scenarios
issue: "none yet (study; related: #9)"
doc_stage: plan
status: proposed          # options for the owner to choose from; no issue is filed
author: Claude (Code session), from the owner's request of 2026-12-01
date: 2026-12-01
translation: plan.pt-BR.md
---

# Plan: fewer E2E scenarios, grouped by screen

Three options, a recommendation (B), and eight steps that can each become an issue. The numbers come from [inventory.md](inventory.md): every feature file and scenario, with its proposed suite.

![Whole-suite time: today and the three options](images/suite-time.svg)

## Today and proposed

| | Today | A · regroup | B · journeys (recommended) | C · thin layer |
|---|---:|---:|---:|---:|
| Scenarios | 817 | 817 | about 525 | about 130 |
| Feature files | 134 | 24 folders, about 60 files | about 30 | about 30 |
| Step definitions | 2,434 | 2,434 | under 1,500 (ratchet) | about 400 |
| Whole suite, 4 workers | 28 min | 28 min | 22 min | about 11 min |
| Exploratory suite (release only) | by hand | by hand | about 20 journeys, 7 min | about 20 journeys, 7 min |
| In quarantine | 64 | 64 | 0 | 0 |
| A run executes | its issue + smoke | its screens + smoke | its screens + smoke | its screens + smoke |
| Scenarios rewritten | 0 | 0 (moved) | about 450 merged | about 700 moved to DOM tests |

## The 24 suites

A suite is a folder in its front (`fronts/build/features/roadmap/`), tagged `@screen-roadmap`. Wall time is with 4 workers.

| Front | Suite | Files today | Scenarios today | Quarantined | Scenarios in B | Wall time today → B |
|---|---|---:|---:|---:|---:|---:|
| ai | agents-and-oracle | 6 | 33 | 2 | 23 | 59 → 47 s |
| ai | night-watch | 1 | 13 | 0 | 8 | 22 → 17 s |
| analyser | city-and-quality | 3 | 56 | 25 | 32 | 202 → 169 s |
| analyser | reports-and-analyses | 3 | 16 | 2 | 9 | 41 → 30 s |
| analyser | security | 1 | 17 | 0 | 7 | 38 → 25 s |
| build | artifacts | 1 | 10 | 0 | 6 | 16 → 11 s |
| build | backlog | 6 | 32 | 1 | 23 | 77 → 67 s |
| build | product-owner | 3 | 25 | 0 | 14 | 46 → 33 s |
| build | project-wizard | 18 | 118 | 1 | 72 | 220 → 168 s |
| build | projects | 1 | 8 | 0 | 6 | 13 → 11 s |
| build | releases | 2 | 22 | 2 | 16 | 41 → 32 s |
| build | roadmap | 14 | 110 | 9 | 69 | 309 → 259 s |
| build | run | 13 | 70 | 10 | 49 | 145 → 124 s |
| build | run-pull-requests | 5 | 13 | 0 | 13 | 26 → 26 s |
| build | runs-list | 6 | 20 | 0 | 15 | 35 → 30 s |
| build | workflows | 6 | 25 | 0 | 17 | 41 → 32 s |
| plan | discovery | 1 | 13 | 0 | 12 | 18 → 17 s |
| plan | documents | 1 | 13 | 1 | 9 | 17 → 14 s |
| plan | inbox | 1 | 6 | 0 | 5 | 6 → 5 s |
| plan | mockups | 1 | 20 | 0 | 15 | 31 → 27 s |
| shell | language | 10 | 35 | 0 | 8 | 61 → 17 s |
| shell | settings | 12 | 65 | 2 | 36 | 102 → 68 s |
| shell | setup-and-clis | 6 | 24 | 1 | 20 | 42 → 39 s |
| shell | shell-and-home | 13 | 53 | 8 | 41 | 86 → 75 s |
| | **Total** | **134** | **817** | **64** | **525** | **28 → 22 min** |

Roadmap and project wizard are split in sub-suites (roadmap: board, stage actions, item inputs, states; wizard: sources, analysis step, review) so that no suite a run executes passes 25 scenarios.

## What merges into what

The rule: scenarios of one suite that share the launch and the first steps of their path become one scenario that walks the path once and checks each thing in turn, four originals at most per scenario; each keeps its `@issue-<n>` tag. The "Shared path" column of [inventory.md](inventory.md) is the group.

| Today | Becomes |
|---|---|
| 24 scenarios that open Settings › General and switch the interface to Portuguese, in 10 files | 8 tours, one per front and the shell; the other texts go to the i18n catalogue tests |
| 32 scenarios that open the wizard on "import a repository" with a local repository (21 + 11) | 8 journeys in `project-wizard/sources` and `project-wizard/analysis` |
| 9 scenarios with the identical walk `Backlog › Roadmap`, in `backlog.feature` and `roadmap.feature` | 3 in `roadmap/board` |
| 7 scenarios that open the stage actions menu of stage 3 | 2 in `roadmap/stage-actions` |
| 26 scenarios on the seeded project "billing-service" (City, Quality, Reports) | 8 in `city-and-quality` and `reports-and-analyses` |
| 5 scenarios that open the Start panel on the workflow "feature", in `run.feature` and `secret-scan.feature` | 2 in `run` |
| 14 files of three scenarios each around the roadmap (`roadmap-skip-next-804`, `roadmap-waiting-merge-797`, …) | sections of the roadmap sub-suites |

Counted overlaps: 74 scenarios with an action sequence identical to another's (49 removable), 78 near-duplicates (60% of their steps in common, 42 removable), 320 sharing their first four action steps (98 groups), 62 that only open a screen and look.

## Options

### D1 · How far to go

- [ ] **A · Regroup by screen, merge nothing**
  - **+** Mechanical: files move, a `@screen-<name>` tag, a map from source files to suites. A week of small PRs.
  - **+** A run can already execute its screen's suite.
  - **−** Still 817 scenarios and 28 min; the growth of three per issue goes on.
  - **−** The quarantine stays as it is.
- [x] **B · Regroup, then merge into journeys per screen** · recommended
  - **+** About 525 scenarios (−36%), 22 min (−21%), fewer step definitions, the quarantine settled on the way.
  - **+** The test writer's rule changes (extend the screen's scenario), so the suite stops growing by three per issue.
  - **−** About 450 scenarios are rewritten, suite by suite; a longer scenario stops at its first failure and hides the checks after it (hence the cap of four).
  - **−** The time gain is modest: the launch is still paid about 525 times.
- [ ] **C · A thin E2E layer: smoke, a few journeys per screen, the exploratory suite**
  - **+** About 130 scenarios and 11 min; the pyramid as the books draw it.
  - **−** About 700 scenarios' checks move to DOM tests; many need the real app (the wizard's clone, the run's gates, the city) and would lose what they prove.
  - **−** The largest and costliest change, with the largest risk of losing coverage without noticing.

> [!TIP]
> **Recommendation:** B, with A as its first two steps. A is useful alone, and each suite of B can stop there. C can be reconsidered per suite once B has shown which checks never needed the app.

## What runs when

| Lane | Contents | A run | Night | Release |
|---|---|---|---|---|
| smoke | 13 scenarios, 30 s | yes | yes | yes |
| screen suites | 24 suites, about 485 scenarios | the screens it changed | all | all |
| release only (`@slow`, `@webgl`, `@visual`) | 15 scenarios over 20 s (13% of the time), 34 city and 3D scenarios, 12 visual | no | yes | yes |
| exploratory (`@exploratory`) | about 20 journeys | no | yes, not blocking | yes, blocking |

`playwright.config.js` already leaves `@quarantine` out with `grepInvert`; `@exploratory`, `@slow` and `@webgl` work the same way, each with its variable (`npm run test:e2e:exploratory`). The run's E2E step changes its `--grep` from `@issue-<n>|@smoke` to `@screen-<name>|@smoke`, the screens coming from the map.

## The exploratory suite

It encodes [exploratory.md](../../agents/testing/exploratory.md) where simulation is enough. Each scenario starts on an empty data folder (a real first start) and is long on purpose.

| Journeys | Covers | Scenarios |
|---|---|---:|
| The Setup, its variants | C1 to C10 (AIs ready or not, Git missing, Gitleaks missing, both languages, back and reopen) | 4 |
| The Settings, change, restart, check saved | C11 to C20, C22 | 6 |
| The eight whole paths, Setup to the city and a first simulated run | P1 to P8, which cover O1 to O4, N1 to N4, G1 to G4, L1 to L4, U1, U2, A1 to A9, R1 to R5 | 8 |
| After the onboarding, in simulation | F1 (local merge), F2 (PR on a bare copy), F13 (roadmap by the Product Owner), F14 (Night watch retries) | 3 |
| **Total** | 52 of the 54 variants, the 8 paths, 4 of the 16 run checks | **about 21** |

Stays manual (the battery shrinks to this): C4 (signing in to a CLI), C21 (phone gates), the real analysis of P3, and F3 to F12, F15, F16, which need real models and projects with planted defects (about US$ 12 per battery). Estimated time: 60 to 90 s a journey, about 7 min with 4 workers.

## The 64 quarantined scenarios

| Cause (#9) | Scenarios | Where | Under B |
|---|---:|---|---|
| No WebGL on the engine host | 34 | `architecture` 25, `run-3d-view` 5, `city-map-modal` 3, `onboarding` 1 | Merge to about 12 in `city-and-quality` and `run`, tagged `@webgl`, run in the release lane where the city draws. Out of quarantine without a fix on the host. |
| Stale: wait for a gate that no longer opens (feature defaults to Automatic) | about 25 | `roadmap` 6, `run` 5, `navigation` 3, `releases` 2, `ways-of-working` 2, one each in 8 files | Rewrite while merging: the journey picks "Validated" first, as `run.feature` already does. About 8 journeys. |
| Stale: the Reviewer's default model changed | 1 | `agent-providers` | Drop from E2E: a default is data, checked by a unit test. |
| Header wraps at 1400 px | 1 | `header` | A real layout question: keep, as a `@visual` scenario of `shell-and-home`. |
| No D-Bus keyring on the host | 1 | `engine-connection-security` | Release lane on Windows, with `@serial`. |
| Flaky under load | 1 | `live-updates` | Rewrite its wait when `shell-and-home` is merged. |
| Not classified in #9 | 1 | | Looked at with its suite. |

## Order of work

```mermaid
flowchart LR
  A[1 · Map and baseline] --> B[2 · Move into screen suites]
  B --> C[3 · A run executes its screens]
  B --> D[4 · The writer extends, budget per suite]
  D --> E[5 · Merge the small suites]
  E --> F[6 · Merge the five large suites]
  A --> G[7 · Exploratory suite]
  F -.-> H[8 · Measure again, close #9]
  G -.-> H
```

1. **Map and baseline.** `scripts/e2e-inventory.js` (this study's parser, kept): every scenario, its suite, its steps' definitions, its time from `results.json`. A `e2e-suites.json` map (suite → feature folder, source globs). The numbers of this page become the baseline. No scenario changes.
2. **Move into screen suites.** The 134 files move into the 24 folders, each scenario gets `@screen-<name>`; the 21 unused step definitions go. One PR per front, the suite green before and after. This is option A.
3. **A run executes its screens.** The E2E step selects `@screen-<name>|@smoke` from the changed files; `@slow`, `@webgl` and `@exploratory` lanes in `playwright.config.js`; the whole suite at release and at night.
4. **The writer extends, with a budget.** The `e2e-test-writer-*` skills: add a check to the screen's scenario, a new scenario only for a new path. `npm run check` refuses a suite above its count of scenarios and of step definitions (a list that only shrinks).
5. **Merge the small suites.** The 19 smaller suites, one PR each, from the "Shared path" groups; each PR lists every original scenario and where its checks went. Language: 59 scenarios to 8 tours plus catalogue checks.
6. **Merge the large ones.** Project wizard (118), roadmap (110), run (70), settings (65) and city-and-quality (56), in sub-suites; the stale and WebGL quarantined scenarios are rewritten here.
7. **The exploratory suite.** The helper scripts of the manual battery move to `scripts/exploratory/`; the 21 journeys; `exploratory.md` keeps only what stays manual. Independent of steps 2 to 6.
8. **Measure again, close #9.** The baseline's numbers again; no `@quarantine` tag left.

> [!NOTE]
> **Done when:** every scenario is in a screen suite, no suite a run executes passes 25 scenarios, none is in quarantine, the exploratory suite runs at release, and the measured numbers are posted against this page's.

## Risks

> [!WARNING]
> **A merged scenario hides checks after its first failure.** The cap of four originals per scenario, and soft assertions for independent checks of one screen.

> [!WARNING]
> **Step 2 moves 134 files.** Open runs that add a scenario conflict. One front per PR, when the roadmap is quiet, as the modular monolith's step 2.

> [!WARNING]
> **Step 3 makes a run's E2E longer on a large screen** (up to about 2 min instead of 30 s). The cap of 25 scenarios per suite bounds it; the smoke set alone remains an option per workflow.

> [!WARNING]
> **The estimates are from a merge rule, not from rewritten scenarios.** Step 5 measures the first suites; if a merged suite saves under 15% of its time, steps 5 and 6 stop at the groups with identical walks.

## How the numbers were made

- **Counted** (local main `10fb10e5`, 2026-12-01): the feature files parsed with `@cucumber/gherkin`, each step matched to its definition with `@cucumber/cucumber-expressions`. 18 steps of 8,189 did not match (quotes and slashes in the pattern), so 3 of the 24 "unused" definitions are false.
- **Measured**: `results.json` of the whole-suite run of 2026-11-26 in WSL (614 scenarios, 611 passed, 1,274 s, 4 workers), with each step's duration. 584 of today's scenarios have a measured time; the others are estimated from their steps' mean durations.
- **Estimated**: option B groups a suite's scenarios by their first three action steps, four at most per merged scenario, and saves the shared steps' time once per scenario merged away. Option C assumes a smoke set, four journeys per suite and the exploratory suite at 20 s a scenario.
- **By file name**: an issue "also has a unit test" when a test file ends in its number; issue numbers of the old repository can collide, so 290 of 329 is an upper bound.

## Progress

| Step | Status | Run | Commit / PR |
|---|---|---|---|
| 1. Map and baseline | not started | | |
| 2. Move into screen suites | not started | | |
| 3. A run executes its screens | not started | | |
| 4. The writer extends, budget per suite | not started | | |
| 5. Merge the small suites | not started | | |
| 6. Merge the large ones | not started | | |
| 7. The exploratory suite | not started | | |
| 8. Measure again, close #9 | not started | | |
