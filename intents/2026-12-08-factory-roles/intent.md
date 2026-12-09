---
item: 2026-12-08-factory-roles
issue: null
doc_stage: intent
status: draft             # waiting for the product owner's acceptance
author: Claude (Code session), from the owner's questions on 2026-12-08
approver: Eduardo Galbiati (product owner)
date: 2026-12-08
translation: intent.pt-BR.md
depends_on:
  - 2026-12-08-continuous-flow     # the PO per slot and self-healing live there (#464)
  - 2026-12-08-night-report        # the morning report the Oracle sends
stage: intent
stage_guess: false
visibility: public
kind: feature
issues: []
prs: []
release: null
roadmap: null
state_note: "Opened on 2026-12-08 after a week of running the factory by hand. No issue yet: the owner reviews the roles and the rule map first."
type: feature
---

# Who decides what in the factory: Oracle, Product Owner, Supervisor, the engine and the machine daemon

## Why

For a week the factory ran with an assistant session operating it by hand. Every ten minutes it answered gates, retried runs, pushed branches, closed issues, filled slots and watched the engine. Along the way the owner took many decisions with it ("an epic stays off the roadmap until I schedule it", "a test-failure gate is answered with continue, then main is fixed", "push to my phone only when blocked"). Those decisions live in that session's notes and memory, not in Craftorio. A survey on 2026-12-08 found 22 such rules outside the product: 6 missing and 16 partly there.

Craftorio already has three agents that could own them: the **Oracle** (the master agent the owner talks to), the **Product Owner** (the Backlog's planner) and the **Supervisor** (a run's recovery). Today their borders are blurry, and none of them acts on its own between the owner's visits. This intent draws the borders, turns the owner's decisions into data that all of them read, and plans how to check that they decide like the operator did. It also has to work for people who run Craftorio on their own computers, on Windows, Linux or macOS, with or without WSL.

## Roles

| Role | Answers for | Decides alone | Raises to the Oracle |
|---|---|---|---|
| **Oracle** | the whole factory and the owner's policy | what the policy covers; waking the PO or the Supervisor; telling the owner (phone) only when the factory is blocked | what no rule covers goes to the owner |
| **Product Owner** | what runs and when: backlog, dependencies, priority, filling slots, replanning on a schedule | order and dispatch inside the policy | scheduling an epic the owner left off; a bug that jumps the queue; a priority conflict |
| **Supervisor** | how each run goes: failures, gates, stuck runs, resume or retry | recovering a run; answering a test-failure gate with continue | a workflow that is wrong for the issue; a bug in Craftorio itself; anything that changes the roadmap |
| **Engine** (no AI) | the mechanical part of a run: push the destination branch, close the issues, publish the status | everything, deterministically | when it fails, it tells the Oracle |
| **Machine daemon** (no AI) | the machine: the engine's health, restarts, updates, memory, and the report to the system administrator | everything, deterministically, by the policy | reports every incident to the admin and to the Oracle |

- The PO and the Supervisor may call the Oracle, the same way the Oracle calls them (`request_agent`). The Oracle still never changes anything itself: it routes each change to its owner.
- **A bug in the project vs a bug in Craftorio.** A bug in the project the factory works on (an imported project, or Craftorio when it works on itself) that blocks the roadmap jumps the queue; any other bug goes to its epic, off the roadmap. That call is the PO's. A bug in Craftorio found while working on someone's project is not that project's: it becomes an issue for Craftorio (or a notice to whoever maintains it), and the project goes on with a workaround. That call is the Supervisor's, decided with the Oracle.

## The owner's policy as data

The rules become a policy file in the workspace that the three agents read, instead of living in one assistant's memory. Each rule has an id, the role that applies it, its trigger, its action and whether it needs the owner. Examples:

- `epic.unscheduled`: an epic stays off the roadmap until the owner schedules it (PO).
- `gate.test_failure`: answer with continue, then open the fix for main (Supervisor).
- `notify.phone`: only when blocked with no way forward (Oracle).

The owner edits the policy in a screen; the agents cite the rule id in every decision they log.

## Rule map (survey of 2026-12-08)

| Rule | Owner role | Today | Existing issue |
|---|---|---|---|
| E1 Watch the engine and restart it when it stops answering | Machine daemon | manual | none |
| E2 Self-healing: test-failure gate → continue; stuck run → stop and resume; failed run → retry or resume; issue left open → close | Supervisor (gates, runs) + Engine (close) | partly: Night watch only retries | #460 |
| E3 Fill free slots with ready items of later stages | PO | partly: one stage at a time | #379, #458 |
| E4 Restart a stopped roadmap while work remains | PO | manual | — |
| E5 The engine updates itself when main gets fixes | Machine daemon | manual (the engine ran on 12-06 code) | none |
| E6 Read GitHub's native "blocked by" links | PO | partly: only the `## Depends on` section | none |
| E7 Phone only when blocked | Oracle | manual | #479 (partly) |
| E8 A stage that waits for an event before it starts | PO | manual | — |
| E9 Concurrency follows memory (lower after an OOM) | Machine daemon | manual | — |
| E10 Watch the account's weekly limit | Oracle | manual | — |
| P1 Every issue gets complexity, impact and area labels | PO | partly | — |
| P2 Stages of 2 to 3 items | PO | partly | — |
| P3 Destination epic per theme; off the roadmap until scheduled | PO (asks the Oracle) | memory only | none |
| P4 A bug that blocks the roadmap jumps the queue | PO | partly | #462 |
| P5 Red nightly E2E on main → its fix goes first; release only on green | PO | manual | — |
| W1 A refactor that moves tests | Workflow | blocked #174 | #495 |
| W2 A run whose base is not main pushes the base and closes its issues | Engine | manual | none |
| W3 After a behaviour fix, look for the old behaviour in features and tests | Workflow | manual | — |
| T1 Show which account a run used | Screen | missing | #494 |
| T2 Morning report of a night of work | Oracle | partly | #449 |
| T3 Runs off the roadmap followed by hand | PO | manual | — |
| S1 The public status generated by the engine, not a cron script | Engine | external script | #476 |

The details of each rule, with the files that hold the partial support, are in the survey (kept outside this repository).

## Checking that they decide like the operator

1. **A case library from this week.** Every decision the operator took is turned into a case: the state the operator saw (run events, roadmap, gates), what was decided, and why. Examples: the #174 gate (a workflow that may not move tests), the 1.10.0 release gates, test-failure gates, filling a slot, closing an issue by hand. Each case is replayed against the agents; the result is the same decision, a different one, or "asks the owner".
2. **Shadow mode.** For a period, the agents decide in parallel with the operator but act on nothing; each decision goes to a decision log with the rule it cites. A daily comparison lists agreements and differences per decision type.
3. **Promotion per decision type.** A type (answer a test-failure gate, retry a failed run, fill a slot…) moves from shadow to active after enough agreements and no harmful difference. The owner sees the comparison and promotes; the decision log stays on.

## The machine daemon (owner's idea, 2026-12-08)

The watch over the engine should not live in the engine, nor in the desktop app, which may be closed. It becomes **its own small application, a daemon that always runs on each machine** that hosts an engine:

- **Watches** the engine of its machine: is it answering, are its runs moving, how are memory, disk and the account's limit.
- **Acts** on the mechanical part, by the policy: restarts a frozen engine (and WSL, when the engine lives there), lowers concurrency after an out-of-memory, updates the engine between runs and never in the middle of one, and rolls back if the new version does not start.
- **Reports to a system administrator:** the machine's health, each incident and what it did about it, on a status channel the admin follows (a screen in the app, the phone, an e-mail or a webhook). The admin may be the owner on one computer, or someone looking after several machines of a team.
- **Several machines:** with workers on other machines (2026-12-06-horizontal-scaling), each machine runs its daemon, and the admin sees them all in one place. The Oracle reads the daemons' reports, but the daemon does not depend on the Oracle or on AI: it keeps working when the engine or the account is down.

## Running on other computers

- **No WSL or shell assumptions in the product.** Today's watchdog is `wsl --shutdown` plus a Windows scheduled task, and the helpers are bash scripts. In the product, the daemon is Node and installs itself as the system's own service: a systemd user unit on Linux, a launchd agent on macOS, a service or scheduled task on Windows. Restarting WSL is one adapter among others.
- **The desktop app** shows the daemon's state and can install or repair it, but the factory does not need the app open.
- **Policy and decision log** live in the workspace folder, so they move with it and look the same on every system.
- **Notifications** go through Craftorio's own channels (desktop notification, the phone gates, the admin's channel), not through a system tool.

## Out of scope

The continuous-flow dispatch itself (#464, #458), the morning report itself (#449), the account screens (#494) and the refactor workflow kinds (#495) have their own issues; this intent only says which role owns them.

## Open questions

- How many agreements promote a decision type, and who may promote: the owner only, or the Oracle under a policy rule?
- Is the policy one file per workspace or one per project? (An imported project may want different rules.)
- When the PO and the Supervisor disagree (a fix that jumps the queue vs a run that wants to retry), does the Oracle decide or ask the owner?
