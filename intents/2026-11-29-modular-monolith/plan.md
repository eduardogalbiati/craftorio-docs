---
item: 2026-11-29-modular-monolith
issue: "#172 (sub-issues #173 to #180 and the follow-ups #498, #499, #507, #508, #520 to #523, #528; the frontend has its own epic #482 since 2026-12-09)"
doc_stage: build
status: accepted          # accepted by the owner (engineer / tech lead) on 2026-11-29
spec: spec.md (signed off)
date: 2026-11-29
translation: plan.pt-BR.md
---

# Plan: the engine as a modular monolith

Eight steps, one issue each. Every step leaves main green and can stop there.

> [!NOTE]
> **Figures re-measured on 2026-12-08** on main at `acfd41e1`, read with `scripts/layers.js`'s require graph (lazy requires included) and the 23-module map of the spec; the 26 new `engine/` files and the new `domains/mockup` and `domains/writing` take a module each. Suite time: median of the successful runs of 2026-11-30 to 2026-12-08 (167 runs). The 2026-11-29 figures were 326 root test files, 75 violations of 1,101 requires and 460 s of suite per run.

```mermaid
flowchart LR
  A[1 · Map and rule<br/>#173] --> B[2 · Tests with owner<br/>#174]
  B --> C[3 · Selection by module<br/>#175]
  A --> D[4 · Typed entries<br/>#176]
  D --> E[5 · Break the cycle<br/>#177]
  D --> F[6 · Contracts<br/>#178]
  E -.-> G[7 · Split run and service<br/>#179]
  F -.-> H[8 · Measure again<br/>#180]
```

## Files that change

**New**
- `packages/engine/modules.json`: each file's module, each module's layer and entry.
- `packages/engine/domains/<module>/index.js`: the typed public entry, one per module.
- `packages/engine/test/<module>/contract.test.js` and `packages/engine/test/helpers/module-contract.js`.
- `scripts/module-metrics.js`: the graph's and the runs' numbers.

**Changed**
- `scripts/layers.js`, `scripts/check.js`: the `modules` rule, the deep-import rule, their shrinking lists, the report.
- `scripts/typecheck.js`: the entries in `CHECKED`.
- `scripts/contract.js`, `scripts/generated-files.js`: a hash per module.
- `packages/engine/engine/affected-tests.js`, `packages/engine/engine/suite-step.js`, `scripts/affected-tests.js`: the selection by module.
- `workflows/ai-development-local-hero.yaml` and the workflows that share its suite steps: `scope: module`.
- `packages/engine/test/`: 472 root test files moved to `test/<module>/`.
- `packages/engine/engine/run/`, `packages/engine/engine/machine-actions.js`: the step registry.
- Docs: `docs/agents/engine.md`, `docs/agents/testing.md`, `docs/features/test-options.md`.

## Order of work

1. **Map and rule (#173).** `modules.json`, the rule in `npm run check`, the 112 violations frozen. No file moves.
2. **Tests with an owner (#174).** The 472 root tests go to `test/<module>/`; a guard for tests with no owner. One PR, with few runs open.
3. **Selection by module (#175).** `scope: module` in the suite step and the final round; the whole suite at release and at night. Expected: 714 s → about 590 s of suite per run.
4. **Typed entries (#176).** An `index.js` per module with `// @ts-check`, the leaves first; deep imports in a ratchet (1,534 today).
5. **Break the cycle (#177).** The step registry, utilities moved down, `workspace → providers` inverted; the frozen list reaches zero.
6. **Contracts (#178).** `contract.test.js` and a hash per module, the five most consumed first. Expected: about 410 s of suite per run.
7. **Split `run` and `service` (#179).** By feature, to 30 source files per module at most.
8. **Measure again (#180).** The same numbers as the baseline, after steps 3, 5 and 6.

> [!NOTE]
> **Done when:** no cycle between modules, every module with a typed entry and a contract test, and the measured suite time per run posted on #172 against the 714 s baseline.

## Risks

> [!WARNING]
> **Step 2 moves 472 files.** Open branches that touch them conflict. It lands alone, when the roadmap is quiet.

> [!WARNING]
> **Step 3 runs fewer tests.** What a run misses shows at night. Step 8 counts those cases; if they pass one a week, the selection goes back one level (consumers' whole tests).

> [!WARNING]
> **Steps 5 and 6 are the real work.** 112 requires to undo and contract tests for 23 modules. Each module lands in its own PR.

## Progress

| Step | Status | Run | Commit / PR |
|---|---|---|---|
| 1. Module map and rule in the check (#173) | not started | | |
| 2. Every test file in its module (#174) | not started | | |
| 3. Suite selection by module (#175) | not started | | |
| 4. Typed public entries (#176) | not started | | |
| 5. No upward require, no cycle (#177) | not started | | |
| 6. Contract tests and hashes (#178) | not started | | |
| 7. `run` and `service` split (#179) | not started | | |
| 8. Measured again (#180) | not started | | |
