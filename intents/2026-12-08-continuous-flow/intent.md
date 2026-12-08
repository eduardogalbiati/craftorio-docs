---
item: 2026-12-08-continuous-flow
issue: "eduardogalbiati/craftorio#464"
doc_stage: intent
status: draft             # waiting for the product owner's acceptance
author: Claude (Code session), from the owner's idea on 2026-12-08
approver: Eduardo Galbiati (product owner)
date: 2026-12-08
translation: intent.pt-BR.md
depends_on:
  - 2026-12-08-fast-execution       # the initiative this belongs to (#457)
  - 2026-12-06-horizontal-scaling   # more slots once workers exist
stage: intent
stage_guess: false
visibility: public
kind: feature
issues:
  - eduardogalbiati/craftorio#464
  - eduardogalbiati/craftorio#381
  - eduardogalbiati/craftorio#458
  - eduardogalbiati/craftorio#459
  - eduardogalbiati/craftorio#460
  - eduardogalbiati/craftorio#461
  - eduardogalbiati/craftorio#462
  - eduardogalbiati/craftorio#463
prs: []
release: null
roadmap: null
state_note: "Opened by the owner on 2026-12-08. Only #381 is on the roadmap; the rest waits until the proposal is well built."
type: feature
area: [engine, app, workflows]
package: distributed
value: 5
effort: 5
resolves: []
related: []
---

# Intent: continuous flow — chained issues fill run slots, deliveries are explored

## Problem

The roadmap is a sequence of stages. With three runs in parallel, the factory only keeps moving because someone watches it: every time a run ends, a person (today an outside Claude session on a heartbeat) reads the queue, checks which files the candidates touch, picks the next issue, answers test-failure gates, retries failed runs, pushes again when main moved and closes issues left open. Nobody opens the app to use what was just delivered, so bugs a user would see in a minute arrive later.

Three risks grow with parallelism:

- **Choosing on stale information.** An issue's `## Expected files` is a prediction from the day it was filed. With chains, issues wait days; a refactor in the middle moves the code under them, and the slot choice uses old paths.
- **Two runs on the same code.** Seen on 2026-12-08: #413 and #412 flipped the same button in opposite directions.
- **Incomplete deliveries.** A run that merges with a bug a user finds at once should not count as delivered.

## Proposed outcome

- **A flow, not only stages.** Issues are chained by their dependencies (#381); a fixed number of run slots is kept busy; issues enter slots when ready and leave delivered. A new **Flow** tab in the roadmap, beside the sequential one, shows it like a Kanban of slots (#463), with a Fable prototype first.
- **The PO decides each free slot** when a run ends, with a small, fixed context: deterministic filters first (links, file overlap, stale predictions), the model only when there is a real choice, with the reason shown (#458).
- **Fresh predictions.** Before an issue enters a slot, its predicted files are checked against today's code with git (milliseconds, no model): renamed paths rewritten, stale ones refreshed cheaply; the overlap check uses the running runs' real changed files; refactors run alone in their modules and mark waiting predictions stale when they merge (#459).
- **Self-healing the owner turns on**, case by case: test-failure gates, failed or stuck runs, rejected pushes, issues left open. It extends the Oracle's existing self-healing switch, which today never answers gates or pushes (#460).
- **A sandbox per project** runs the app, disposable and isolated, built from a commit (#461).
- **Every delivery explored.** After a merged run (or a package of runs), an agent opens the app in the sandbox and tests the feature; a bug found is filed, linked to the run's issue, and takes the next slot with urgency (#462).

## Who it is for

Owners running Craftorio unattended (nights, several projects), and teams who want "delivered" to mean "used once and working".

## How we'll know

- Idle slot minutes per day, and runs started by hand, go down.
- Parallel runs touching the same files: zero.
- Prediction hit rate (predicted vs changed files, #429) up after refresh.
- Bugs found after delivery by the owner or users, down; found by exploration, up.
- PO tokens per slot decision, small and recorded.

## Out of scope

Replacing the sequential roadmap (the two tabs read the same items); scheduling across projects; workers on other machines (horizontal scaling).

## Open questions

1. **Refactors in the flow:** run alone in their modules (a barrier), or only between packages of features and fixes?
2. **When to explore:** after every run, every N runs, or per release, by default?
3. **Urgency:** does a bug found by exploration preempt a waiting item only, or also pause a running one on the same files?
4. **Self-healing defaults:** which cases ship on by default, if any?
5. **Sandbox definition:** `.craftorio` first, or detect Dockerfile/compose first?
6. **Slots:** fixed by the owner, or sized from the machine (CPU, memory, suite time)?

Related: #457 (initiative), #379, #423, #424, #382, #377, #152, #89.
