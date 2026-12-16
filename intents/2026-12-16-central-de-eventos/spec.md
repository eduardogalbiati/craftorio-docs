---
item: 2026-12-16-central-de-eventos
stage: spec
status: draft
date: 2026-12-16
translation: spec.pt-BR.md
---

# Spec: Central de eventos e supervisão do Oráculo em modo Shadow

## Requirements

The first delivery covers Roadmap errors, then the first review return. Project imports come in a later stage.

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

**R14. Project imports fit the same contract later.** A test reports a made-up import failure with no run and gets a record. In this delivery, the onboarding code does not call the hub.

## Design

Extend the single hub defined by #951. Reuse its Roadmap records and advice, without a second store or paid turn for the same error. Review events use a separate listener alongside ordinary wake-ups. Proposed names may change.

**Modules**

- **Hub** (`packages/engine/domains/errors/error-hub.js`, proposed by #951) owns identity, records, deduplication and resolution.
- **Opinion** (*new* `packages/engine/domains/oracle/oracle-shadow.js`): builds the question and reads the answer with `parseAdvice` and `normalizeAdvice`.
- **Wiring** (*new* `packages/engine/service/areas/oracle-hub.js`): listens to `run:event` and offers `report()` to the Roadmap.
- **Reporters**: `service/issue-refresh.js` and `service/areas/roadmap.js`, both in `packages/engine`.

**What counts as a review return**

The hub reads `step.transition` events. A return goes from the review step back to the step that writes the code:

| Workflow | From | To |
| --- | --- | --- |
| `feature`, `fix`, `chore` | `code_review` | `develop` |
| `perf` | `review` | `optimize` |
| `refactor` | `review` | `refactor` |

Transitions caused by an error, a skip or the supervisor do not count. In `feature`, any of the three transitions from `code_review` to `develop` is a review return, including the one for UI findings alone. R2 still records only the first return of each run.

**Assumption:** other workflows stay out of this delivery.

**How an event flows**

1. The hub saves the event with its evidence, already cleaned of secrets.
2. Only eligible events start a turn. Reuse #951 advice regardless of selected wake categories. Respect the global off switch, budget and #956. Never call a model for normal waits, owner questions or simulations. For an eligible review, persist the unique claim before the tool-free turn, limited to 3 minutes.
3. It saves the opinion, or the reason there is none.
4. When the outcome arrives, it saves the outcome and the comparison.

Nothing waits for the hub. A failure to write goes to the app log and never reaches the run.

**The opinion's turn**

- **No tools**: it reads only the evidence saved at the time of the event. It cannot act, and it cannot read what happened next.
- **Evidence of a return**: the findings, the issue text, the changed files, the review round and the cost so far.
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

**Comparing a Roadmap error**

Recommend only actions offered on the item. For a failed refinement, retry refinement or start as is. For a refused start, retry or skip. Agreement means the owner chose that action. Skipping or removing an item without an observable result leaves correctness inconclusive.

| What the owner did | Item starts | Item fails again |
| --- | --- | --- |
| The same as the advice | right | wrong |
| Something else | inconclusive | inconclusive |

**Files (hard to reverse)**

Each project gets two files in `<workspace>/oracle/events/`:

- **`<projectId>.jsonl`**: stops, opinions, outcomes and corrections. Lines are only added, so their order proves which came first.
- **`<projectId>.waits.jsonl`**: normal waits. Only this file is pruned.

The records do not go into `index.db`, because the app tells the owner to delete that file to rebuild it.

**Channels and screen**

- **`oracle:events`** reads only authorized projects, including for combined queries. Filter before returning any records, counts or evidence.
- **`oracle:correctComparison`** verifies owner access to the event project before recording a correction.
- **`oracle:changed`**, which exists today, tells the screen to refresh.
- **The Updates tab** of the Oracle's panel gains three filters: Stops, Waits and Comparisons. Its unread counter does not count them.

No screenshots: the project has no screenshot command and no local preview. They must be attached by hand.

## Areas of concern

**Alignment with [#951](https://github.com/eduardogalbiati/craftorio/issues/951).** Checked against its requirements. Test the same occurrence on the item and in the panel, with one analysis and no duplicate alert. Verify that owner actions remain unchanged.

**"Was right" is an estimate.** If the Oracle says `stop` and the next review fails, nobody knows that stopping would have helped. Mitigation: the screen shows the rule used, and the owner can correct the result.

**Secrets can escape the current filter.** `redactBaseline` covers known token formats, but not a password inside a URL or written as `password: value`. Mitigation: the hub uses `scrub` from `findings.js` and adds those two patterns, with a test for each.

**The opinion could leak early.** Agents can read a run's events, and the chat history is sent to the screen. Mitigation: the opinion is stored only in the hub's file. A test checks the channel's answer before the outcome.

**Text in the evidence could try to give orders.** Findings and issues are written by others. Mitigation: the prompt treats them as data, and the turn has no tools.

**Two app processes can share a workspace.** Mitigation: the process that runs the event writes it. Only the process that owns the Oracle asks for opinions and prunes waits.

**The app can close before an outcome.** Mitigation: at start-up, the hub reads the events of runs with an open record and completes it.

**Cost grows with each returned run.** Mitigation: one analysis per event, inside the daily budget, which is US$ 20 by default.

**Existing tests a reviewer must check**

- **Channel contract**: `channels-without-fixture.js` may only shrink, so both new channels need a fixture.
- **Wake-ups**: the tests of `createWake` must pass without changes.
- **Updates tab**: today it lists only `system` messages. The three filters are the one exception.

## Open questions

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
