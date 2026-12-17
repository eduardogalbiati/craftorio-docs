---
item: 2026-12-16-central-de-eventos
stage: spec
status: signed off
date: 2026-12-17
translation: spec.pt-BR.md
approver: Eduardo Galbiati
---

# Spec: Central de eventos e supervisão do Oráculo em modo Shadow

## Scope addendum: R29–R33

The scope is the event infrastructure and the existing Oracle Shadow scope. It includes no specific external client.

### Added requirements

- **R29, subscriptions:** a caller can subscribe, combine filters and cancel. Filters cover project, module, event, workflow, group and result. Delivery includes operational progress and outcomes.
- **R30, workflow groups:** events reuse the names and steps in `workflow.groups`, read from the snapshot of the workflow that ran. There is no second list of phases.
- **R31, order and resumption:** each event has a stable ID and an order within its run. Reading supports pages, a cursor, a snapshot with a watermark, and reconnection.
- **R32, independent consumers:** a slow or stopped consumer does not delay the engine or other consumers. Queues are bounded, and missed events can be replayed.
- **R33, authorization:** a caller receives no data, evidence, history, counts or live events from a project they cannot access. Global events stay separate, and Shadow stays sealed.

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

**Scope addendum, 2026-12-16**

The owner widened the scope after accepting the intent. The signed intent stays unedited as the historical baseline, and it was not signed again. Where the two differ, this addendum applies.

| Topic | Signed intent | Owner's later decision |
| --- | --- | --- |
| Sources | Roadmap errors, then the first review return | Every error of every engine module, from the first version |
| Project imports | A later stage | First version, with real clone and dependency install |
| Start | Not stated | The hub starts with the engine |
| Shadow | First review return | First review return and CI failures |
| Alerts | No additional bell entries | All events reach the hub. Routing is decided after capture (D7). |

The rest of the intent stays: the Shadow opinion only observes, there is no new screen, and only review returns count towards the 20 comparisons.

The owner also approved these adjustments to this spec:

- **Generic hub**: any module in any layer can use it, and it does not depend on the Oracle.
- **Failure contract**: no failure path is dropped in silence.
- **Audit**: all existing code is checked, module by module, and the check stays in `npm run check` and CI.
- **Proof**: injected failures show the coverage, with no network and no model.

## Requirements

One hub receives every engine error from the first version. #951 is the first case proven end to end, not the limit of what is captured.

**Every stop has a record**

**R1. Record Roadmap failures before a run exists.** Reuse #951 for failed refinement and dispatch. Keep a stable dotted code, source, time, state, project, item, issue when known, plain cause, safe facts and available actions. Leave the run ID empty. Show every missing or existing path for #904 and both base commits for #905. A question for the owner is a separate stop with the existing recommendation and no paid call.

**R2. The first review return of each run is recorded once.** A run whose review returns three times, like #967, has one record, for the first return. A resumed run continues the record of the run it came from.

**R3. Group repeats within one attempt.** The same project, item, code and facts share one open error, a count and one analysis. Changed facts or a fresh owner retry start a new occurrence. Successful refinement, start, skip or removal closes the error. Never display late advice on a closed item.

**R4. Normal waits are quiet.** A wait for a slot, memory, shared files or budget is one history entry with its start and end. It makes no model call and adds no notification.

**The opinion comes first**

**R5. The opinion is saved before the outcome.** The comparison is valid only if the opinion's line comes before the outcome's line in the project's file. A later opinion is marked late and does not count.

**R6. A review opinion stays hidden until the result.** Before the outcome, the screen and the `oracle:events` channel say only that an opinion exists. Its text is in neither the chat nor the run's events. Roadmap advice shows at once, as #951 defines.

**R7. The opinion only observes.** Its turn has no tools. With the Oracle's answer held back in a test, the run and the Roadmap reach their next step as they do today.

**R8. Each event pays for one analysis at most.** A restart in the middle of an analysis does not ask again. While the #956 correction runs, no call is made.

**R9. Always show a next step.** Preserve the Roadmap pause and existing notice. Both item and Oracle panel show cause, next available step supplied by code and reason for no analysis if disabled, over budget, unavailable, owned elsewhere, muted, interrupted or simulated. A busy Oracle preserves pending errors across restarts. Hub and Oracle failures never trigger themselves.

**The comparison comes after**

**R10. The app compares by fixed rules.** Each comparison shows "agreed" and "was right" as two separate fields, filled from the tables in Design with no model call.

**R11. The owner can correct a comparison.** They can change "was right" or mark the case inconclusive. The app's original result stays in the record.

**R12. The count reaches 20 with review returns only.** Roadmap errors, late opinions, inconclusive cases and simulated runs do not count. At 20 the panel says the evaluation is ready, and no setting or permission changes.

**Records are safe**

**R13. Records are separate, clean and kept.** Each project has its own files. A test with a sample of each known secret finds none in the saved text. Only waits expire, after `notificationRetentionDays` (30 by default, 0 keeps all).

**Every module reports**

**R14. Project imports report real failures.** In tests with no network, a real `git clone` and a real `npm install` fail. Each leaves one record with no run and the retry the app already offers.

**R15. Every engine module is covered from the first version.** Each module of `packages/engine/modules.json` has a test that forces a failure and finds its record. The tests cover synchronous and asynchronous channels, handled failure results, internal tasks, workflows, subprocesses and startup.

Every failure path in a module does one of three things, and nothing is dropped in silence:

- **Records**: it saves the failure in the hub.
- **Passes on**: the failure reaches a boundary that a test proves is instrumented.
- **Is expected**: the code names the exact condition and a reason that can be checked.

This also holds for MCP calls, notifications, providers, late asynchronous errors and failures returned as a value.

**R16. The hub starts first.** Each host starts it before loading the service. A failure before the workspace opens has a record with no project and no run.

**R17. Capture never changes the result.** With the hub working, slow or broken, a channel returns the same value or the same error object, and a process exits with the same code. Outside a fatal exit, reporting does no disk work in the caller.

**R18. One failure is one occurrence across layers.** An error that crosses a subprocess, a domain and a channel leaves one record. A failed run is linked to its own files, without a second diagnosis.

**R19. Event names are stable and belong to a module.** Names follow `module.action.result`. Each catalog entry names its engine module, and `release.deploy.failed` names `releases`. A name with no valid module fails the check.

**R20. Capture precedes routing.** Every event emitted by any engine module produces a record in the hub, even without a policy or subscriber. Each repeat updates the occurrence count. Unmapped events are visible as `unmapped` with their safe evidence. No default discard, external notification or paid turn. An explicit policy can later discard future routing or connect one or more consumers. Preserve history under the retention rules. Existing policies remain in force.

**R21. Global events stay apart.** An event with no project goes to a global file. It carries no project name, path or content, and it never appears in a project's query.

**R22. A process that died is noticed later.** If the engine ends without an orderly stop, the next start records one `engine.process.interrupted`, with the last heartbeat and the cause as unknown.

**R23. A CI failure gets a hidden opinion.** The first CI failure of a run follows R5 to R8 and R10. It changes nothing in the run and does not count towards the 20.

**R24. New code cannot skip the hub.** `npm run check` fails for a module with no catalog entry, or for a failure path that neither reports, passes the error on nor states why it is expected. The hub's whole test suite runs with zero model calls.

The check reads the code's syntax tree and follows the contract of R15:

- **Not enough to pass**: an empty `catch`, a swallowed promise, a log line alone, or a `false` returned in silence.
- **Passing the error on**: counts only when it reaches a proven boundary.
- **A case it cannot decide**: fails, the same as a gap.
- **No general exceptions**: no list, folder or module can be excused.
- **Where it runs**: in `npm run check` and in CI.

**One generic hub, proven**

**R25. Any module in any layer can record an event.** The same call takes a success, progress, decision, wait or failure. With the Oracle's files removed in a test, the hub still starts, records and answers. No module has to register its successes in this delivery.

**R26. All existing code is audited.** The audit covers every file of every module in `modules.json` and every boundary. The first version is ready only with zero gaps and zero undecided cases. A file the check cannot read fails.

**R27. Coverage is a report with real counts.** For each module and boundary it counts the paths recorded, passed on, expected with a reason, undecided and missing. Each path has its file and line, and the parts add up to the total. There is no new screen.

**R28. Injected failures prove every boundary.** Each boundary of each module passes the cases listed in Design, with no network and no model. A boundary without its test fails the check.

## Design

Extend the single hub defined by #951 into a generic one. Reuse its Roadmap records and advice, without a second store or paid turn for the same error. `createWake` and its `WAKE_KINDS` do not change. File names marked *new* are proposals.

**Three separate parts**

1. **Capture and storage** know modules, events and files. They know nothing of notices or the Oracle.
2. **Policies** say which consumers receive each event.
3. **Consumers** act on it: today the notifications and the Oracle.

Each part depends only on the one above it in this list. The Oracle depends on the hub, never the opposite.

**Modules**

- **Recorder** (*new* `packages/shared/event-record.js`): the small functions every module calls. It writes nothing to disk and holds events until the hub is ready.
- **Hub** (*new* `packages/engine/domains/events/event-hub.js`): owns identity, records, deduplication and resolution. It takes the place of the `error-hub.js` #951 proposed.
- **Catalog** (*new* `packages/engine/domains/events/event-catalog.js`): names, modules and allowed facts.
- **Router** (*new* `packages/engine/domains/events/event-router.js`): delivers an event to consumers registered by name.
- **Policies** (*new* `packages/engine/service/event-policies.js`): the table of consumers per event.
- **Hub wiring** (*new* `packages/engine/service/areas/events.js`): connects the hub to the workspace and to `run:event`.
- **Oracle consumer** (*new* `packages/engine/domains/oracle/oracle-shadow.js`): asks for the opinion, reads it with `parseAdvice` and `normalizeAdvice`, and compares.

The recorder is in `packages/shared/` because of the layer rule. That is the only place every module may require, including `shared` itself.

**The calls a module uses**

- **`recordEvent(event)`**: any kind of event.
- **`recordFailure(error, event)`**: a failure. It returns the same error object, so the code can throw it again.
- **`expectedFailure(error, { code, reason })`**: an expected condition. It accepts only the code it names, and records any other error as a failure.

**Kinds of event**

| Kind | Example | In this delivery |
| --- | --- | --- |
| `failure` | `release.deploy.failed` | Every failure path, mandatory |
| `success` | `release.deploy.completed` | Optional; useful when it closes a failure |
| `progress` | `project.clone.progressed` | Optional; only the latest state is kept |
| `decision` | `run.review.returned` | The cases this spec names |
| `wait` | `roadmap.memory.waiting` | The waits of R4 |

The check demands only failures. A missing success never fails it.

**How the hub starts**

1. `packages/engine/bin/craftorio-engine.js` and `apps/desktop/host/main.js` load the recorder before the service.
2. Events wait in memory, with no project assumed.
3. When the workspace opens, the hub cleans the waiting events and writes them.
4. If the process must exit first, it writes the cleaned events to `~/.craftorio/events/<instanceId>/`, as D6 chose.

**Assumption:** the engine has no instance id today. The desktop app creates one in its own data folder, and a server receives it in its configuration. Without one, only the cleaned error output is used.

**Boundaries where errors are captured**

| Boundary | Capture point |
| --- | --- |
| API channels, synchronous or not | `guarded()` in `service/index.js`, which every `api` channel crosses |
| Channels with no reply | The `notifications` map in the same file, which has no guard today |
| HTTP server and control channel | `server/index.js` and `control/index.js` |
| MCP | `callTool` and the bridge in `supervisor-bridge.js`; the separate process uses the outbox below |
| Desktop notifications | The code that sends them |
| Failures returned as a value, such as `{ ok: false }` | The code that builds the result |
| Workflows | The run's events, by reference |
| Providers | The end of each turn, sign-in included |
| Subprocesses | Each place that starts one; 36 engine files load `child_process` today |
| Worker threads | `worker-client.js`, which passes the worker's events to the engine |
| Internal tasks | Each timer and each background promise |
| Startup | The two hosts above |
| Fatal errors | Node's `uncaughtExceptionMonitor`, which observes without stopping the exit |

A module may know more than the channel above it. The deepest record wins, and outer layers only add context.

**Separate processes**

A separate process cannot use the engine's memory. `supervisor-mcp.js` also loads only Node's own modules. When it cannot reach the engine, it writes a line with a fixed code to an outbox file of that instance, with no free text. The hub reads it and removes nothing until the record is saved.

The programs in `native/`, written in Rust, follow the same rule. They are not in `modules.json`, so they are covered at their boundary and not by the syntax check.

**Assumption:** "every module" means the engine modules of `modules.json`, plus the startup of the two hosts. An error that stays inside a screen and never reaches the engine is out of scope.

**What cannot be captured**

No code inside a process can report when that process cannot run. These cases are found only at the next start, or not at all:

- **Sudden end**: a forced kill, a power cut, or the system killing the process for lack of memory.
- **Native crash**: a failure inside Node, Electron or a native library.
- **Before the first line**: Node is missing, or the recorder's own file cannot load.
- **Blocked engine**: code that never gives control back. The record is written only if it returns.
- **No place to write**: a full or read-only disk. The hub uses the error output and memory.

The next start compares the `.lock` heartbeat of `run-owner.js`, refreshed every 5 seconds. That gives an approximate time, never a cause.

**Catalog**

The module comes from `packages/engine/modules.json`, where the longest path wins. It does not come from the folder name: `releases`, for example, also holds `domains/local/local-push.js`.

- **Name**: `module.action.result`, in lower case. The first part may be a short alias, as `release` is for `releases`.
- **Link**: the entry always states the module. Nothing guesses it from the name.
- **Stability**: a published name is never reused with another meaning.
- **Screen**: optional context, never part of the name.
- **Unknown** — retain the original safe name, module, action and outcome. Use `<module>.unclassified.failed` only for an error without a code. A new event is not necessarily an error.

**An event as it is read**

The values are illustrative. `ciRunOf` in `release-production.js` already reads the result of the CI run a tag started.

```json
{
  "schema": 1,
  "id": "evt_01",
  "kind": "failure",
  "name": "release.deploy.failed",
  "module": "releases",
  "scope": { "kind": "project", "projectId": "shop", "itemId": null, "runId": null },
  "correlation": { "id": "cor_01", "subject": "release:v1.4.0", "parentEventId": null, "channel": null },
  "time": {
    "occurredAt": "2026-12-16T15:04:05.120Z",
    "recordedAt": "2026-12-16T15:04:05.310Z",
    "lastSeenAt": "2026-12-16T15:04:05.120Z"
  },
  "count": 1,
  "cause": "The CI run of tag v1.4.0 failed.",
  "evidence": {
    "facts": { "tag": "v1.4.0", "status": "completed", "conclusion": "failure" },
    "refs": [{ "kind": "ci_run", "url": "https://example.com/ci/42" }],
    "truncated": false,
    "redacted": false
  },
  "actions": [],
  "context": { "screen": null },
  "routing": { "state": "unmapped", "consumers": [] },
  "resolution": { "state": "open", "by": null, "at": null, "previousId": null }
}
```

If a later CI run of the same tag passes, the success closes that failure. These are the fields that differ:

```json
{
  "id": "evt_02",
  "kind": "success",
  "name": "release.deploy.completed",
  "module": "releases",
  "correlation": { "id": "cor_02", "subject": "release:v1.4.0", "parentEventId": "evt_01", "channel": null },
  "cause": null,
  "evidence": { "facts": { "tag": "v1.4.0", "status": "completed", "conclusion": "success" } },
  "resolution": { "state": "noted" }
}
```

A global event has `"kind": "global"` in `scope` and a null `projectId`.

**Life of an event**

- **`open`**: the problem or the wait still stands, and repeats raise `count`.
- **`resolved`**: the same action succeeded, or the owner started, skipped or removed the item.
- **`superseded`**: the facts changed or the owner tried again. The new event points back through `previousId`.
- **`ended`**: a wait that finished.
- **`noted`**: nothing to follow later, such as a success, a decision or a refused argument.

**Policies by event**

Emitters do not select policy. Record every event. Group unmapped types by module, action and outcome with occurrence count, last seen time and sanitized example. Verify that an unknown event survives restart, then connect a consumer without modifying the emitter. A discard policy suppresses forwarding while preserving the audit trail. The existing column refers to behavior already in place.

| Event | Module | Notice | Oracle |
| --- | --- | --- | --- |
| `roadmap.refine.failed` | `service` | Existing | Recommends |
| `roadmap.start.failed` | `service-backlog` | Existing | Recommends |
| `roadmap.refine.question` | `service` | Existing | None (D2) |
| `roadmap.memory.waiting` | `service-backlog` | Existing (D4) | None |
| `project.clone.failed` | `project` | Unmapped | Recommends |
| `project.install.failed` | `service-projects` | Unmapped | Recommends |
| `run.review.returned` | `run-kernel` | None | Shadow |
| `ci.check.failed` | `run-git` | Existing | Shadow |
| `run.workflow.failed` | `run-kernel` | Existing | Existing |
| `provider.auth.failed` | `providers` | Existing | None |
| `release.deploy.failed` | `releases` | Unmapped | None |
| `release.deploy.completed` | `releases` | Unmapped | None |
| `engine.process.interrupted` | `transport` | Unmapped | None |
| Any unmapped event | Originating module | Unmapped | None |

If #951 already fixed a code for a Roadmap failure, that code is the one used.

**How an event flows**

1. `recordEvent()` copies the allowed facts and returns at once. An event outside the catalog keeps only its name, module, kind, error code and a cleaned example.
2. The hub removes secrets, joins repeats and writes the event in the background.
3. The router applies the policy and hands the saved event to each consumer. With none, it stays `unmapped`.

The Oracle consumer then does its own part:

1. It starts a turn only for eligible events. It reuses #951 advice regardless of selected wake categories, and respects the global off switch, budget and #956.
2. For an eligible Shadow event, it saves the unique claim before the tool-free turn, limited to 3 minutes.
3. It saves the opinion, or the reason there is none, as a note on the event.
4. When the outcome arrives, it saves the outcome and the comparison.

Nothing waits for the hub or for a consumer. A failure to write goes to the cleaned error output and never reaches the caller. The event stays in memory, and the hub tries again.

**One failure, one record**

- **Same error object**: the hub remembers what was recorded, without changing the object.
- **New error for the same failure**: a correlation id follows the call through its asynchronous work.
- **Runs**: the record keeps the run id and a reference. The run's files keep the detail.
- **Analysis**: if a gate or a failed run's banner already has the Oracle's advice for that failure, the Oracle consumer links it and asks nothing.

**No loops**

- **The hub's own failure**: goes to the error output and to a counter, never back to the recorder.
- **The Oracle's failure**: has a record, and its policy never calls the Oracle.
- **Work started by the hub or a consumer**: carries a mark, and an error under that mark starts no notice and no turn.

**What counts as a review return**

The hub wiring reads `step.transition` events and records a neutral decision. A return goes from the review step back to the step that writes the code:

| Workflow | From | To |
| --- | --- | --- |
| `feature`, `fix`, `chore` | `code_review` | `develop` |
| `perf` | `review` | `optimize` |
| `refactor` | `review` | `refactor` |

Transitions caused by an error, a skip or the supervisor do not count. In `feature`, any of the three transitions from `code_review` to `develop` is a review return, including the one for UI findings alone. R2 still records only the first return of each run.

**Assumption:** review comparisons cover these five workflows. Errors of every workflow are recorded.

**The opinion's turn**

- **No tools**: it reads only the evidence saved at the time of the event. It cannot act, and it cannot read what happened next.
- **Evidence of a return**: the findings, the issue text, the changed files, the review round and the cost so far.
- **Evidence of a CI failure**: the commit, the failed checks and the failure class `pr-watcher.js` already finds.
- **Budget**: it counts in the Oracle's daily budget, recorded in `usage.jsonl` with the reason `shadow`.
- **Scope**: a muted run, or wake-ups turned off, gets a record and no opinion.

**Comparing a review return**

The Oracle chooses `continue` or `stop`, with a reason. Today the run always goes on, so `continue` means it agreed.

| Opinion | Next review passes | Next review does not pass |
| --- | --- | --- |
| `continue` | agreed, right | agreed, wrong |
| `stop` | disagreed, wrong | disagreed, right |

These cases have their own rule:

- **No choice**: an opinion with low confidence is inconclusive.
- **Run failed or cancelled before the next review**: inconclusive.
- **Run paused or interrupted**: the record stays open and follows the resumed run.

**Comparing a CI failure**

**Assumption:** it uses the same table and special cases, with the next CI result of the same run in place of the next review. If the run does not go on by itself, the case is inconclusive.

A CI failure with no run comes from a trigger, and that code reads only failures. It gets a record and no opinion, because no later success would be seen.

**Comparing a Roadmap or import error**

Recommend only actions offered on the item. For a failed refinement, retry refinement or start as is. For a refused start, retry or skip. For an import, retry the clone or the install. Agreement means the owner chose that action. Skipping or removing an item without an observable result leaves correctness inconclusive.

| What the owner did | The step works | The step fails again |
| --- | --- | --- |
| The same as the advice | right | wrong |
| Something else | inconclusive | inconclusive |

**Files (hard to reverse)**

Each project gets its own folder, `<workspace>/events/projects/<projectId>/`:

- **`events.jsonl`**: every event except waits, with the consumers' notes: opinions, outcomes and corrections. Lines are only added, so their order proves which came first.
- **`waits.jsonl`**: normal waits. Only this file is pruned.

Global events use the same two names in `<workspace>/events/global/`, so no project id can take their place.

The folder is not under `oracle/`, because the records belong to every module. They do not go into `index.db`, because the app tells the owner to delete that file to rebuild it.

**Channels and screen**

- **`events:list`** is the hub's neutral channel. It reads only authorized projects, including for combined queries. Filter before returning any records, counts or evidence. Global events are a separate query.
- **`oracle:events`** is the Oracle panel's view of the same records, under the same rule. It adds opinions and comparisons.
- **`oracle:correctComparison`** verifies owner access to the event project before recording a correction.
- **`oracle:changed`**, which exists today, tells the screen to refresh.
- **The Updates tab** of the Oracle's panel gains three filters: Stops, Waits and Comparisons. Unmapped failures appear in Stops. Its unread counter does not count them.

An opinion is saved as a sealed note. Until the outcome, both channels say only that it exists.

There is no new screen. No screenshots: the project has no screenshot command and no local preview. They must be attached by hand.

**The contract of each module**

Each module of `modules.json` has one file, *new* `packages/engine/event-contracts/<module>.json`. A module with no file fails the check. It states:

- **Boundaries**: where its failures enter or leave, and the test that proves each one.
- **Failure events**: the catalog names it uses.
- **Failures as a value**: which results mean failure, such as `status: 'failed'`.
- **Expected conditions**: each code, its reason and the test that produces it.
- **No failure of its own**: allowed only if the check finds no failure path in the module.

The contract cannot excuse a file, a folder or the whole module.

**The first audit**

1. List every file of each module by the rule of `modules.json`, plus the startup of both hosts.
2. List every boundary and every failure path.
3. Classify each path as recorded, passed on, expected, undecided or missing.
4. Fix each gap, and settle each undecided case.
5. Prove each boundary with an injected failure.

The size of the work today is 43 modules. A text search of the engine, tests left out, finds 1,411 `catch` blocks in 349 files and 279 `.catch(` calls in 110 files. These numbers are not coverage: the audit has not been run.

**How the code is checked**

A *new* `scripts/event-coverage.js` becomes a rule of `scripts/check.js`. It uses `acorn`, which the project already has, and follows each path to its end. One branch that records does not cover the others.

| Code | Result |
| --- | --- |
| `recordFailure()` in every branch | Passes |
| Throws again, and every caller leads to a proven boundary | Passes |
| `expectedFailure()` with a code, a reason and a test | Passes |
| Empty `catch`, or one with only a comment | Fails |
| `.catch(() => {})`, or a promise nobody waits for | Fails |
| Only `console.error` or another log | Fails |
| Returns `false`, `null` or `{ ok: false }` with no record | Fails |
| Throws again, with no proven boundary above | Fails |
| Records in the `if` and not in the `else` | Fails |
| `return` inside `finally`, which hides the error | Fails |
| `error` event, callback error or exit code ignored | Fails |
| New module, or new boundary with no contract or test | Fails |

Each row has at least one example that must pass or fail in the check's own tests.

**What the check cannot see**

- **Calls chosen while running**: a function taken from a variable, or a file loaded by a computed name.
- **Meaning**: a normal-looking value that really means failure, when no contract says so.
- **Other code**: libraries, commands inside workflow files and the Rust programs.

When the check finds a case it cannot decide, it names the file and line, and fails. The author makes the code explicit, or declares the boundary with a test that proves it. A comment does not settle it, and it never counts as covered. A case the check cannot find depends on the injected failures and on review.

**The coverage report**

`node scripts/event-coverage.js --report` writes JSON and a table, one line per module and boundary:

- **Counts**: recorded, passed on, expected with a reason, undecided, missing and total.
- **Detail**: each path with its file, line, class and the test or boundary that proves it.
- **Integrity**: files listed and files read. The two must be equal.

The numbers are always computed from the code of that commit, never typed by hand. CI attaches the report to each run, so a change is easy to compare.

**Injected failures**

One shared test helper runs these cases at every boundary of every module:

| Case | What must be true |
| --- | --- |
| Known error | One record, with the right name, module and scope |
| Unknown error | One `unclassified` record, with no notice and no model |
| Hub unavailable | Same result for the caller, and a cleaned line in the error output |
| Write failure | Same result; the record appears once when writing works again |
| Secret in the error | Not in the file, the error output or the channel |
| Original kept | The same value, error object or exit code |
| Crosses several layers | One record, with the layers as context |

The tests run with `CRAFTORIO_SIMULATION_ONLY` and refuse any connection outside the computer itself. An unexpected connection or provider call fails the test.

These tests cover specific flows:

- **Channels**: a test reads the service manifest and makes every channel fail, so a new channel is included without editing the test.
- **Oracle**: a fake one returns fixed answers, late answers, no answer or an error.
- **Import**: the clone points to a missing local folder, and the install to a closed local port.
- **#951**: one test goes from the failure to the item, the panel, the retry and the resolution, with the Oracle off.
- **Interrupted process**: a test kills a child engine and starts it again. It proves only R22, not the capture of the cause.

**What blocks a change**

- A gap or an undecided path, in any module.
- A file in a module that the check did not read.
- A boundary with no contract, or whose injected failures did not run and pass.
- A dependency of the hub or the recorder on the Oracle.
- A real model call or a connection outside the computer in these tests.

## Areas of concern

**Alignment with [#951](https://github.com/eduardogalbiati/craftorio/issues/951).** Test the same occurrence on the item and in the panel, with one analysis and no duplicate alert. Verify that owner actions remain unchanged. The hub's generic file names replace the ones #951 proposed.

**The first version touches many files.** Every module changes, and a wrong edit could alter a result. Mitigation: R17 is tested at every boundary, and the existing tests must pass without changes. The only exception is the contract record described under **Channel contract**, updated only in the steps that deliberately add a channel. The audit steps (14 through 20) edit no existing tests.

**CI does not run `npm run check` today.** The `audit` job of `ci.yml` runs only some checks, and the factory's local merges do not go through CI. Mitigation: add the command to that job. The plan confirms that the rule check of each code workflow also runs it.

**Expected conditions could hide real errors.** Someone may use one to silence the check. Mitigation: each names one exact code and has a test, any other error is recorded, and the report counts them by module.

**A green check is not full proof.** It reads code, and some failures only exist while running. Mitigation: the injected failures complete it, and the report never adds undecided cases to the covered ones.

**Capture could slow the engine.** Mitigation: the caller only copies a few facts, with evidence limited to 16 KB. Proposed target: `recordEvent()` under 1 ms for 95% of 10,000 calls. `engine:load` already measures each channel.

**A burst of events could fill memory or disk.** Mitigation: repeats share one record, and their count is written at most once a minute. If the memory queue fills, the hub drops evidence first and keeps the count of each type, so nothing disappears in silence.

**Files grow with no automatic deletion.** This follows D3. Mitigation: grouped repeats, limited evidence, only the latest progress, and references instead of copied run logs.

**Fatal errors in Electron were not verified.** In Node, the monitor also sees rejected promises that end the process. Electron may treat them differently. Mitigation: test both hosts, and never add a listener that stops the normal exit.

**"Was right" is an estimate.** If the Oracle says `stop` and the next review fails, nobody knows that stopping would have helped. Mitigation: the screen shows the rule used, and the owner can correct the result.

**Secrets can escape the current filter.** `redactBaseline` covers known token formats, but not a password inside a URL or written as `password: value`. Mitigation: the hub uses `scrub` from `findings.js` and adds those two patterns, with a test for each.

**Secrets must go before any write.** That includes the folder used before the workspace opens, the outbox and the error output. Mitigation: only allowed facts enter, home paths become `~`, and links lose their user, password and query. If cleaning fails, the event is saved without evidence.

**Two engines could share one home folder.** Mitigation: the instance id never comes from the process id, and each folder is readable only by its owner. If another live engine holds the same id, only the cleaned error output is used.

**The opinion could leak early.** Agents can read a run's events, and the chat history is sent to the screen. Mitigation: the opinion is stored only in the hub's file, as a sealed note. A test checks the answer of both channels before the outcome.

**Text in the evidence could try to give orders.** Findings, issues and command output are written by others. Mitigation: the prompt treats them as data, and the turn has no tools.

**Two app processes can share a workspace.** Mitigation: the process that runs the event writes it. Only the process that holds the workspace lock prunes waits, and only the one that owns the Oracle asks for opinions.

**The app can close before an outcome.** Mitigation: at start-up, the Oracle consumer reads the events of runs with an open record and completes it.

**Cost grows with more sources.** Mitigation: unknown events never call a model, and there is one analysis per event inside the daily budget, which is US$ 20 by default.

**A future outside watcher.** A separate service on the server may later receive events and watch the engine from outside. It is not part of this work. The `schema` field, the neutral channel and the added-only files leave room for it.

**Existing tests a reviewer must check**

- **Channel contract**: `channels-without-fixture.js` may only shrink, so the three new channels need a fixture. The step that adds `events:list` (kernel) and the step that adds `oracle:events` and `oracle:correctComparison` (ai) update only `MAIN_CONTRACT` in `packages/engine/test/service/one-front-composition-590.test.js` and the corresponding API lists in `packages/engine/test/service/composition-179.json`, just for the channels added in that step. `npm run contract` regenerates `MAIN_CONTRACT` and `packages/contract/contract.json`; its value is never written by hand. The API lists are updated separately. The diff is reviewed to confirm it contains only the intended changes, and no assertion is weakened. The contract change ships with a changeset for `@craftorio/contract`.
- **Wake-ups**: the tests of `createWake` must pass without changes.
- **Layers**: `modules.json` is generated from `scripts/layers.js`, and the new `events` module must appear in it.
- **Module contracts**: a new module entry needs its `contract.test.js`, as `scripts/module-contracts.js` requires.
- **Updates tab**: today it lists only `system` messages. The three filters are the one exception.

## Open questions

D1 through D7 are recorded below. The chosen answer takes precedence.

**D1. When is the real result of a review return known?**

**Recommended:** At the next review of the same run. It is the first moment that shows whether the correction worked, and it is close to the advice. The run's final status and cost appear beside it.

- Alternatives: at the end of the run; at both moments, with two separate results
**Chosen:** At the next review of the same run. It is the first moment that shows whether the correction worked, and it is close to the advice. The run's final status and cost appear beside it

**D2. Is a refinement that stops with a question for the owner recorded as a stop?**

**Recommended:** Yes, with no Oracle opinion. The item is stopped, so the history must show it. The refinement already gives its own recommendation, and a second one would cost more.

- Alternatives: record it with an opinion; leave it out of the hub
**Chosen:** Yes, with no Oracle opinion. The item is stopped, so the history must show it. The refinement already gives its own recommendation, and a second one would cost more

**D3. What happens to failures, opinions and comparisons after the evaluation?**

**Recommended:** They stay, with no automatic deletion in this version. The intent only guarantees them until the evaluation, and deleting evidence cannot be undone.

- Alternatives: follow the notification period after the evaluation; let the owner delete them by hand
**Chosen:** They stay, with no automatic deletion in this version. The intent only guarantees them until the evaluation, and deleting evidence cannot be undone

**D4. Does today's "Waiting for memory" notice stay?**

The intent asks for quiet waits, but the app already sends this notice to the bell once per wait (#128).

**Recommended:** Yes. The hub adds no notice of its own, and the existing one keeps working. Removing it would change a behaviour the intent does not mention.

- Alternatives: remove the notice and keep only the history; keep it on the desktop and take it out of the bell
**Chosen:** Yes. The hub adds no notice of its own, and the existing one keeps working. Removing it would change a behaviour the intent does not mention

**D5. Is a failure the code expects, such as looking for an optional file, recorded as an error?**

**Recommended:** No. The code states why it is expected, and the check refuses a case with no reason. These happen in normal work, and recording them would hide the real errors.

- Alternatives: record all of them, with no notice and no model; keep only a count per module
**Chosen:** No. The code states why it is expected, and the check refuses a case with no reason. These happen in normal work, and recording them would hide the real errors

**D6. Where is an error saved when no workspace is open?**

**Recommended:** In `~/.craftorio/events/`, already cleaned, and shown as global. The server already keeps its account file in `~/.craftorio/`. The events are not moved into a workspace, because nobody knows which one they belong to.

- Alternatives: move them to the next workspace that opens; write them only to the error output
**Chosen:** Store sanitized global events under ~/.craftorio/events/<instanceId>/ with owner-only access. Use a stable instance ID, independent of the process ID. Never mix personal and enterprise engines or assign events to the next workspace. Without a safe instance identity use only sanitized standard error.

**D7. Which errors with no notice today get one in the first version?**

**Recommended:** Failed clone, failed install, failed deploy and interrupted engine. Each sends one notice per occurrence, through the existing notifications. They stop the owner's work or a delivery, and can happen while nobody is watching. Until this is answered, the hub sends none.

- Alternatives: no new notice in the first version; import failures only
**Chosen:** Other — unmapped. All events must reach the hub first. Decide later whether to discard or connect them to a consumer.
