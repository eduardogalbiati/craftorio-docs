---
item: 2026-12-03-workflow-schedules
issue: "eduardogalbiati/craftorio#484"
doc_stage: plan
status: accepted          # accepted by the product owner on 2026-12-03, open questions Q1 to Q10 decided
author: Claude (Code session), from the owner's request of 2026-12-03
approver: Eduardo Galbiati (product owner)
date: 2026-12-03
translation: intent.pt-BR.md
stage: intent          # initiative: study | intent | spec | plan | building | released
stage_guess: false
visibility: public
kind: feature
issues:
  - eduardogalbiati/craftorio#484
prs: []
release: null
roadmap: null            # unknown at migration
state_note: "intent accepted, no spec yet; the epic #484 is open, next on the owner's plan (2026-12-10). Migrated from the unpushed branch docs/workflow-schedules, re-synced at its tip 0383ebe2 (Q5: a failed run is never retried)"
type: feature
area: [engine, workflows, app]
package: autonomy
value: 4
effort: 3
resolves: []
related: []
---

# Intent: scheduled workflow routines

## Problem

The slowest checks of this repository run only when someone cuts a release, so what they find has piled up by then, and the release pays for it.

- **The release is the first place the slow suites run.** `workflows/release.yaml` runs the whole unit suite, then the whole E2E suite (`e2e_lanes: all` gives `scripts/e2e.js` the `--all-lanes` flag: the `@slow` and `@webgl` scenarios too), then the exploratory battery (`exploratory_suite: run`, `npm run test:e2e:exploratory`), before the secret scan and the Ship gate. A day's feature and fix runs select their own tests and a small E2E set, never these.
- **So the drift shows up at the release.** The 1.5.0 release of 2026-12-03 took three runs and about 6 h (one failed after 1.4 h, two were cancelled after 1.9 h and 2.7 h; US$ 10.31 in agent turns) while the E2E lanes and the exploratory battery were made green again on `main` by hand (commits `05966468`, `e7a133ec`, `e6cf3a75`, `4e417bf2`). None of those failures came from the release's own change.
- **Nothing in the engine starts a workflow at a time.** Runs start from a person (the Start drawer, a roadmap's dispatch), from a platform event (`packages/engine/domains/triggers/triggers.js`: `issue_labeled`, `pr_comment`, `ci_failed`, polled every 2 min), from a cadence counted in runs (`packages/engine/domains/refactor/refactor-cadence.js`: a refactor every X runs), or from a chain (`packages/engine/domains/workflow/pipelines.js`, `<workspace>/pipelines/*.yaml`). The only nightly job, `scripts/exploratory/night.js` (`npm run test:e2e:exploratory:night`), says so in its header: it is scheduled by the OS because the engine has no scheduled command. It runs outside the engine, so it has no run folder, no cost record, no report screen and no place on the roadmap.
- **The factory does not look at itself on a schedule.** The material is there: every run keeps `<workspace>/runs/<run id>/summary.json` and `events.jsonl` (696 runs today), Analytics and the 24/7 meter read them (`packages/engine/domains/analytics/analytics.js`, `packages/engine/domains/run/occupancy.js`), and `workflows/retrospective.yaml` proposes skill and workflow edits from one run. But a retrospective is started by hand, one run at a time, and nothing compares runs across workflows, agents, rounds, failures and costs.

Why now: the roadmap runs several runs a day and the night is mostly idle; the owner wants that idle time to catch the drift before a release and to let the factory improve itself.

## Proposed outcome

- **A routine is a workflow plus a schedule.** The owner registers a routine in the project's settings, next to `triggers:` (`.craftorio/project.yaml`): which workflow (or saved pipeline) to start, with which fixed inputs, its own limits, and when: the days and the time (for example every night at 03:00, or every Sunday at 02:00). The engine starts it at that time as a normal run (its own run folder, events, cost and a place in the Night watch) and pauses the roadmap's dispatch while it runs, so nothing outside the engine (cron, Task Scheduler) is needed. A routine missed because the machine was off does not run; the app shows how many days it has gone without running. A failed run is not retried; after 3 failed runs in a row a routine is paused.
- **Every routine ends with two outputs:**
  - a **readable HTML report** of what it did and found, kept forever in the run's folder and reachable from the app;
  - a **list of suggested issues**, each with a title, a body with evidence, the triage labels (`complexity:n`, `impact:n`, `area:*`) and its destination. A suggestion that matches an open issue becomes a comment on that issue, not a new one.
- **Where the suggested issues go is local or remote**, per routine: the project's local backlog (`<workspace>/backlog/<project id>.local-issues.json`, `packages/engine/domains/backlog/local-backlog.js`: nothing leaves the machine) or the project's tracker (as `workflows/issue.yaml` files them, with `gh` or `glab`).
- **Self-improvement issues are local only** (owner, 2026-12-03). They are about the project's workspace, the workflows, skills and agents that project uses, not about its product code, so they go to that project's local backlog and never to the product repository.
- **Automatic or approved, the owner's choice per routine** (owner, 2026-12-03). When registering a routine the owner picks whether its suggested issues are created automatically at the end of the run, or wait for a human approval: a list to accept, edit or drop, as the issue workflow's `validated` and `auto` modes already differ. Created issues stay in the backlog with the owner, unless the routine was registered with "prioritize as soon as found": then they go straight to the project's roadmap.
- **Three first routines** to try the mechanism (owner, 2026-12-03):
  1. **Pre-release check.** On `main`, what the release runs: the whole unit suite, the E2E suite with `--all-lanes`, and the exploratory battery, with no Ship and no tag. Its report says what is red and since which commit; its issues name the failing scenarios. It takes over from `scripts/exploratory/night.js` as the nightly job.
  2. **Refactor of what came in.** The features and fixes merged since the routine's last run are analysed for refactors (the shape of `workflows/analyze-project.yaml` with `since`, the Refactor tab's proposals, `packages/engine/domains/refactor/refactor-proposals-run.js`), and the top ones become suggested `refactor` issues for `workflows/refactor.yaml`.
  3. **Self-improvement.** The runs since the routine's last run are analysed across workflows, agents, rounds, failures and costs (the run folders, the Analytics figures, the 24/7 meter, the Night watch's log `<workspace>/oracle/night-log.jsonl`), and the report lists optimisation opportunities with evidence: a step that fails often, a round that repeats, an agent that costs more than its peers, a gate that waits. Its issues go to the project's local backlog only.
- **The gain is measured.** For the pre-release check: the release's suite rounds, fix rounds and hours before and after (today: three runs and 6 h for 1.5.0). For all three: the suggested issues created, accepted, dropped and closed.

```mermaid
flowchart LR
  A[1 · Register<br/>workflow + schedule] --> B[2 · Start<br/>at the time, as a run]
  B --> C[3 · Report<br/>HTML with the run]
  C --> D[4 · Suggested issues<br/>local or remote]
  D --> E[5 · Create<br/>automatic or approved]
  E -.-> F[6 · Roadmap<br/>later, by the owner or the PO]
```

## Affected users and systems

- **The owner**: the project's settings to register, pause and edit routines, and an alert when one has not run for days; a morning with reports to read and issues to approve, instead of a release that stops on old failures.
- **The engine**: a scheduler next to the triggers watcher (`packages/engine/domains/triggers/triggers.js`) that starts runs through the same path as the roadmap (occupancy, budgets, the merge queue, the machine-wide `suite` slot of `packages/engine/engine/suite-slot.js`); the run's end, which writes the report and the suggested issues.
- **The workflows**: `workflows/release.yaml` (its suites, reused without Ship), `workflows/analyze-project.yaml` and `workflows/refactor.yaml`, `workflows/retrospective.yaml` (the one-run analysis the self-improvement routine generalises), `workflows/issue.yaml` (filing local or remote, `validated` or `auto`).
- **The backlog**: `packages/engine/domains/backlog/local-backlog.js` and `issues.js` for the two destinations; the triage labels.
- **The Night watch and the Oracle**: `packages/engine/domains/night/night-watch.js`, `night-limits.js`, `packages/engine/service/channels/nightwatch.js` and the screen `fronts/ai/views/nightwatch/`: a routine's run is a night run, with its limits and a line in the morning summary.
- **The nightly script**: `scripts/exploratory/night.js` retires once the pre-release check runs.
- **Not affected**: the release workflow's own gates (a routine never ships, tags or pushes); the platform triggers' rules; a user's project, unless the owner registers a routine on it.

## Constraints

- **A routine starts work, never ships it.** No Ship, no tag, no push, no merge to the remote, no gate answered for the owner: the triggers watcher's rule and the Night watch's `NEVER_ALLOWED` list apply.
- **A routine is a normal run.** The same run folder, events, budgets and cost accounting as a run started by hand, with the routine's own limits; the Night watch and Analytics see it with no special case.
- **Self-improvement issues never leave the machine.** Whatever the routine's settings, they go to the project's local backlog.
- **Approval is the default.** A routine registered without an explicit "create automatically" waits for the owner's approval.
- **No external scheduler.** No dependency on cron or Task Scheduler; the engine keeps the schedule and its state in the workspace, so a restart or a second app never starts the same slot twice (the triggers watcher's claim-file rule).
- **The repository is public.** Product issues may be filed remotely; reports and issues keep secrets, tokens and private paths out, as the run records already do.

## Open questions

**Q1. Concurrency with the roadmap.** A routine at 03:00 may meet a roadmap run still going (the Night watch keeps the roadmap moving at night). Does the routine wait for a free slot, run beside the roadmap (sharing the machine's `suite` slot), or pause the roadmap's dispatch while it runs?
**Decided (owner, 2026-12-03):** the routine pauses the roadmap's dispatch while it runs: it competes with the other workflows for the machine. That is why a schedule names the days as well as the time, so the owner places routines on days and hours that do not crowd the roadmap.

**Q2. The machine is off or asleep at the scheduled time.** Does a missed routine run as soon as the app is back, wait for its next slot, or ask the owner?
**Decided (owner, 2026-12-03):** a missed routine does not run. The app shows an alert that the routine has not run for N days, until it runs again.

**Q3. Cost limits per routine.** Does each routine have its own cost and duration ceiling, or does it take the workflow's limits and the Night watch's limits tonight (`packages/engine/domains/night/night-limits.js`)?
**Decided (owner, 2026-12-03):** each routine has its own limits, set when it is registered.

**Q4. Where the reports are kept and shown.** In the run's folder, in `<workspace>/reports/`, or both? How long are they kept?
**Decided (owner, 2026-12-03):** in the run's folder (`<workspace>/runs/<run id>/`), kept forever.

**Q5. What happens when a routine fails.** A red suite is the pre-release check's normal finding, not a failure. After how many failed runs of the routine itself (an environment error, a limit, a crash) in a row is a routine paused?
**Decided (owner, 2026-12-03):** a failed run is not retried, and there is no retry option: the routine waits for its next scheduled time. After 3 failed runs in a row the routine is paused, until the owner turns it on again.

**Q6. Where the self-improvement issues live.** The local backlog is per project today (`<workspace>/backlog/<project id>.local-issues.json`). Do self-improvement issues get a backlog of the workspace itself?
**Decided (owner, 2026-12-03):** no, they stay per project. The difference is their subject: the project's own workspace, the workflows and agents that project uses, not its product code. They go to that project's local backlog.

**Q7. A suggested issue that matches an open one.** Create nothing and comment on the open issue, or list it as a duplicate in the report only?
**Decided (owner, 2026-12-03):** comment on the open issue, as `scripts/exploratory/night.js` does with its one "Exploratory suite red at night" issue.

**Q8. Who plans the created issues.** Do they stay in the backlog, or go to the project's roadmap?
**Decided (owner, 2026-12-03):** they stay in the backlog with the owner by default. A routine may be registered with "prioritize as soon as found": its created issues then go straight to the project's roadmap.

**Q9. Where routines are registered.** In the workspace's settings or in the project's?
**Decided (owner, 2026-12-03):** in the project's settings, next to `triggers:` (`.craftorio/project.yaml`).

**Q10. Who may register a routine on a project with collaborators?**
**Decided (owner, 2026-12-03):** Craftorio has no permissions today, so anyone who can use the project may. This follows the permissions when they exist.
