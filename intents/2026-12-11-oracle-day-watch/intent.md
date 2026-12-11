---
item: 2026-12-11-oracle-day-watch
doc_stage: intent
status: draft             # waiting for the product owner's acceptance
author: Claude (Code session), from the owner's words on 2026-12-11
approver: Eduardo Galbiati (product owner)
date: 2026-12-11
translation: intent.pt-BR.md
stage: intent
stage_guess: false
kind: feature
area: [engine, app]
value: 5
effort: 4
issues: []
prs: []
release: null
roadmap: null
type: feature
resolves: []
related: []
---

# Intent: the Oracle keeps watch by day

## Problem

A roadmap runs for hours, and somebody has to stay near it. A run stops at a question with an obvious answer, a pull request is green and stays still because the base moved, the main branch turns red and nobody knows until another run meets it, the engine stops and nothing starts it again. Each one costs minutes to solve and hours when nobody is looking.

The Night watch already does part of this, only at night and with its own permissions. By day the person is the watch.

Seen in one morning of this project (2026-12-11), each solved by hand:

- a run stopped because its design "was not there", and it was;
- a green pull request that conflicted with the one merged ten minutes before;
- three failures on the main branch that no run had caused, met by the next pull request;
- a free lane that no item took, for a reason only the log had;
- an engine that did not come back after a restart.

## Proposed outcome

- **The Oracle follows the runs, the pull requests and the main branch, day and night**, and solves by itself what it is allowed to.
- **The person decides what it may do**, in plain words: answer a question that has a recommended answer, retry a step, bring a branch up to date, open a fix for a red main branch. The careful choice is the default.
- **It calls the person only for what is theirs**: one message with what happened, why it matters, the answer it would give, and what goes on meanwhile.
- **Everything it did is in one place**, with how to undo it.
- **What it cannot see is said**: an engine that does not answer is told by somebody outside it.

## Who is affected

- **The person**: stops watching, and gets fewer and better questions.
- **The Oracle**: the Night watch's rules become the watch's rules, with hours as a choice.
- **The engine**: the gates, the pull request monitor, the check of the base branch, the restart.

## Constraints

- It never merges what is not green, never publishes a version, never changes a permission, and never answers a question about security, money or deletion.
- A permission is given by the person, one by one, and can be taken back at any moment.
- It spends little: it reads what the engine already knows, and calls a model only to judge.
- With no AI connected, the watch still says what stopped.

## Open questions

1. Which permissions are on from the start, if any?
2. How does it tell the person away from the computer?
3. Does the Night watch become a schedule of this one, or stay apart?
