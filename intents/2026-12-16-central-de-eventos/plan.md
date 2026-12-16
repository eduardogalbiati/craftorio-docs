---
item: 2026-12-16-central-de-eventos
stage: plan
status: draft
date: 2026-12-16
translation: plan.pt-BR.md
---

# Plan: Central de eventos e supervisão do Oráculo em modo Shadow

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
7. **Coverage check in report mode.** The syntax check, the module contracts and the report. `--module <name>` fails on that module's gaps. Serves R19, R24, R26, R27.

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

21. **Turn the check on.** The rule enters `scripts/check.js` and the `audit` job of `ci.yml`, with zero gaps and zero undecided cases. Serves R24, R26, R27, R28.

## Risks

**The audit could change behaviour.** It touches every module, and a wrong edit may swallow or alter an error. Mitigation: each audit step runs the injected cases, which compare the value, the error object and the exit code. Existing tests pass without edits.

**The audit is the largest part and its size is not measured.** A text search finds the word `catch` 689 times in `domains/` and 486 times in `engine/`. Mitigation: step 7 gives real counts before step 14 starts (D3).

**New gaps can appear before the lock.** Other work keeps merging while the rule only reports. Mitigation: step 21 runs the check on the whole repository again and closes what is left.

**The recorder is in a folder the browser also loads.** Files in `packages/shared/` must work without Node. Mitigation: the recorder stays pure, and the hub gives it the function that carries the correlation id.

**The server runs as two processes.** `craftorio-engine.js` is only a guard, and the engine itself is `engine-server.js`. The spec names only the first. Mitigation: both load the recorder, and a test ends each one.

**A stalled engine is already reported.** `engine-watchdog.js` and `engine-stalls.js` send a notice when the engine stops answering for 30 s. Mitigation: `engine.process.interrupted` links that stall and adds no second notice.

**Large files have a size limit.** `npm run check` blocks growth in files such as `service/areas/roadmap.js`. Mitigation: new logic goes into the new files, and the old ones only call it.

**Secrets could reach the disk.** Mitigation: cleaning comes before every write, including the folder in `~/.craftorio/`, the outbox and the error output. If cleaning fails, the event is saved without evidence.

**The file format is hard to change later.** Opinions and comparisons are never deleted. Mitigation: every line has `schema`, and the step 2 tests read a saved sample of version 1.

**The opinion could leak before the result.** Mitigation: only the hub's file holds it. A test reads both channels, the chat and the run's events before the outcome.

**Factory merges skip CI.** They push to `main` directly. Mitigation: all five code workflows already name a `rule_check` step. Step 21 tests that each one runs `npm run check`.

**Merged is not ready.** Steps 1 to 13 can reach `main` before the audit ends. Under R26, the first version is ready only after step 21.

**D1. Who builds the records of #951?**

**Recommended:** This plan, in step 8, and #951 closes with it. The code has no error hub today, so waiting would stop steps 8 and 10. Not verified: the state of #951 on GitHub.

- Alternatives: finish #951 first and connect it to the hub; keep both open and split the item's screen from the records

**D2. When does the coverage check start to block changes?**

**Recommended:** In step 21, with zero gaps. Until then it only reports, and each audit step uses `--module` to prove its own modules. The spec allows no exception list, so blocking earlier would stop all other work.

- Alternatives: block each module as its audit ends; block from step 7 and stop other merges until the audit is done

**D3. How is the audit split into issues?**

**Recommended:** Seven issues, one per group of steps 14 to 20. The report of step 7 is read first, and a group too large for one review is split by module before its issue is filed.

- Alternatives: 43 issues, one per module; one issue for the whole audit

**D4. How does a server receive its instance id?**

**Recommended:** From a new variable, `CRAFTORIO_INSTANCE_ID`, like the server's other settings. The desktop app creates its own in its data folder. Without an id, only the cleaned error output is used, as D6 of the spec chose.

- Alternatives: a command-line option; an id the server creates in `~/.craftorio/` on its first start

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
| 7. Coverage check in report mode | not started |  |  |  |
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
| 21. Turn the check on | not started |  |  |  |
