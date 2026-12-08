---
item: 2026-12-06-exploratory-user-agents
issue: "eduardogalbiati/craftorio#377"
doc_stage: intent
status: draft             # waiting for the product owner's acceptance
author: Claude (Code session), from the owner's idea on the night of 2026-12-06
approver: Eduardo Galbiati (product owner)
date: 2026-12-06
translation: intent.pt-BR.md
stage: intent
stage_guess: false
visibility: public
kind: feature
issues:
  - eduardogalbiati/craftorio#377
prs: []
release: null
roadmap: null
state_note: "Opened by the owner on 2026-12-06 after a night of exploratory subagents testing each roadmap stage; problem first, the solution is for the spec."
type: feature
area: [workflows, app, engine]
package: distributed
value: 4
effort: 5
resolves: []
related: []
---

# Intent: exploratory user agents after delivery

## Problem

Craftorio's SDLC ends when the change is merged, released and recorded. Nobody uses the feature the way a person will before a person does.

On the night of 2026-12-06, before a live demo, the owner and Claude did that step by hand.

- **The test.** After each roadmap stage, a subagent opened the Windows app (driven over CDP). It used the new screens as a person would, compared them with the approved design frames side by side, took screenshots and reported what was wrong.
- **What it found.** Every stage had findings the factory's own checks had passed: layouts far from the frames, a button that silently wiped a typed answer, a toast with a raw `{commit}`, a sign-off that offered to create the same issues twice. All became issues (#362, #368, #369, #374, #375, #376) or direct fixes.
- **It lives outside the product.** It runs on scratchpad scripts and in a chat, and only because someone was awake to run it.
- **Its findings never reach the product's own place for problems.** Monitor › Errors (#634) only reads production sources (Sentry, logs, a webhook).
- **It is not repeatable.** There are no personas, no schedule, and nothing tied to the end of an intent or a release.

## Proposed outcome

- **Monitoring as the SDLC's last step.** When an intent's issues are all delivered (and optionally at each release, periodically or on demand), exploratory agents use the delivered feature like users, without blocking any work.
- **A deterministic part and an exploratory part.**
  - The scripted paths come from the spec's scenarios and the approved frames.
  - Then the agents explore beyond them: edge cases, other languages, slow paths, errors.
- **Findings with evidence, where problems live.** Each finding goes to Monitor › Errors as a source of its own. It carries the steps, screenshots (app vs frame), severity and the criterion or frame it breaks, and it can become an issue or an intent with one click.
- **An arena of simulated users.** Later, several agents with different personas (a first-time user, a power user, someone on a slow machine, another language) use the product at once, as the AI Arena already runs several models.
- **Bounded cost.** Each exploration has a budget and a time cap, shown before it runs.

## Affected users and systems

- **The product owner:** reads the findings in Errors and decides what becomes work.
- **Workflows:** a new exploratory workflow chained after the SDLC record (sdlc-record) of an intent's last issue, or run from a release or a schedule.
- **App:** Monitor › Errors (a new source and the evidence view), the intent's card (the "monitored" step), the Arena for the multi-user mode.
- **Engine:** a driver for the app (CDP/Playwright, as the E2E harness and the UI Reviewer already use), personas, budgets.

## Constraints

- **Never blocks delivery.** It runs after the merge or release; its findings are proposals, not gates.
- **Uses the same references as the build:** the approved frames, the spec's scenarios, the interface language.
- **Safe by default.** It runs against a rehearsal or sandbox project or data, never a person's production data. It does not merge, release or send messages.
- **Evidence or it did not happen.** Every finding has steps and screenshots; duplicates of open issues are linked, not refiled.
- **Cost visible** before each run and capped.

## Open questions

1. **Trigger:** the end of an intent only, or also each roadmap stage (as tonight), each release, a nightly schedule?
2. **Driver:** reuse the E2E harness (Playwright/Electron) or the CDP driver used tonight? How does it run on Windows, macOS and Linux?
3. **Personas:** who defines them (the PO, the spec), and how many per run?
4. **Errors screen:** one source "Exploratory agents" or one per persona/run? How are the screenshots stored?
5. **From finding to work:** an issue per finding, or the PO groups them into one intent?
6. **Arena:** the same AI Arena workflow with personas instead of models, or a new one?

Related: #377 (epic), #634 (Monitor › Errors), the AI Arena (`fronts/plan/views/arena`), #144 (workflows), #292 (SDLC flow).
