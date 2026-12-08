---
item: 2026-12-08-issue-trackers
issue: "eduardogalbiati/craftorio#474"
doc_stage: spec
status: draft             # a first draft in phases, for the owner to shape
author: Claude (Code session)
date: 2026-12-08
translation: spec.pt-BR.md
---

# Spec: issue-tracker integration, in phases

## Phase 0 — the close is guaranteed (#467)

- When a run's branch is merged into the local base, the engine checks that some commit closes each of the run's issues; if not, it appends `Closes #<n>` to the last commit (after the history cleanup, no empty commit).
- On the PR path the engine ensures the PR description holds `Closes #<n>`.
- After the push, each issue that should have closed and is still open is closed with a comment naming the commit (GitHub and GitLab).

## Phase 1 — Run events and triggers first, then Connectors (#479, #468, #469)

**Decision (owner, 2026-12-08): architecture first.** The run emits events (run, step/agent started, finished, stuck; gates; PR; push; release; factory on/off) and a **Triggers** screen holds rules "when <event, filters> then <actions>", stored in `.craftorio/project.yaml` beside today's inbound triggers (#479). Updating a tracker, updating the documentation, notifying, a webhook or starting another workflow are **actions**; one event can feed several rules (e.g. "run delivered" moves the Jira card and updates the docs). The tracker updater below is the first action set.

**Settings › Connectors.** One card per connector, grouped: Orchestrators (Claude, Codex, …), Code hosts (GitHub, GitLab), Issue trackers (Jira, Linear, …). Each card: status (connected / not signed in / not installed), what it is used for, Connect · Configure · Disconnect. A project whose remote is GitHub or GitLab shows that connector connected with no step. Setup's install and sign-in steps reuse the same cards. Tokens are stored as secrets.

**Run events → tracker actions.** A deterministic updater, no model call:

| Run event | Default action (each switchable) |
|---|---|
| Run started | status "in development" (GitHub: label; GitLab: label/board list); comment with the run link |
| PR opened | status "awaiting review"; comment with the PR link |
| Waiting at a human gate | comment (off by default) |
| Delivered (PR merged, or merged locally and pushed) | status "done"/close; comment with the commits |
| Failed for good | status back to "to do"; comment with the reason |

A failed tracker call is logged and retried and never fails the run.

## Phase 2 — Jira (#470, #471)

- **Connect:** site URL, email and API token; project and board picked from the API; Test connection.
- **Mapping:** the board's real statuses listed; each run event mapped to a transition; unmapped events change nothing.
- **Comments:** per event on/off and a short template.
- **PR model:** delivery is the PR merge; the card waits in the mapped "awaiting review" status until then.
- **Sync:** a button that compares merged/closed PRs with the cards and applies missing transitions, listing what it changed.
- **Inbound:** the backlog lists the board's cards (status/JQL filter); a card can start a run; its text reaches agents only as a #118 spec.

## Phase 3 — Linear and others (#472)

Linear with the same contract (team, workflow states, comments, PR model, Sync, inbound). Trackers without an adapter: an opt-in, model-driven fallback through the tracker's MCP server, with its cost shown.

## Phase 4 — the configuration assistant (#473)

"Suggest for me" on a connected tracker reads its statuses, recent card movements and the PR flow, and pre-fills the mapping and comment options with a reason each; nothing is saved until accepted. A question box answers in context. Built as a reusable piece for other configuration screens.

## Mock-ups to make before building

The Connectors screen (cards and a tracker's configuration panel with the mapping table), and the Sync result.
