---
item: 2026-11-26-agentic-factories
date: 2026-11-26
author: Claude (Code session), from the owner's request of 2026-11-26
translation: study.pt-BR.md
stage: study             # initiative: study | intent | spec | plan | building | released
stage_guess: false
visibility: public
kind: study
issues: []
prs: []
release: null
roadmap: null
state_note: "study only, no issue filed. Five of its seven gaps are candidate issues for craftorio#48 (Better agents) and craftorio#13 (AI-SDLC fixes). The published report is the owner's private artifact (pt-BR); this summary and the research notes (notes.md) were written from it at the migration"
type: study
area: [workflows, engine]
package: none
value: 3
effort: 4
resolves: []
related: []
---

# Study: Craftorio and the agentic software factories

How far Craftorio's architecture follows what Dex Horthy, Lauren Tan and the 2026 market say about software factories built on agents. Read-only study of 2026-11-26 over the local `main` (`docs/`, `packages/engine`, `workflows/`, `.craftorio/workflows/`).

The full report, in Portuguese, is an artifact private to the owner ("Craftorio e as fábricas agênticas"). The research behind it, with every source and its confidence, is in [notes.md](notes.md).

## Summary

- **The "12 Factory App" is not a written document.** It is Dex Horthy's talk with 12 practices for a software factory, "A software factory needs pressure in both directions" (AI Engineer CODE 2026, 2026-11-12), launched with the No AI Slop manifesto. The list of 12 comes from the transcript and the press; there is no official page.
- **Craftorio is well aligned:** a deterministic engine, strong verification (acceptance tests before the code, machine checks, evidence, claim verification), specs and plans approved by a person, and context controlled by handoffs.
- **The main gaps are the ones Horthy and Tan stress most:** turning repeated mistakes into automatic checks, evals that measure quality when a model or a skill changes, and a reviewable plan per issue in proportion to its risk.
- **In places Craftorio goes further:** the Night watch with permissions and undo, the Oracle with an allowlist that never answers a gate, locked acceptance tests against reward hacking, observability per turn.

## Scoreboard

| Source | Author, date | Craftorio |
|---|---|---|
| 12 practices of the factory | Dex Horthy, 2026-11-12 | 5 follows, 7 partly |
| Advanced Context Engineering (RPI, then QRSPI) | Dex Horthy, 2025-08, updated 2026 | 5 follows, 4 partly |
| Trust before parallelism | Lauren Tan, 2026-09 to 2026-11 | 7 follows, 3 partly, 2 not |
| No AI Slop manifesto (the resolutions that apply) | AIE CODE speakers, 2026-11-12 | 3 follows, 2 partly, 1 not |
| 12-Factor Agents (compared earlier) | Dex Horthy, 2025-04 | 11 follows, 2 partly |

## Gaps worth closing

In order of value: how much each improves what ships against the effort.

1. **A repeated mistake becomes an automatic check** (Tan 5, Horthy 6, manifesto 12). Gather the findings of `code_review`, `rule_check` and `verify_change` across runs. When the same kind appears N times, the retrospective proposes a lint rule, a test or a machine check, not only skill text, with the diff ready for the owner to accept.
2. **Evals of the flow itself** (Horthy 8 and 12). A fixed set of reference issues, run in simulation on a copy, whenever the model, effort, a skill or a workflow changes. They compare green runs, cost, review rounds and rework. A real run's failure becomes a new case.
3. **A plan per issue, in proportion to its risk** (ACE 2 and 6, Horthy 3). For a high-complexity issue, or one touching the conflict map's hot files, a short `plan` step after `warm_up`: the approach, the interfaces and the files. An optional gate (or an Oracle review) comes before `develop`.
4. **Human review by sampling, by risk** (Tan 11 and 12, manifesto 9). A per-project policy: always review what is high-impact or irreversible, and show X% of the auto-merged runs for review after the merge. What the review finds feeds gap 1.
5. **Context as a share of the window** (ACE 4). Replace the fixed `max_context` with a target relative to the model's window (compact at 50%, say) and show the share in the run's chat.
6. **Outcome and human-attention metrics** (Horthy 11, manifesto 10). Next to the 24/7 chip: revert rate, rework after merge, and human minutes at gates per change shipped.
7. **Parallelism tied to trust** (Tan 1). The project's parallel run slots go up or down with its recent record. This is worth less until gap 6 exists to feed it.

## Candidate issues

No issue was opened. Where each gap would go:

| Gap | Epic | Why |
|---|---|---|
| 1 · A repeated mistake becomes a check | craftorio#48 (Better agents) | It is about the agents' checks (ESLint, types). |
| 2 · Evals of the flow | craftorio#13 (AI-SDLC fixes), or a new epic | It measures the whole flow, not one agent. |
| 3 · A plan per issue | craftorio#13 | It changes the development workflow. |
| 4 · Review by sampling | craftorio#13 | A gate policy of the SDLC. |
| 5 · Context as a share | craftorio#48 | A small per-agent setting. |
| 6 and 7 · Metrics and parallelism | to be decided | They depend on 1 and 2. |
