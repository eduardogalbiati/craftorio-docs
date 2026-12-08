---
item: 2026-12-08-pull-requests
issue: "eduardogalbiati/craftorio#493"
doc_stage: intent
status: draft             # waiting for the product owner's acceptance and mockups
author: Claude (Code session), from the owner's decisions of 2026-12-07 and 2026-12-08
approver: Eduardo Galbiati (product owner)
date: 2026-12-08
translation: intent.pt-BR.md
depends_on:
  - 2026-12-01-prs-screen-design
stage: intent
stage_guess: false
visibility: public
kind: feature
issues:
  - eduardogalbiati/craftorio#493
  - eduardogalbiati/craftorio#434
  - eduardogalbiati/craftorio#435
  - eduardogalbiati/craftorio#436
  - eduardogalbiati/craftorio#426
prs: []
release: null
roadmap: null
state_note: "Draft from existing issues; roadmap stage T8 waits for the owner's mockups."
type: feature
area: [workflows, engine, app]
package: code-build
value: 5
effort: 5
resolves: []
related: [421]
---

# Intent: pull requests with Craftorio

## Problem

Teams review each other's pull requests by hand, and Craftorio only reviews PRs it opened itself or that a person asks for (#421). When a colleague requests changes on a Craftorio PR, a person has to read the review, ask for the fix and answer the comments. There is no project-level place to set how PRs behave (auto-merge, how often checks are watched, conflict fixing).

## Proposed outcome

- **Craftorio reviews colleagues' PRs** when asked (a review request or a label), with a gate before publishing the review, and approves by itself once its findings are resolved (#434).
- **The author side answers reviews by itself**: fixes what was asked, replies with the commit, re-requests review, within round limits (#435).
- **A Pull requests section in project settings**: auto-merge, check-watch interval, conflict fixing (#436), with per-run and per-stage overrides of auto-merge (#426).

## Open questions

1. Which mockups first: the review gate card, the settings section, or the PR screen states?
2. Round limits for answering reviews: per PR or per reviewer?

Related: #421 (reviews of people's PRs), the PRs screen study (`2026-12-01-prs-screen-design`), #493 (epic).
