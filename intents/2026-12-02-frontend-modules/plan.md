---
item: 2026-12-02-frontend-modules
issue: "#482 (epic: the frontend as modules, phase 2 of #172; sub-issues #239 to #248)"
doc_stage: build
status: approved          # approved by the owner on 2026-12-02, open questions D1 to D4 as recommended
spec: spec.md (approved)
date: 2026-12-02
translation: plan.pt-BR.md
---

# Plan: the frontend as modules

Ten steps, one issue each, under the epic #482. Every step leaves main green and can stop there. Step 6
waits for #175 (the engine's selection by module); #218 (the E2E suites of the changed screens), which
step 10 joins, closed on 2026-12-02 with `scripts/e2e-screens.js`.

> [!NOTE]
> **Figures re-measured on 2026-12-08** on main at `acfd41e1`, with the spec's definitions: the 33-module
> map rebuilt file by file (a screen module is a parent suite of `e2e-suites.json`), page globals by
> `scripts/dep-map.js`'s rule (a name declared locally is not a use), selection reach by
> `affected-tests.js`'s own rules, UI rounds from `selection.changed` in `runs/<id>/events.jsonl`. The
> same method on the study's commit (`3a96ca2a`) gives back 56 violations, the cycle of 8, 234 scripts,
> 8,515 keys and 86 UI rounds; it does not give back 1,109 uses (439), 986 globals (722) or 469 s per
> round (258 s), so those three are restated with the new method. Since 2026-12-02: 308 → 355 front files,
> 234 → 280 page scripts, 714 → 853 front tests, 56 → 57 violations, the same cycle of 8.

```mermaid
flowchart LR
  A[1 · Map and report] --> B[2 · Globals rule<br/>and ratchet]
  A --> C[3 · Tests with owner]
  A --> D[4 · Harness by module<br/>generated page]
  A --> E[5 · Catalog namespaces]
  C --> F[6 · Selection by module]
  D --> F
  E --> F
  B --> G[7 · Break app.js<br/>no cycle]
  G --> H[8 · Typed public globals]
  H --> I[9 · Screen contracts]
  F -.-> J[10 · Measure, one map<br/>with #218]
```

## Decisions after the re-measurement (owner, 2026-12-09)

All five questions of the 2026-12-08 re-measurement, as recommended:

1. **A module is a parent E2E suite (33 modules)**, not a sub-suite (54): sub-suites share files and cannot own them. E2E keeps using the sub-suites.
2. **The 7 screen files with no suite get one before step 1:** #505.
3. **A guard for new front tests comes before step 3:** #506.
4. **The new baseline is accepted** (477 uses, 786 globals, 261 s per UI round) in place of the three study figures that do not reproduce.
5. **Structure first:** the order becomes 1 → 2 → 4 → 7, then 3, 8, 9, 5, 6, 10. The value is mostly smaller context for the agents and the fixed sub-selection of step 4; the suite time gain (~1.4 min per UI run) comes later.

**Where it runs:** on a branch `refactor/frontend` cut from `main` after the engine refactor (`refactor/modules`, #172) is merged and measured, because steps 1, 2 and 6 build on #173's layer rule and #175's selection. The kit's icon set for every screen (#503) runs last.

Order on the roadmap: #505 → #239 → #240 → #242 → #245 → #506 → #241 → #246 → #247 → #243 → #244 → #248 → #503.

## Order of work

1. **Module map and report (#239).** `fronts/modules.json`: each front file's module and layer, each module's
   files, offered globals and channels; `scripts/dep-map.js` prints the module matrix.
   **Files:** `fronts/modules.json`, `scripts/source-tree.js`, `scripts/dep-map.js`, `scripts/check.js`.
   **Done when:** the 355 front files map to 33 modules (23 parent screen suites, not the 44 sub-suites
   of #221); an unmapped file fails `npm run check`; the report prints 477 uses and 57 against the
   layers. Seven screen files match no suite's `sources` today (the Runs board `workflows-runs*`,
   `backlog-new-issue.js`, `project.js`, `project-summary.js`, `project.css`): they get one.
2. **Globals rule with a ratchet (#240).** The `modules` rule of #173 reads page globals too.
   **Files:** `scripts/layers.js`, `apps/desktop/test/layers-345.test.js`.
   **Done when:** a new upward or screen-to-screen global use fails the check naming file, global and
   modules; the 57 are frozen with a reason; a stale entry fails until removed.
3. **Every front test in its module (#241).** The 853 front tests go to `fronts/<front>/test/<suite>/` and
   `packages/ui-kit/test/<module>/`; a guard for tests with no owner. One PR per front.
   **Files:** the test folders, `test/test-suite-layout-305-306.test.js`, `docs/agents/testing.md`.
   **Done when:** every front test has one owner module; the 153 front tests that name no screen's file
   (22 of them in `fronts/build`; the study counted 48 for `build/home`) are placed.
4. **Page harness by module, generated page (#242).** `loadApp({ modules })` loads the base layers and the named
   modules; `index.html`'s lists are generated from the map; `test-reads.js` maps a page test to its
   modules' files.
   **Files:** `packages/ui-kit/test/renderer-app-harness.js`, `agent-chat-page-harness.js`,
   `fronts/plan/test/discovery-board-harness.js`, `apps/*/renderer/index.html`,
   `scripts/generated-files.js`, `packages/engine/engine/test-reads.js`.
   **Done when:** a change to `toast.js` selects the page tests that load it (still 0; 314 tests load the
   page through a harness); the page (280 scripts, 54 stylesheets) is byte-identical to today's after
   generation.
5. **Catalog namespaces (#243).** Each of the 130 namespaces has an owner in the map (79 single, 29 shared by two
   or three, 14 common, 8 no page script uses); a changed key selects its owners' tests.
   **Files:** `fronts/modules.json`, `packages/engine/engine/affected-tests.js`,
   `apps/desktop/test/i18n-catalog-check-329.test.js`.
   **Done when:** a key change in `backlog.` selects `build/backlog`'s tests and the catalog guards, not
   the 104 tests a change to `en.json` selects today (10,540 keys, 1.6 MB with `pt-BR.json`).
6. **Selection by module in runs (#244).** The front joins #175's `scope: module`: own tests, consumers'
   contracts, screens of a changed channel schema, guards.
   **Files:** `packages/engine/engine/affected-tests.js`, `suite-step.js`, `workflows/*.yaml`.
   **Done when:** the replay of the 111 UI rounds of 2026-12-02 to 2026-12-08 selects the estimated sets;
   whole suite at release and night unchanged.
7. **Break `app.js`, no cycle (#245).** A boot registry for the run kit's inits; `esc`, `$`, `errMsg` to the
   design kit; navigation to settings and dashboard through the frame.
   **Files:** `packages/ui-kit/app.js`, `view-registry.js`, the run kit, the 6 uses of settings and dashboard.
   **Done when:** the frozen list is empty; no module cycle; `app.js` used by fewer than 40 files (116
   today; 986 lines, under the cap since #443).
8. **Typed public globals (#246).** One entry per module with `// @ts-check` and JSDoc, typed in
   `page-globals.js`; reading an unoffered global is a violation, with a ratchet.
   **Files:** each module's entry, `packages/contract/page-globals.js`, `jsconfig.pages.json`.
   **Done when:** the base modules and five screens are typed; `npm run typecheck` passes (68 page
   scripts already have `// @ts-check`, 31 at the study).
9. **Screen contracts (#247).** `contract.test.js` per screen: its channels exist, its page tests' fake answers
   match each channel's schema; a channel's schema hash selects its screens.
   **Files:** `fronts/*/test/<suite>/contract.test.js`, `packages/ui-kit/test/helpers/screen-contract.js`,
   `scripts/contract.js`.
   **Done when:** the 54 channels called by several screens (of 383 the page calls, 450 in the contract)
   are covered first; a schema change selects exactly the screens that call it.
10. **Measure, one map with #218 (#248).** The study's measurement becomes a repository script; #218's changed
    files → E2E suites mapping reads the module map, so the two never disagree.
    **Files:** `scripts/front-module-metrics.js` (new), `scripts/e2e-screens.js` (#218), `scripts/check.js`.
    **Done when:** the script reproduces the baseline within 10% (1,047 files, 261 s per UI round; suite per
    UI run 304 s, median, 2026-12-02 to 2026-12-08); numbers posted on #482 after steps 4, 6 and 7.

> [!NOTE]
> **Expected (estimate, the study's proportions, not re-simulated):** the 111 UI rounds of 2026-12-02 to
> 2026-12-08 took 7.3 h of suite; −7% after step 6 alone (6.8 h), −19% with #172's engine modules (5.9 h),
> −28% with `service` split by screen (#179) (5.3 h). Per UI run, 304 s → about 220 s at best: about 1.4
> minutes. The study's model (59 s + 0.56 s per file) no longer fits: rounds now cost 32 s + 0.27 s per
> file, so a round selects 14% more files (918 → 1,047) in the same time (258 s → 261 s). Two shifts change
> the split: 63% of UI rounds also changed engine files (91% in the study), and shared models now bring
> 20% of the selected files (12%): a shared model reaches 927 tests (779), `i18n.js` 1,713 (1,439).

## Risks

> [!WARNING]
> **Step 3 moves 853 files** (139 more in six days, still added at each front's `test/` root) and step 4
> rewrites the page's lists: they land alone, front by front, when the roadmap is quiet.

> [!WARNING]
> **Step 4 selects more page tests** (182 per UI round, median, in the study; not re-measured, and the page
> tests grew from 240 to 314): it closes a hole, and costs time until the smaller harness makes each page
> test faster.

> [!WARNING]
> **Step 7 is the real work**: 57 uses to undo, 21 of them `app.js` calling the run kit; each base module
> lands in its own PR.

## Progress

| Step | Status | Run | Commit / PR |
|---|---|---|---|
| 1. Module map and report (#239) | not started | | |
| 2. Globals rule with a ratchet (#240) | not started | | |
| 3. Every front test in its module (#241) | not started | | |
| 4. Page harness by module, generated page (#242) | not started | | |
| 5. Catalog namespaces (#243) | not started | | |
| 6. Selection by module in runs (#244) | not started | | |
| 7. Break `app.js`, no cycle (#245) | not started | | |
| 8. Typed public globals (#246) | not started | | |
| 9. Screen contracts (#247) | not started | | |
| 10. Measure, one map with #218 (#248) | not started | | |
