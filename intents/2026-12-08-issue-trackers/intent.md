---
item: 2026-12-08-issue-trackers
issue: "eduardogalbiati/craftorio#474"
doc_stage: intent
status: draft             # waiting for the product owner's acceptance
author: Claude (Code session), from the owner's idea on 2026-12-08
approver: Eduardo Galbiati (product owner)
date: 2026-12-08
translation: intent.pt-BR.md
stage: intent
stage_guess: false
visibility: public
kind: feature
issues:
  - eduardogalbiati/craftorio#474
  - eduardogalbiati/craftorio#467
  - eduardogalbiati/craftorio#468
  - eduardogalbiati/craftorio#469
  - eduardogalbiati/craftorio#470
  - eduardogalbiati/craftorio#471
  - eduardogalbiati/craftorio#472
  - eduardogalbiati/craftorio#473
prs: []
release: null
roadmap: null
state_note: "Opened by the owner on 2026-12-08 after the demo; phased: phase 0 (#467) goes on the roadmap, the rest waits."
type: feature
area: [engine, app]
package: connectors
value: 5
effort: 5
resolves: []
related: []
---

# Intent: issue-tracker integration — the card moves with the run

## Problem

Craftorio assumes the issue lives on GitHub or GitLab, and even there it barely touches it.

- **Teams on Jira bridge by hand.** At the 2026-12-07 demo the team, who plan in Jira, had to connect an AI to Jira to copy cards into GitHub issues so Craftorio could work on them, and comment there. In the end the Jira card was never updated: the people who follow the work in Jira saw nothing move.
- **Even on GitHub the close is luck.** On the local path the issue closes only if an agent writes `Closes #n` in a commit. On 2026-12-08 #252 and #353 reached `main` and stayed open.
- **A run is invisible on the tracker.** Started, PR opened, waiting for a person, failed: none of it reaches the card.
- **Connections are scattered.** Orchestrators are installed in Setup, GitHub/GitLab come from the remote and the CLIs, and nothing else can be connected.

## Proposed outcome

- **A Connectors screen** in Settings: the orchestrators Setup installs (Claude and others), GitHub and GitLab (configured by default when the project's remote is one of them), and the issue trackers.
- **The card moves with the run.** A deterministic updater reacts to the run's events (started, PR opened, waiting at a gate, delivered, failed) and sets the tracker's status and leaves comments, each switchable, with no model call.
- **Jira and Linear connectors**: board and URL, which status each event moves the card to, which comments to leave (e.g. not on human gates), the PR model's "awaiting review", a Sync button that catches PRs merged outside Craftorio, and cards that can start a run directly, safely.
- **An AI on the screen** that reads the board, its columns and history, suggests the mapping, pre-fills the form and answers questions. The same pattern should reach every configuration screen.
- **Delivered in phases** so the basics unblock first: 0 the engine guarantees the close; 1 the screen and the updater on GitHub/GitLab; 2 Jira; 3 Linear and an MCP fallback; 4 the assistant.

## Who it is for

Teams whose planning lives outside GitHub (Jira, Linear), and every owner who follows work on the tracker rather than in Craftorio.

## How we'll know

- Issues left open after delivery: zero.
- A Jira team runs Craftorio with no copy of cards into GitHub and sees its cards move.
- Time to configure a tracker, with and without the assistant.

## Out of scope

Replacing the tracker's own automation; two-way sync of every field; trackers other than Jira and Linear beyond the MCP fallback.

## Open questions

1. **Inbound:** should a Jira card become a GitHub issue too (for the code host's links), or stay only in Jira?
2. **Status on GitHub:** labels, Projects columns, or both?
3. **Comments:** one template for all events, or per event?
4. **Assistant everywhere:** which configuration screens adopt it next?

Related: #474 (epic), #118 (outside issues reach runs as a spec), #425 (history cleanup).
