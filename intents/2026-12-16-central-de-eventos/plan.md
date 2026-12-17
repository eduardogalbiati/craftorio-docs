---
item: 2026-12-16-central-de-eventos
stage: plan
status: accepted
date: 2026-12-17
translation: plan.pt-BR.md
approver: Eduardo Galbiati
---

# Plan: Central de eventos e supervisão do Oráculo em modo Shadow

## Scope addendum: R29–R33

The revised spec includes R29–R33. Confirm its signoff before filing A1–A7.

This addendum adds steps A1–A7. Steps 1–21 keep their numbers, and D1 through D4 are approved.

The scope is the event infrastructure and the existing Oracle Shadow scope. It includes no specific external client.

### Added requirements

- **R29, subscriptions:** a caller can subscribe, combine filters and cancel. Filters cover project, module, event, workflow, group and result. Delivery includes operational progress and outcomes.
- **R30, workflow groups:** events reuse the names and steps in `workflow.groups`, read from the snapshot of the workflow that ran. There is no second list of phases.
- **R31, order and resumption:** each event has a stable ID and an order within its run. Reading supports pages, a cursor, a snapshot with a watermark, and reconnection.
- **R32, independent consumers:** a slow or stopped consumer does not delay the engine or other consumers. Queues are bounded, and missed events can be replayed.
- **R33, authorization:** a caller receives no data, evidence, history, counts or live events from a project they cannot access. Global events stay separate, and Shadow stays sealed.

### Added steps

- **A1. Event identity and order (R31):** save the stable ID, the order within the run and the stream position before publishing. Recovery reuses the same ID.
- **A2. Group entry (R30):** record entry into a group as its own event, using the executed snapshot. Align equivalent group names across workflows.
- **A3. Caller authorization (R33):** define a neutral, authenticated caller context that does not depend on the login provider. Without a valid context, access is denied.
- **A4. History and snapshot (R29, R31, R33):** apply authorization before filters, pages and counts. Return the snapshot with its watermark and cursor.
- **A5. Live subscriptions (R29, R31, R33):** add subscribe, cancel and resume to the existing WebSocket. Send each event only to authorized, matching subscriptions.
- **A6. Consumer isolation (R32):** give each consumer a bounded queue outside the engine's write path. On overflow, stop live delivery and replay from the last confirmed cursor.
- **A7. Audit and load proof (R29–R33):** add the new events module to the audit and run the offline and load tests below.

### Group rules (R30)

The canonical names cover `feature`, `fix` (including `hotfix_review`), `chore`, `test`, `perf`, `refactor` and their applicable variants. Equivalent groups share a name; a workflow without an equivalent does not gain an artificial group.

- **Two distinct events:** `step.started` says a step began. Group entry says the run moved to another group or began a new round.
- **Event content:** group entry carries the group, previous group, round, run reference and issue reference, when there is an issue.
- **Return:** going back to a group the run had left starts a new round of that group.
- **No mapping:** a step outside `workflow.groups` has group `null`. The first group entry has previous group `null`.
- **Recovery:** resuming a run does not repeat a group entry already saved.
- **Compatibility:** existing events keep their names, fields and meaning. Past runs keep the group names in their snapshots.

Assumption: moving to an unmapped step records a transition to `null`, so a reader does not keep showing the old group.

### Delivery rules (R29, R31, R32)

- **Filters:** different filters combine with AND; values within one filter combine with OR. This is an assumption.
- **Cancellation:** cancelling a subscription ends its delivery and clears its queue. It does not cancel the run.
- **Snapshot to live:** live delivery starts right after the snapshot's watermark, leaving no gap.
- **Reconnection:** the caller resumes from the last cursor. Redelivery keeps the event ID, so the caller can discard repeats.
- **Expired cursor:** the server returns an explicit resync response. The caller requests a new snapshot; the server never skips the gap silently.
- **Repeated errors:** aggregation updates the error's count. It never merges or hides operational transitions, and R14 stays unchanged.

### Access rules (R33)

- **Same limit everywhere:** lists, details, evidence, history, counts, replay and live delivery use the same authorization rule.
- **No hints:** denied projects do not appear in totals, errors or cursor contents.
- **Reconnection:** access is checked again; a cursor grants no permission.
- **Revocation:** delivery stops, and queued events the caller can no longer read are discarded.
- **Global events:** they need their own permission and never enter a project subscription.
- **Oracle Shadow:** its sealed content and counts stay out of queries and delivery, under the existing Shadow rules.
- **WebSocket:** Event Center data never uses an unfiltered broadcast to all connections.

### Targeted files

The new paths are proposals. If the plan already names an events module, use it instead of creating another.

**New**

- `packages/engine/service/events/store.js`: identity, order, pages and snapshot.
- `packages/engine/service/events/groups.js`: group entry from the executed snapshot.
- `packages/engine/service/events/access.js`: caller context and authorization.
- `packages/engine/service/events/subscriptions.js`: filters, cancellation, queues and replay.
- Tests for each module, plus one load test.

**Changed**

- `packages/engine/service/index.js`: connects history, subscriptions and the existing WebSocket.
- `packages/engine/bin/engine-server.js`: starts and stops delivery with the server.
- Workflow definitions with `workflow.groups`: canonical names where groups are equivalent.
- `scripts/check.js` and `.github/workflows/ci.yml`: include the events module and the offline tests.

Not verified in this addendum: the current WebSocket broadcast, where `workflow.groups` is defined, and the new paths. A1, A2 and A5 start by checking them.

### Adjustments to existing steps

- **Event records:** the step that builds them also receives the A1 fields. Under D1, step 8 builds the records for #951.
- **History and filters:** the steps that read events use A4, so the screen and the subscriptions apply the same filters and access rule.
- **Retention:** the step that removes old events also marks the oldest valid cursor, which A5 needs for resync.
- **Step 7:** the audit report covers the 43 current modules plus the new events module, 44 in total.
- **Module audit issues:** the events module joins the matching group. The split follows decision D3.
- **Step 21:** it also depends on A7. Audited modules already block regressions.
- **Instance identity:** A1 treats the instance identifier as an opaque value. Step 3 implements identity as specified in D4.

### Dependencies

1. The existing event records step comes before A1.
2. A1 comes before A2 and A4.
3. A3 comes before A4 and A5. No new reading route or subscription ships without it.
4. A4 comes before A5, and A5 before A6.
5. A2 and A6 come before A7. The module enters the step 7 report as soon as it exists, and A7 updates its result.
6. A7 comes before step 21.

### Added risks

- **Data leak through the shared WebSocket:** authorize each delivery and test two callers on different projects at the same time.
- **Gap between snapshot and live delivery:** use one watermark for both and write events during the test.
- **Duplicate after a crash:** save the event before publishing and reuse its ID on recovery.
- **Unbounded memory:** cap each queue and replay from saved history.
- **Renamed group breaks a reader:** check who reads `workflow.groups` before aligning names; never rewrite past snapshots.
- **Signoff required:** verify that the signed spec includes R29–R33 before filing issues A1–A7.

### Test evidence

No test has been run yet. All tests below run offline, with a temporary store, simulated callers and a local WebSocket.

- **R29:** test each filter alone and in combination. Receive progress, success, failure and cancellation of a run; after unsubscribing, receive nothing more.
- **R30:** run a snapshot of every listed workflow, including `hotfix_review`. Check names, previous group, return, `null`, references and recovery without duplicates.
- **R30, compatibility:** compare existing events before and after the change; names, fields and meaning stay the same.
- **R31:** write events while paging, taking a snapshot and reconnecting. The final set has no gaps, and order holds within each run.
- **R31, limits:** an expired cursor requests resync. One hundred repeated errors are aggregated without removing any transition between them.
- **R32:** keep one consumer fast, one slow and one stopped. The engine and the fast consumer continue, queues respect their cap, and the others recover by replay.
- **R32, load:** use 100,000 saved events and 50 consumers as the initial target. Record memory, delivery delay and engine write time with and without consumers.
- **R33:** try denied access through lists, details, evidence, history, counts, replay and live delivery. Repeat after reconnection and revocation.
- **R33, separation:** check that global events require their own permission and that no Shadow content or count leaks.
- **Audit:** the report lists 44 modules, including the events module, with evidence for each.

The load numbers are an assumption, not a measured limit. A7 records the results and the queue cap used.

## Files that change

The hub is new code in its own module. Existing files change only where a failure enters or leaves.

**New: the hub**

- `packages/shared/event-record.js`: `recordEvent`, `recordFailure` and `expectedFailure`, with the queue that waits for the hub.
- `packages/engine/domains/events/event-hub.js`: identity, cleaning, repeats, resolution, files and retention.
- `packages/engine/domains/events/event-catalog.js`: event names, their module and the facts they may carry.
- `packages/engine/domains/events/event-router.js`: delivery to the consumers registered by name.
- `packages/engine/domains/events/index.js`: the entry of the new `events` module.
- `packages/engine/service/event-policies.js`: which consumers receive each event.
- `packages/engine/service/areas/events.js`: connects the hub to the workspace and to `run:event`.
- `packages/engine/service/channels/events.js`: the `events:list` channel.

**New: the Oracle, the check and the tests**

- `packages/engine/domains/oracle/oracle-shadow.js`: the opinion, the outcome and the comparison.
- `packages/engine/event-contracts/<module>.json`: one contract per module, 43 today plus `events`.
- `scripts/event-coverage.js`: the syntax check and the coverage report.
- `packages/engine/test/helpers/failure-injection.js`: the seven cases of R28.
- `packages/engine/test/events/`: the hub's tests, with its `contract.test.js`.

**Changed: capture points**

- `packages/engine/service/index.js`: `guarded()` and the `notifications` map.
- `packages/engine/server/index.js` and `packages/engine/control/index.js`: HTTP and the control channel.
- `packages/engine/bin/craftorio-engine.js`, `packages/engine/bin/engine-server.js` and `apps/desktop/host/main.js`: the hub starts first.
- `packages/engine/domains/supervisor/supervisor-bridge.js` and `supervisor-mcp.js`: MCP calls and the outbox.
- `packages/engine/domains/machine/worker-client.js`: events from worker threads.
- `packages/engine/domains/workspace/notifications.js` and `packages/engine/service/areas/notifications.js`: failed notices.
- `packages/engine/engine/providers.js`: the end of each turn and sign-in.
- `packages/engine/engine/redact-baseline.js`: passwords in a URL or written as `password: value`.

**Changed: flows**

- `packages/engine/service/issue-refresh.js` and `packages/engine/service/areas/roadmap.js`: refinement, refused starts and waits.
- `packages/engine/domains/project/projects.js` and `packages/engine/service/areas/project-onboarding.js`: clone and dependency install.
- `packages/engine/engine/pr-watcher.js`: the CI failure and its class.
- `packages/engine/service/areas/oracle.js` and `packages/engine/fronts/ai/channels/oracle.js`: the consumer and its two channels.
- `fronts/ai/views/oracle/oracle.js`: the three filters of the Updates tab.
- `fronts/build/views/backlog/backlog-roadmap-base-files.js`: cause, next step and advice on the item.
- `packages/shared/i18n/`: the texts in both languages.

**Changed: rules and records**

- `scripts/check.js` and `.github/workflows/ci.yml`: the blocking rule and the report attached to each CI run.
- `packages/engine/modules.json`: generated again with the `events` module.
- `packages/engine/test/service/contract/fixtures.js`: fixtures for the three new channels.
- `packages/engine/service/groups.js`: registers the events channel file.
- `packages/engine/test/service/one-front-composition-590.test.js`: only `MAIN_CONTRACT`, regenerated via `npm run contract` in the steps that add `events:list` (kernel) or `oracle:events` and `oracle:correctComparison` (ai).
- `packages/engine/test/service/composition-179.json`: only the corresponding API lists, updated separately in those same steps, just for the channels added in each one.
- `packages/contract/contract.json`: regenerated via `npm run contract` in those same steps, with a changeset for `@craftorio/contract`.
- `docs/agents/storage/files.md`: the new folders.
- **Every module of `modules.json`**: the gaps its audit step finds. The report of step 7 gives the exact files.

## Order of work

Steps 1 to 6 build the hub and its boundaries. Steps 8 to 13 can then run in parallel with the audit, which starts after step 7.

**The hub**

1. **Recorder and catalog.** The three calls, the event shape and the stable names. The recorder requires no Node module and writes nothing to disk. Serves R17, R19, R25.
2. **Hub and files.** Cleaning, repeats, resolution, waits and retention, in separate project and global files. Serves R3, R4, R13, R17, R20, R21.
3. **Start with the engine.** Both hosts load the hub before the service. Covers events before the workspace, the instance id, fatal errors and the interrupted process. Serves R16, R17, R21, R22.
4. **Router, policies and `events:list`.** An event with no policy stays visible as `unmapped`. Serves R20, R21, R25.

**The boundaries**

5. **Channels, HTTP and notices.** Adds the correlation id and the shared failure-injection helper. Serves R15, R17, R18, R28.
6. **Processes and background work.** Subprocesses, workers, MCP outbox, timers, providers and runs by reference. Serves R15, R18, R28.
7. **Report and progressive enforcement.** The syntax check, the module contracts and the report. `--module <name>` fails on that module's gaps. Serves R19, R24, R26, R27.

**The flows**

8. **Roadmap failures and waits.** The records #951 defines, with every path for #904 and both base commits for #905. Serves R1, R3, R4.
9. **Project imports.** A failed clone and a failed install leave one record each, with the retry the app has. Serves R14.
10. **Oracle advice.** One analysis per Roadmap or import error, with no tools, or the reason there is none. Serves R7, R8, R9.
11. **Hidden opinion.** The first review return and the first CI failure of each run, saved as a sealed note. Serves R2, R5, R6, R7, R8, R23.
12. **Comparison.** The outcome, the fixed tables, the owner's correction and the count to 20. Serves R5, R10, R11, R12, R23.
13. **Screen.** The filters Stops, Waits and Comparisons, and the item on the Roadmap. Serves R6, R9, R10, R11, R12.

**The audit of all 43 modules**

Each step closes every gap of its modules, writes their contracts and passes the seven injected cases. All serve R15, R26 and R28.

14. **Base and checks**: `shared`, `platform`, `checks`, `test-output`, `run-git`, `worktree`.
15. **Runs**: `run-kernel`, `run-steps`, `run-base`, `run`, `workflow`.
16. **Agents and workspace**: `accounts`, `agents`, `chat`, `providers`, `supervisor`, `workspace`, `workspace-files`.
17. **Planning and delivery**: `backlog`, `po`, `project`, `releases`, `roadmap`, `triggers`.
18. **Analysis and security**: `evidence`, `insights`, `monitor`, `night`, `oracle`, `probe`, `refactor`, `security`, `security-store`.
19. **Service and transport**: `service`, `service-backlog`, `service-projects`, `service-runs`, `service-workspace`, `transport`.
20. **Fronts**: `front-ai`, `front-analyser`, `front-build`, `front-plan`.

**The lock**

21. **Require full coverage.** The rule now covers all modules in `scripts/check.js` and the `audit` job of `ci.yml`, with zero gaps and zero undecided cases. Serves R24, R26, R27, R28.

## Risks

**The audit could change behaviour.** It touches every module, and a wrong edit may swallow or alter an error. Mitigation: each audit step runs the injected cases, which compare the value, the error object and the exit code. Audit steps 14 through 20 edit no existing tests, and existing tests pass without edits. The only exception in the plan is outside the audit: the steps that deliberately add `events:list` (kernel) or `oracle:events` and `oracle:correctComparison` (ai) update only `MAIN_CONTRACT` and the corresponding API lists, just for the channels added in that step. In those steps, run `npm run contract`, update the lists separately, and review the diff for only the intended changes. Never write the hash by hand or weaken an assertion.

**The audit is the largest part and its size is not measured.** A text search finds the word `catch` 689 times in `domains/` and 486 times in `engine/`. Mitigation: step 7 gives real counts before step 14 starts (D3).

**New gaps can appear before the lock.** Other work keeps merging in modules still in report mode. Mitigation: step 21 runs the check on the whole repository again and closes what is left.

**The recorder is in a folder the browser also loads.** Files in `packages/shared/` must work without Node. Mitigation: the recorder stays pure, and the hub gives it the function that carries the correlation id.

**The server runs as two processes.** `craftorio-engine.js` is only a guard, and the engine itself is `engine-server.js`. The spec names only the first. Mitigation: both load the recorder, and a test ends each one.

**A stalled engine is already reported.** `engine-watchdog.js` and `engine-stalls.js` send a notice when the engine stops answering for 30 s. Mitigation: `engine.process.interrupted` links that stall and adds no second notice.

**Large files have a size limit.** `npm run check` blocks growth in files such as `service/areas/roadmap.js`. Mitigation: new logic goes into the new files, and the old ones only call it.

**Secrets could reach the disk.** Mitigation: cleaning comes before every write, including the folder in `~/.craftorio/`, the outbox and the error output. If cleaning fails, the event is saved without evidence.

**The file format is hard to change later.** Opinions and comparisons are never deleted. Mitigation: every line has `schema`, and the step 2 tests read a saved sample of version 1.

**The opinion could leak before the result.** Mitigation: only the hub's file holds it. A test reads both channels, the chat and the run's events before the outcome.

**Factory merges skip CI.** They push to `main` directly. Mitigation: all five code workflows already name a `rule_check` step. Step 21 tests that each one runs `npm run check`.

**Merged is not ready.** Steps 1 to 13 can reach `main` before the audit ends. Under R26, the first version is ready only after step 21.

**D1. Records and completion of #951**

**Chosen:** Approved by Eduardo. Step 8 implements the records. Keep #951 open until all acceptance criteria pass end to end, including steps 10 and 13. Verify the cause and next action on the item and panel, Oracle advice when available, deterministic guidance when unavailable, retry and resolution without duplicate notifications.

**D2. When does the coverage check start to block changes?**

**Chosen:** Approved by Eduardo (option 2). Step 7 produces the full report and installs the check in scripts/check.js and CI. Each module blocks regressions as soon as its audit passes. Other modules stay in report mode. Inject the same failure before and after the audit to prove it is reported first and then blocked. Step 21 requires complete coverage without exceptions.

**D3. How is the audit split into issues?**

**Chosen:** Approved by Eduardo (option 1). Start with seven audit groups, one per step from 14 through 20, including the new events module in the relevant group. Use the step 7 report before filing audit issues. File one issue per group that fits a single review and split larger groups by module. Each audited module blocks regressions as agreed in D2.

**D4. How does a server receive its instance id?**

**Chosen:** Approved by Eduardo (option 3). Generate a stable identifier on first start and persist it in the instance-specific data directory. On the server, allow an explicit `CRAFTORIO_INSTANCE_ID` override. The supervisor and its child share one identity. Separate instances on the same host must have different identities. Test restart, concurrent startup, manual override and collision. If a safe and unique identity cannot be established, use only sanitized error output before the workspace opens as agreed in D6, without mixing records.

## Proof

Every requirement has a test that runs with no network and no model. The commands are `npm test` and `npm run check`.

**Records**

| Requirement | What shows it done |
| --- | --- |
| R1 | The #904 and #905 cases leave one record each, with no run, all paths and both commits |
| R2 | Three returns in one run leave one record, also after a resume |
| R3 | Repeats raise the count; changed facts or a retry open a new occurrence |
| R4 | Each kind of wait leaves one entry with start and end, and no call or new notice |
| R13 | A sample of each known secret is not found in any saved text; only waits expire |
| R14 | A real `git clone` of a missing folder and a real `npm install` on a closed local port fail, and each leaves one record with no run and the retry the app already offers |
| R20 | An unknown event survives a restart as `unmapped`, then gets a consumer with no change in its emitter |
| R21 | A project query never returns a global event, and the global file has no project data |

**Opinion and comparison**

| Requirement | What shows it done |
| --- | --- |
| R5 | The opinion's line comes before the outcome's; a late one is marked and not counted |
| R6 | Both channels, the chat and the run's events hide the text until the outcome |
| R7 | With the answer held back, the run and the Roadmap reach their next step; the turn has no tools |
| R8 | A restart in the middle of an analysis and a #956 correction make no second call |
| R9 | The item and the panel show the cause, the next step and each reason for no analysis |
| R10 | One test per row of the spec's comparison tables |
| R11 | A correction changes the result shown and keeps the original line |
| R12 | Only valid review returns reach 20, and no setting changes |
| R23 | The first CI failure gets a hidden opinion and leaves the count as it was |

**Coverage and start**

| Requirement | What shows it done |
| --- | --- |
| R15, R28 | The seven injected cases pass at every boundary of every module |
| R16 | A failure before the workspace opens has a record on both hosts |
| R17 | Value, error object and exit code are the same with the hub working, slow and broken |
| R18 | One error through a subprocess, a domain and a channel leaves one record |
| R19 | A name with no valid module fails the check |
| R22 | A child engine is killed, and the next start records one interruption with unknown cause |
| R24 | Each row of the spec's code table has an example that passes or fails as stated |
| R25 | With the Oracle's files removed, the hub starts, records and answers |
| R26, R27 | The report shows zero gaps, zero undecided cases, and files listed equal to files read |

**Other checks**

- **Speed**: `recordEvent()` under 1 ms for 95% of 10,000 calls, the target the spec proposes.
- **Simulated run**: `npm run test:engine` ends as it does today and calls no model.
- **#951 from end to end**: failure, item, panel, retry and resolution, with the Oracle off.
- **Scenarios**: `oracle.feature` covers the filters, and the Roadmap scenarios cover the failed item.

**Screenshots.** This draft has none, so they are attached by hand. The spec says the project has no screenshot command, but the code repository has `npm run screenshot`. Step 13 can use it for the Updates tab and the Roadmap item.

## Progress

| Step | Status | Run | Commit / PR | Issue |
|---|---|---|---|---|
| 1. Recorder and catalog | not started |  |  |  |
| 2. Hub and files | not started |  |  |  |
| 3. Start with the engine | not started |  |  |  |
| 4. Router, policies and `events:list` | not started |  |  |  |
| 5. Channels, HTTP and notices | not started |  |  |  |
| 6. Processes and background work | not started |  |  |  |
| 7. Report and progressive enforcement | not started |  |  |  |
| 8. Roadmap failures and waits | not started |  |  |  |
| 9. Project imports | not started |  |  |  |
| 10. Oracle advice | not started |  |  |  |
| 11. Hidden opinion | not started |  |  |  |
| 12. Comparison | not started |  |  |  |
| 13. Screen | not started |  |  |  |
| 14. Audit: base and checks | not started |  |  |  |
| 15. Audit: runs | not started |  |  |  |
| 16. Audit: agents and workspace | not started |  |  |  |
| 17. Audit: planning and delivery | not started |  |  |  |
| 18. Audit: analysis and security | not started |  |  |  |
| 19. Audit: service and transport | not started |  |  |  |
| 20. Audit: fronts | not started |  |  |  |
| 21. Require full coverage | not started |  |  |  |
