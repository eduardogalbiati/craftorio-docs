---
item: 2026-12-16-central-de-eventos
stage: spec
status: draft
date: 2026-12-16
translation: spec.pt-BR.md
---

# Spec: Central de eventos e supervisão do Oráculo em modo Shadow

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

**R16. The hub starts first.** Each host starts it before loading the service. A failure before the workspace opens has a record with no project and no run.

**R17. Capture never changes the result.** With the hub working, slow or broken, a channel returns the same value or the same error object, and a process exits with the same code. Outside a fatal exit, reporting does no disk work in the caller.

**R18. One failure is one occurrence across layers.** An error that crosses a subprocess, a domain and a channel leaves one record. A failed run is linked to its own files, without a second diagnosis.

**R19. Event names are stable and belong to a module.** Names follow `module.action.result`. Each catalog entry names its engine module, and `release.deploy.failed` names `releases`. A name with no valid module fails the check.

**R20. Capture precedes routing.** Every event emitted by any engine module produces a record in the hub, even without a policy or subscriber. Each repeat updates the occurrence count. Unmapped events are visible as `unmapped` with their safe evidence. No default discard, external notification or paid turn. An explicit policy can later discard future routing or connect one or more consumers. Preserve history under the retention rules. Existing policies remain in force.

**R21. Global events stay apart.** An event with no project goes to a global file. It carries no project name, path or content, and it never appears in a project's query.

**R22. A process that died is noticed later.** If the engine ends without an orderly stop, the next start records one `engine.process.interrupted`, with the last heartbeat and the cause as unknown.

**R23. A CI failure gets a hidden opinion.** The first CI failure of a run follows R5 to R8 and R10. It changes nothing in the run and does not count towards the 20.

**R24. New code cannot skip the hub.** `npm run check` fails for a module with no catalog entry, or for a failure path that neither reports, passes the error on nor states why it is expected. The hub's whole test suite runs with zero model calls.

## Design

Extend the single hub defined by #951. Reuse its Roadmap records and advice, without a second store or paid turn for the same error. `createWake` and its `WAKE_KINDS` do not change. File names marked *new* are proposals.

**Modules**

- **Reporter** (*new* `packages/engine/domains/errors/error-report.js`): the small `report()` every module calls. It holds events in memory until the hub is ready.
- **Hub** (`packages/engine/domains/errors/error-hub.js`, proposed by #951): owns identity, records, deduplication and resolution.
- **Catalog** (*new* `packages/engine/domains/errors/event-catalog.js`): names, modules and allowed facts.
- **Policies** (*new* `packages/engine/domains/errors/event-policies.js`): notice and Oracle per event.
- **Opinion** (*new* `packages/engine/domains/oracle/oracle-shadow.js`): builds the question and reads the answer with `parseAdvice` and `normalizeAdvice`.
- **Wiring** (*new* `packages/engine/service/areas/oracle-hub.js`): connects the hub to `run:event`, notices and the Oracle.

The reporter is a separate file because of the layer rule. Code in `packages/engine/engine/` may not require a domain, only the utilities listed in `scripts/layers.js`.

**How the hub starts**

1. `packages/engine/bin/craftorio-engine.js` and `apps/desktop/host/main.js` load the reporter before the service.
2. Events wait in memory, with no project assumed.
3. When the workspace opens, the hub cleans the waiting events and writes them.
4. If the process must exit first, it writes the cleaned events to the place D6 decides.

**Where errors are captured**

| Source | Capture point |
| --- | --- |
| Channels, synchronous or not | `guarded()` in `service/index.js`, which every `api` channel crosses |
| Channels with no reply | The `notifications` map in the same file, which has no guard today |
| Handled failures, such as `{ ok: false }` or `status: 'failed'` | The code that builds the result |
| Internal tasks | Each timer and each background promise |
| Workflows | The run's events, by reference |
| Subprocesses | Each place that starts one; 36 engine files load `child_process` today |
| Worker threads | `worker-client.js` |
| Fatal errors | Node's `uncaughtExceptionMonitor`, which observes without stopping the exit |

A module may know more than the channel above it. The deepest report wins, and outer layers only add context.

**Assumption:** "every module" means the engine modules of `modules.json`. An error that stays inside a screen and never reaches the engine is out of scope.

**What cannot be captured**

No code inside a process can report when that process cannot run. These cases are found only at the next start, or not at all:

- **Sudden end**: a forced kill, a power cut, or the system killing the process for lack of memory.
- **Native crash**: a failure inside Node, Electron or a native library.
- **Before the first line**: Node is missing, or the reporter's own file cannot load.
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
  "name": "release.deploy.failed",
  "module": "releases",
  "scope": { "kind": "project", "projectId": "shop", "itemId": null, "runId": null },
  "correlation": { "id": "cor_01", "parentEventId": null, "channel": null },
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
  "resolution": { "state": "open", "by": null, "at": null, "previousId": null }
}
```

A global event has `"kind": "global"` and a null `projectId`.

**Life of an event**

- **`open`**: the problem still stands, and repeats raise `count`.
- **`resolved`**: the same action succeeded, or the owner started, skipped or removed the item.
- **`superseded`**: the facts changed or the owner tried again. The new event points back through `previousId`.
- **`noted`**: a single failure with nothing to fix later, such as a refused argument.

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
| `engine.process.interrupted` | `transport` | Unmapped | None |
| Any unmapped event | Originating module | Unmapped | None |

If #951 already fixed a code for a Roadmap failure, that code is the one used.

**How an event flows**

1. `report()` copies only the facts the catalog allows and returns at once.
2. The hub removes secrets, joins repeats and writes the event in the background.
3. It applies the policy. Only eligible events start a turn. Reuse #951 advice regardless of selected wake categories. Respect the global off switch, budget and #956.
4. For an eligible Shadow event, it saves the unique claim before the tool-free turn, limited to 3 minutes.
5. It saves the opinion, or the reason there is none.
6. When the outcome arrives, it saves the outcome and the comparison.

Nothing waits for the hub. A failure to write goes to the app log and never reaches the caller.

**One failure, one record**

- **Same error object**: the hub remembers what was reported, without changing the object.
- **New error for the same failure**: a correlation id follows the call through its asynchronous work.
- **Runs**: the record keeps the run id and a reference. The run's files keep the detail.
- **Analysis**: if a gate or a failed run's banner already has the Oracle's advice for that failure, the hub links it and asks nothing.

**No loops**

- **The hub's own failure**: goes to the error output and to a counter, never to `report()`.
- **The Oracle's failure**: has a record, and its policy never calls the Oracle.
- **Work started by the hub**: carries a mark, and an error under that mark starts no notice and no turn.

**What counts as a review return**

The hub reads `step.transition` events. A return goes from the review step back to the step that writes the code:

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

Each project gets two files in `<workspace>/oracle/events/`:

- **`<projectId>.jsonl`**: errors, stops, opinions, outcomes and corrections. Lines are only added, so their order proves which came first.
- **`<projectId>.waits.jsonl`**: normal waits. Only this file is pruned.

Global events go to `<workspace>/oracle/global-events.jsonl`, outside that folder, so no project id can take its name.

The records do not go into `index.db`, because the app tells the owner to delete that file to rebuild it.

**Channels and screen**

- **`oracle:events`** reads only authorized projects, including for combined queries. Filter before returning any records, counts or evidence. Global events are a separate query.
- **`oracle:correctComparison`** verifies owner access to the event project before recording a correction.
- **`oracle:changed`**, which exists today, tells the screen to refresh.
- **The Updates tab** of the Oracle's panel gains three filters: Stops, Waits and Comparisons. Its unread counter does not count them.

There is no new screen. No screenshots: the project has no screenshot command and no local preview. They must be attached by hand.

**How coverage is checked**

- **Modules**: the check reads `modules.json`. A new module fails until it has catalog entries, or a written reason why it cannot fail on its own.
- **Channels**: a test reads the service manifest and makes every channel fail, so a new channel is included without editing the test.
- **Failure paths**: the check reads each `catch`, each promise failure and each new subprocess, thread or timer.
- **Limit**: a check cannot see code that turns a failure into a normal value in silence. Review covers that case.

**How it is tested without a model**

- **Oracle**: a fake one returns fixed answers, late answers, no answer or an error. The test fails if a real provider is called.
- **Import**: the clone points to a missing local folder, and the install to a closed local port.
- **#951**: one test goes from the failure to the item, the panel, the retry and the resolution, with the Oracle off.
- **Interrupted process**: a test kills a child engine and starts it again.

## Areas of concern

**Alignment with [#951](https://github.com/eduardogalbiati/craftorio/issues/951).** Test the same occurrence on the item and in the panel, with one analysis and no duplicate alert. Verify that owner actions remain unchanged.

**The first version touches many files.** Every module changes, and a wrong edit could alter a result. Mitigation: R17 has a test for each kind of capture, and the existing tests must pass without changes.

**Capture could slow the engine.** Mitigation: the caller only copies a few facts, with evidence limited to 16 KB. Proposed target: `report()` under 1 ms for 95% of 10,000 calls. `engine:load` already measures each channel.

**A burst of errors could fill memory or disk.** Mitigation: repeats share one record, and their count is written at most once a minute. If the memory queue fills, the hub records how many events it lost.

**Files grow with no automatic deletion.** This follows D3. Mitigation: grouped repeats, limited evidence, and references instead of copied run logs.

**Fatal errors in Electron were not verified.** In Node, the monitor also sees rejected promises that end the process. Electron may treat them differently. Mitigation: test both hosts, and never add a listener that stops the normal exit.

**"Was right" is an estimate.** If the Oracle says `stop` and the next review fails, nobody knows that stopping would have helped. Mitigation: the screen shows the rule used, and the owner can correct the result.

**Secrets can escape the current filter.** `redactBaseline` covers known token formats, but not a password inside a URL or written as `password: value`. Mitigation: the hub uses `scrub` from `findings.js` and adds those two patterns, with a test for each.

**Secrets must go before any write.** That includes the file used before the workspace opens. Mitigation: only allowed facts enter, home paths become `~`, and links lose their user, password and query. If cleaning fails, the event is saved without evidence.

**The opinion could leak early.** Agents can read a run's events, and the chat history is sent to the screen. Mitigation: the opinion is stored only in the hub's file. A test checks the channel's answer before the outcome.

**Text in the evidence could try to give orders.** Findings, issues and command output are written by others. Mitigation: the prompt treats them as data, and the turn has no tools.

**Two app processes can share a workspace.** Mitigation: the process that runs the event writes it. Only the process that owns the Oracle asks for opinions and prunes waits.

**The app can close before an outcome.** Mitigation: at start-up, the hub reads the events of runs with an open record and completes it.

**Cost grows with more sources.** Mitigation: unknown events never call a model, and there is one analysis per event inside the daily budget, which is US$ 20 by default.

**A future outside watcher.** A separate service on the server may later receive events and watch the engine from outside. It is not part of this work. The `schema` field and the added-only files leave room for it.

**Existing tests a reviewer must check**

- **Channel contract**: `channels-without-fixture.js` may only shrink, so both new channels need a fixture.
- **Wake-ups**: the tests of `createWake` must pass without changes.
- **Layers**: the new files need their place in `scripts/layers.js`, and `modules.json` is generated from it.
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
