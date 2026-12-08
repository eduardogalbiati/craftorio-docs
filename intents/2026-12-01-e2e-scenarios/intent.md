---
item: 2026-12-01-e2e-scenarios
issue: "none yet (study; related: #9, the 64 quarantined scenarios)"
doc_stage: plan
status: proposed          # a study for the owner to choose from; nothing is decided
author: Claude (Code session), from the owner's request of 2026-12-01
approver: Eduardo Galbiati (product owner)
date: 2026-12-01
translation: intent.pt-BR.md
stage: released        # initiative: study | intent | spec | plan | building | released
stage_guess: false
visibility: public
kind: study
issues:
  - eduardogalbiati/craftorio#216
  - eduardogalbiati/craftorio#217
  - eduardogalbiati/craftorio#218
  - eduardogalbiati/craftorio#219
  - eduardogalbiati/craftorio#220
  - eduardogalbiati/craftorio#221
  - eduardogalbiati/craftorio#222
  - eduardogalbiati/craftorio#223
  - eduardogalbiati/craftorio#9
prs: []
release: v1.5.0
roadmap: null
state_note: "the study became issues #216-#223, all closed, #217-#223 listed in the 1.5.0 changelog; #9 (the quarantined scenarios) is still open. Migrated from the local branch study/e2e-scenarios, commit 1bf3ee77"
type: infra
area: [app]
package: none
resolves: []
related: []
---

# Intent: fewer E2E scenarios, grouped by screen

## Problem

The E2E suite grows by about three scenarios per issue, each one opening the app again to look at a screen another scenario already opened.

![Scenarios in the suite: today and the three options](images/scenarios.svg)

- **817 scenarios in 134 feature files**, from 329 issues. 192 of those issues have exactly 3 scenarios: the test writer adds "the issue's scenarios" and never touches the ones that exist. 66 of the 134 feature files are named after an issue number, not a screen.
- **It grew 33% in five days**: 562 scenarios at v1.5.0 (2026-11-15), 614 on 2026-11-26, 817 on 2026-12-01.
- **The same walk, over and over.** 660 scenarios start with the same plain `the app is open`; 711 steps are `I open "…" in the sidebar`. 320 scenarios share their first four action steps with another one (98 groups); 74 have an action sequence identical to another scenario's and differ only in what they check.
- **Opening the app is 39% of the time.** In the whole-suite run of 2026-11-26 (614 scenarios, 21.2 min, 4 workers) the launch took 3.0 s of a scenario's 7.8 s; walking to the screen took another 19%. Today's suite is estimated at 28 min (25.5 min without the quarantined ones).
- **Steps are written once and never reused.** 2,434 step definitions in 130 files (29,020 lines); 1,397 (57%) are used by a single scenario, 2,022 (83%) by a single feature file, 21 by none.
- **The same thing is tested twice.** 290 of the 329 issues also have a unit test file named after them (68 with a DOM-level test: 195 scenarios). 59 scenarios check Portuguese texts, next to 27 i18n unit test files.
- **No scenario walks a whole journey.** One scenario of 817 goes from the first-start Setup through the wizard to a run; none finishes the wizard and starts a run. That is what the owner still checks by hand before each release ([exploratory.md](../../agents/testing/exploratory.md): 54 variants, 8 whole paths, 16 run checks).
- **A run protects only its own issue.** It runs its `@issue-<n>` scenarios and the 13 `@smoke` ones (about 30 s); the screen's other scenarios run only at release, where a failure costs a fix round. 64 scenarios have been in quarantine since v1.5.0 (#9).

![Where a scenario's time goes](images/time-shares.svg)

![How the suite grew](images/growth.svg)

Why now: at this rate the suite passes 1,000 scenarios this month, and #9 would fix 64 scenarios one by one that a regrouping rewrites anyway.

## Proposed outcome

- Every scenario belongs to **one of 24 screen suites** (a folder per screen inside its front), and a map says which source files each suite covers.
- A run that changes a screen runs **the smoke set and that screen's suite**; the whole suite runs at release and at night.
- An issue **extends the screen's scenarios** instead of adding three new ones; `npm run check` holds a budget per suite that only shrinks.
- The scenarios that share a launch and a path are **merged into journeys**: about 525 scenarios instead of 817, about 22 min instead of 28.
- A separate **exploratory suite** of about 20 long journeys encodes the owner's manual battery (the Setup, the Settings, the eight whole paths) in simulation; it runs at release only. The manual battery keeps what needs real models or a phone.
- The **64 quarantined scenarios** are settled by the regrouping: rewritten into their screen's journeys, moved to a lane that has a GPU, or dropped.
- The gain is **measured**: scenarios, step definitions, whole-suite time and per-run E2E time, before and after each step.

![Scenarios per screen: today and option B](images/suites.svg)

## Affected users and systems

- **The owner**: a shorter release suite, a smaller manual battery, failures that name a screen.
- **The test writer and the healer** (workflow agents): one feature file per screen to read and extend, instead of a new file per issue.
- **The files**: `features/`, `fronts/<id>/features/` and their `steps/` (134 feature files, 130 step files), `playwright.config.js`, `scripts/e2e.js`, `scripts/source-tree.js`.
- **The workflows and skills**: the E2E step of `workflows/*.yaml` (`@issue-<n>` plus `@smoke` today), the `e2e-test-writer-*` skills, the E2E release workflow.
- **The docs**: `docs/agents/testing/`.
- **Not affected**: the app's behaviour, the unit tests' selection (the modular monolith item, #172), the channel contract.

## Constraints

- **No coverage lost silently.** Every merged or dropped scenario is listed with where its checks went (a journey, a unit test, or dropped with the reason).
- **`@issue-<n>` stays** as a tag on the merged scenario, so an issue's checks can still be found and run.
- **Screen by screen.** Each suite lands in its own PR with the suite green before and after; the roadmap keeps running meanwhile.
- **Simulation only.** No scenario calls a real model, the exploratory suite included.
- **No new tool**: Playwright and playwright-bdd, tags and Playwright projects as today.
- **Never greener than true.** The whole suite still runs before a release.

## Open questions

**D1. How far to go?**
**Recommended:** option B of the [plan](plan.md): regroup by screen and merge into journeys. A alone does not stop the growth; C rewrites about 700 scenarios as DOM tests, a large and risky change.

**D2. What does a run execute?**
**Recommended:** the smoke set, plus the suite of each screen the run changed (from the map), capped at about 2 min; the two large suites (roadmap, project wizard) are split in sub-suites so none passes 25 scenarios. Today a run executes only its own issue's scenarios and the smoke set.

**D3. When does the exploratory suite run?**
**Recommended:** at the release tag, blocking, after the whole suite; at night without blocking (it files an issue), as the modular monolith's D2.

**D4. Where do the WebGL scenarios run?**
**Recommended:** in a `@webgl` lane that runs only where the city draws (the Windows machine, or software WebGL on the engine host), at release. 34 of the 64 quarantined scenarios are there.

**D5. Do the Portuguese-text scenarios stay in E2E?**
**Recommended:** one tour per front in Portuguese (about 8 scenarios); the other 51 become catalogue checks in the i18n unit tests that already exist.

**D6. Does #9 wait for this?**
**Recommended:** yes. #9 becomes "none left in quarantine", closed by the steps of this plan.
