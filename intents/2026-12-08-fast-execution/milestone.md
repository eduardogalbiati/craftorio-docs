---
item: 2026-12-08-fast-execution
title: Fast, scalable execution
summary: "More delivered issues per hour and per dollar: tests, modules, workers, scheduling, cost per step, templates."
issue: "eduardogalbiati/craftorio#457"
doc_stage: plan
status: proposed
author: Claude (Code session), from the owner's idea on 2026-12-08
approver: Eduardo Galbiati (product owner)
date: 2026-12-08
translation: milestone.pt-BR.md
depends_on:
  - 2026-12-08-tests-tab
  - 2026-11-29-modular-monolith
  - 2026-12-06-horizontal-scaling
  - 2026-12-02-project-templates
stage: intent
stage_guess: false
visibility: public
kind: milestone
issues:
  - eduardogalbiati/craftorio#457
  - eduardogalbiati/craftorio#454
  - eduardogalbiati/craftorio#373
  - eduardogalbiati/craftorio#172
  - eduardogalbiati/craftorio#450
  - eduardogalbiati/craftorio#456
prs: []
release: null
roadmap: null
state_note: "An initiative grouping several intents as one concept (owner, 2026-12-08)."
type: improvement
area: [engine, workflows]
package: distributed
value: 5
effort: 5
resolves: []
related: []
---

# Milestone: fast, scalable execution

Craftorio should run more work, faster and cheaper, on any project, starting with its own repository.

## Why one initiative

The limits are the same everywhere:

- **The test suite is the bottleneck.** 27 minutes in one CI job; about 22 % of a run's working time.
- **One machine does everything.** Agents and suites compete for CPU and memory; three suites at once ran the factory out of memory.
- **Runs in parallel touch the same files.** Two runs changed the same button in opposite directions on the night of 2026-12-07.
- **Models are chosen per step without measurement.** One model is 82 % of the cost of a night.
- **Imported projects were not made for agents.** Their tests cross module lines, so every shortcut falls back to running everything.

Each of these has its own intent. Together they are one goal: more delivered issues per hour and per dollar, without losing safety.

## The pillars

| Pillar | What it gives | Initiative |
|---|---|---|
| **See and improve tests** | A Tests tab with coverage and a guided path to refactor and organise tests, an agent proposing improvements with their gains, new tests isolated by rule | [Tests tab](../2026-12-08-tests-tab/intent.md) · #454, #455 |
| **Modules with contracts** | Craftorio in modules, tests by module; the layout templates follow | [Modular monolith](../2026-11-29-modular-monolith/intent.md) · #172 |
| **Workers** | Deterministic steps on other machines while agents stay local | [Horizontal scaling](../2026-12-06-horizontal-scaling/intent.md) · #373, #380 |
| **Scheduling without conflicts** | Dependency links, no parallel runs on the same files, every slot busy | #381, #379 (under #373); [Continuous flow](../2026-12-08-continuous-flow/intent.md) · #464 |
| **Cost per step** | The most cost-effective model per step, measured; development on Opus | #450 |
| **New projects born optimised** | Templates with modules, parallel-ready tests and the Tests tab working | [Project templates](../2026-12-02-project-templates/intent.md) · #456 |

## Suggested order

1. **Scheduling** (#381 is running): stops conflicts between parallel runs.
2. **New tests come out isolated** (#455): the test writer and the reviewer enforce unit tests with mocked dependencies and E2E by module, so nothing gets worse.
3. **The Tests tab** (#454): coverage, then a guided refactor of the existing tests keeping coverage, with predicted gains.
4. **Workers for deterministic steps** (#380, then #373).
5. **Templates** (#456).

The module refactor (#172) runs alongside, as Craftorio's own application. The order is a proposal for the owner to confirm.

## How it is measured

From the run records, before and after each pillar:

- suite minutes per run;
- runs per day per machine;
- cost per delivered issue;
- runs blocked by a conflict or by memory.
