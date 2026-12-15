---
item: 2026-12-15-contas-e-distribuicao
stage: plan
status: accepted
date: 2026-12-15
translation: plan.pt-BR.md
approver: Eduardo Galbiati
---

# Plan: Contas e distribuição de execuções

## Files that change

Paths are in the Craftorio repository. Names of new files are proposals.

**New**

- **`packages/engine/domains/accounts/store.js`**: reads and writes `config.json` and `state.json`, with revision check and atomic writes.
- **`packages/engine/domains/accounts/import.js`**: imports existing account records when the flag is first turned on, and adds the default profile of each signed-in CLI by reference, labelled System default. It never copies or moves credentials.
- **`packages/engine/domains/accounts/readings.js`**: windows, balance, source and state of each account.
- **`packages/engine/domains/accounts/ledger.js`** and **`limits.js`**: recorded use, minimum balance and caps.
- **`packages/engine/domains/accounts/choice.js`** and **`smart.js`**: eligibility, policy and the three strategies.
- **`packages/engine/domains/accounts/exclusive.js`**: start, end and rules of exclusive use.
- **`packages/engine/service/areas/accounts.js`** and **`channels/accounts.js`**: the service and its channels.
- **`packages/ui-kit/views/settings/`**: `settings-accounts-v2.js`, `settings-account-dialogs.js`, `settings-distribution.js` and `settings-exclusive-use.js`.
- **Tests**: `packages/engine/test/accounts/`, plus `accounts-v2.feature`, `distribution.feature` and `exclusive-use.feature` in `features/settings/agents/`, with their steps in `features/steps/`.

**Changed: engine and service**

- **`packages/engine/domains/workspace/settings.js`**: the three flags in `DEFAULT_SETTINGS`, all off.
- **`packages/engine/engine/run-settings.js`** and **`engine/workflow.js`**: hand the new module to a run when the flag is on.
- **`packages/engine/engine/run/accounts.js`**: asks the new module for the account, the switch and the wait. Today's logic stays for the flag off.
- **`packages/engine/engine/run/`**: `sessions.js`, `turns.js`, `resume.js` and `costs.js` get the account id, the check before each call and the recorded cost.
- **`packages/engine/domains/local/local-usage.js`**: reads each Codex account's folder, not only the default one.
- **`packages/engine/domains/cli/provider-accounts.js`**, **`engine/provider-limits.js`** and **`packages/shared/providers/`** (`claude.js`, `codex.js`, `grok.js`): sign-in, account type and the provider's sign-in error.
- **`packages/engine/service/run-queue.js`** and **`service/areas/runs.js`**: the queue for the forecast and the runs in progress per account.
- **`packages/contract/contract.json`**, **`packages/shared/types.js`**, **`packages/engine/modules.json`** and **`scripts/layers.js`**: new channels, event fields and the module's registration.

**Changed: agents outside runs**

- **Named in the spec**: `oracle/oracle.js`, `po/product-owner.js`, `supervisor/supervisor.js`, `supervisor/supervisor-chat.js` and `refactor/refactor-priority.js`, in `packages/engine/domains/`.
- **Found in the code**: `packages/engine/fronts/build/domains/supervisor-watch.js`, and `docs-join.js` and `mockup-designer.js` in `packages/engine/fronts/plan/domains/`. They also call `runTurn`, so R21 covers them.

**Changed: screens**

- **`packages/ui-kit/views/settings/`**: `settings.js`, `settings-markup.js` and `settings.css` get the five tabs.
- **`apps/desktop/renderer/index.html`** and **`apps/web/renderer/index.html`**: load the new views.
- **`fronts/build/views/run/run-activity-model.js`**, **`run-overview.js`** and **`views/runchat/run-chat-model.js`**: the account used, why, and each switch.
- **`packages/shared/i18n/en.json`** and **`pt-BR.json`**: every new text.
- **`scripts/screenshot/views/settings.js`**: sample accounts for the captures.
- **`docs/agents/engine/providers.md`** and **`gates-and-run-end.md`**: the new choice and wait rules.

## Order of work

Each step is one issue. Every step keeps the flag-off tests of R1 passing. Before step 8, the ten reference images must be committed beside the spec in the documents repository.

**Base**

1. **Flags, storage and import** (R1, R2). Declare the flags, create the `accounts/` files and reuse existing account records with stable ids. Import the default profile of each signed-in CLI by reference, labelled System default.
   - Needs: nothing.
   - Done when: the service refuses an outdated revision, and turning the flag off leaves today's list untouched. Repeating the import keeps the same ids, creates no duplicate and leaves credentials where they are. An account of uncertain type stays out of distribution until the owner confirms it.
2. **Check what each provider really offers** (R6, R7, R9, R12). Test API sign-in, balance, percentage used, account type and the sign-in error. Test two Claude accounts on macOS.
   - Needs: nothing.
   - Done when: `providers.md` has the result per provider, and a type that failed the test is not offered.
3. **Readings and states** (R4, R9, R10, R12). Read Codex per folder, estimate Claude as spec D4 says, and compute the account states.
   - Needs: 1 and 2.
   - Done when: every reading has source and time, and missing data reads as unknown.
4. **Recorded use and limits** (R11, R12, R19, R20). Record each call and apply minimum balance, caps and known price.
   - Needs: 1.
   - Done when: caps renew in the workspace time zone and invalid amounts are refused.

**Choice and runs**

5. **Choice with Priority** (R13, R14, R16, R17). Build eligibility, threshold, reserve and the three policies.
   - Needs: 3 and 4.
   - Done when: each reason for exclusion has a test, and the choice returns an account or a wait with its reason.
6. **Runs on the new choice** (R21, R22, R23, R24, R25). Check before each call, switch at a limit with a summary, then try the configured fallback, then wait.
   - Needs: 5.
   - Done when: a simulated run switches, waits, resumes after a restart and records the account by id and name.
7. **Agents outside runs** (R21, R22). The eight files above ask for an account per new conversation and record its cost.
   - Needs: 5.
   - Done when: a blocked account stops the next call of each one, and general budgets still apply.

**Accounts screen**

8. **Tabs and account list** (R1, R2, R3, R4, R9, R24). Build the page with five tabs, the rows, the count and the waiting notice with its interval.
   - Needs: 3 and 6.
   - Done when: every state is written out and the order stays the same after a pause.
9. **Account actions** (R5, R6, R7, R8, R9). Add, sign in, rename, remove, pause and resume.
   - Needs: 2, 4 and 8.
   - Done when: no field or channel accepts a key, and Remove is refused while a run uses the account.
10. **Expanded use** (R10, R11, R12, R19, R20). Show the weekly and 5-hour windows, API spending, Update balance and cap editing.
    - Needs: 4 and 8.
    - Done when: both account types show source and time beside each figure.

**Distribution**

11. **Distribution screen with Priority** (R14, R16, R17, R19, R20). Build order, threshold, reserve, policy and limits per account.
    - Needs: 5 and 8.
    - Done when: the order can be changed by dragging and by keyboard, only under Priority.
12. **Alternating and Smart** (R2, R14, R15, R17). Add both strategies, each behind its flag and with a Beta badge.
    - Needs: 6, 7 and 11.
    - Done when: the spec's examples pass, with postpaid accounts last.
13. **Next run** (R18). Show model, expected account and reason while there is a queue.
    - Needs: 11 and 12.
    - Done when: the card is absent with no queue, and the start checks the choice again.
14. **Account in the run screen** (R25). Show the account, why it was picked and each switch.
    - Needs: 6.
    - Done when: the record stays readable after a rename and a removal.

**Exclusive use and closing**

15. **Exclusive use in the service** (R8, R26, R27, R29, R30). Apply the four durations, the confirmation of charges, the refusal of changes and the return to the saved rules.
    - Needs: 6, 7 and 12.
    - Done when: it ends on time with the app closed, and is refused for API under Subscriptions only. While it is on, the service refuses to turn Accounts v2 off, from any window. After it ends, turning it off is allowed but never automatic.
16. **Exclusive use on screen** (R8, R18, R26, R27, R28, R29). Build the dialog, the confirmation, the banner in both tabs and the read-only Distribution.
    - Needs: 9, 11, 13 and 15.
    - Done when: the dialog lists the agents that will wait, and the next-run card disappears.
17. **Narrow window** (R31). Stack the account cards and move three tabs under More. Use the content width as specified in D2.
    - Needs: 10, 11 and 16.
    - Done when: every action of the wide window works in the narrow one.
18. **Full check and release of the switches** (R1, R2, R6). Run the whole journey, search for a test key and add the flag switches of D3.
    - Needs: all the others.
    - Done when: the suites pass with the flags off and on, and the docs are updated. During exclusive use, the Accounts v2 switch is blocked in every window and says to end it or wait for it to expire. Afterwards the switch is released and stays on until the owner turns it off.

## Risks

**Money**

- **Two runs pick at the same moment**: both could see the same free account. Mitigation: pick the account and record the run on it in one locked operation, with a test of two processes.
- **A crashed run still counts as in progress**: Smart would avoid its account. Mitigation: record the process of each run and ignore the ones that no longer exist.
- **A stopped call reports no cost**: the cap would miss it. Mitigation: estimate from the tokens seen and label it. With no tokens either, mark the spending as incomplete on screen.
- **The use record cannot be written**: limits would stop counting. Mitigation: refuse new API calls until it can be written again, and say why.
- **A subscription signed in with paid API**: it could cause unexpected charges. Mitigation: an account of uncertain type is not picked until the owner confirms it (spec D12).

**Compatibility**

- **Today's behaviour changes with the flag off**: run and settings files are shared. Mitigation: one branch at the entry of `engine/run/accounts.js`, and the four R1 tests unchanged in every step.
- **The flag changes during a run**: the run could mix both paths. Mitigation: read the flag when the run starts and keep it until the end, including after a restart.
- **Records identify accounts by name**: `resume.js` compares names. Mitigation: store id and name. Without an id, keep today's comparison.
- **A conversation lives in its account's folder**: another account cannot open it. Mitigation: start a new one from the summary, as runs already do.
- **A simulation touches real data**: it could block an account or add spending. Mitigation: keep simulated use apart, as `accounts-out.json` does today.

**Providers and security**

- **API sign-in, balance or percentage may not exist**. Mitigation: step 2 runs early. What is missing is shown as estimate or unknown, and an API type that fails the test is not offered.
- **Two Claude accounts on macOS may share the Keychain**. Mitigation: allow only one there until the test in step 2 passes.
- **A key could leak into a file or log**. Mitigation: no field or channel for it, and a search for a test key in the workspace and run folders.

**Screen and delivery**

- **The references differ from the spec**: they show a key field, a Recommended badge and fields that can be edited during exclusive use. Mitigation: each screen issue cites the requirement that wins.
- **The reference images may be lost**: they exist only as attachments. Mitigation: commit them before step 8.
- **The flag is turned on before the work is finished**. Mitigation: D3 keeps the switches off the screen until step 18.

Accounts v2 cannot be turned off during exclusive use. The screen and the service both refuse it, from another window too, and explain that the owner must end exclusive use or wait for it to expire. When it ends, turning the flag off is allowed again, but Accounts v2 stays on until the owner does it.

**D1. What happens to people who use only the computer's normal sign-in, with no account registered?**

**Recommended:** The import adds one account for each signed-in CLI, using its default folder as today. Otherwise the new list would start empty and no run could start. Its type follows spec D12.

- Alternatives: start with an empty list and ask the owner to add each account; keep using the normal sign-in outside the list, with no limits
**Chosen:** When Accounts v2 is enabled, automatically import each signed-in CLI using its default folder. Reuse existing accounts without duplicates. Never copy or move credentials. Label these accounts “System default”. Detect the provider and account type automatically from reliable data. If the type is unclear, keep the account visible and out of distribution until the owner confirms subscription or API, as required by Spec D12.

**D2. How does the desktop app reach the narrow layout, if its window cannot go below 1100 px?**

**Recommended:** With Accounts v2 on, lower the minimum to 720 px, and use the stacked layout when the page is under 900 px. With the flag off, it stays at 1100 px. Other screens were not checked at 720 px, so step 17 checks them.

- Alternatives: keep 1100 px and offer the narrow layout only in the web app; lower the minimum for everyone, which changes today's behaviour
**Chosen:** Keep the desktop minimum width at 1100 px regardless of Accounts v2. On web and desktop, stack the cards when the space available to Accounts is below 900 px, including when the sidebar and Oracle reduce it. Handle any reduction of the global minimum width separately.

**D3. Where does the owner turn the three flags on?**

**Recommended:** In Settings › Execution, with switches that appear only in step 18. Until then, the flags are set in `settings.json`, so nobody turns on unfinished work by accident.

- Alternatives: show the switches from step 1 with a warning; keep the flags only in `settings.json`
**Chosen:** In step 18, add the Experimental features section to Settings. Until then, configure the flags only in `settings.json`. Accounts v2, Alternating and Smart are all off by default. While Accounts v2 is off, disable the Alternating and Smart controls.

## Proof

Each issue runs `npm test` and `npm run typecheck`. Steps with a screen also run `npm run test:e2e`. Accounts, amounts and times in the tests are illustrative.

| Requirement | How it is shown done |
|---|---|
| R1 | The four existing tests pass unchanged with the flag off; capture of today's page |
| R2 | Service test: with the Alternating or Smart flag off, the service refuses that strategy, and Priority applies if it was the saved one |
| R3 | E2E: accounts of three providers, 4 of 8 available, same order after a pause |
| R4 | Unit test and capture of the eight states |
| R5 | E2E: a paused account gets no run, its current one finishes, resume checks again |
| R6 | E2E of the form; search for a test key in workspace and run folders |
| R7 | E2E: Sign in opens the terminal on the right folder; the other accounts stay signed in |
| R8 | E2E: rename keeps the history; remove confirms and the folder still exists |
| R9 | Service test refuses a second Grok account; capture of its row |
| R10 | E2E: Weekly opens first, 5 hours switches, and an account with no weekly limit shows one window |
| R11 | E2E: three active periods; the account row shows the period with the fewest dollars left |
| R12 | Unit test of official, estimate, unknown and outdated readings |
| R13 | One unit test per reason for exclusion |
| R14 | Unit test: A, B paused and C give A, C, A, C; Priority gives A |
| R15 | Unit test: Trabalho at 80 per hour beats Pessoal at 16; missing data follows Priority |
| R16 | Unit test: 92% and 94% with the reserve on and off, and an account with its own threshold |
| R17 | Unit test of each policy and of the spec's A, B and C example; with Smart under Subscriptions and API, a subscription and a prepaid account tied on runs in progress give the subscription |
| R18 | E2E with and without a queue; the account changes between forecast and start |
| R19 | Unit test: US$ 5 blocks at a US$ 5 minimum; a top-up releases; an unknown balance blocks |
| R20 | Unit test of day, Monday and day 1 in the workspace time zone, and of invalid amounts; changing a cap keeps the recorded spending |
| R21 | Test of a blocked call in a run and in each of the eight agent files; two concurrent runs, with two simultaneous calls each recorded once, none lost or duplicated; the limit is checked before each call, and at the cap new calls are blocked while those already started may finish above it |
| R22 | Simulated run: one account until the limit, then a switch with a summary |
| R23 | Simulated run: the fallback comes only after every account, under the same limits |
| R24 | Simulated run with a fake clock: waits of 30 minutes, 1 hour and 2 hours, then a new check |
| R25 | E2E of the run screen before and after a rename and a removal |
| R26 | Unit test of the four ends; the first is refused with no known renewal |
| R27 | Service test: refused without confirmation and under Subscriptions only; with subscriptions available, accepted after confirmation under API as reserve and under Subscriptions and API, with the minimum balance, caps and other safeguards still applied; capture of the text |
| R28 | E2E: banner in both tabs, End works, next-run card absent |
| R29 | E2E with two windows: fields disabled and the second window's change refused |
| R30 | Simulated run: waits at the limit with no fallback; the period ends with the app closed. Service test and E2E with two windows: turning Accounts v2 off is refused with the reason during exclusive use, and allowed after it is ended or expires, with the flag still on until the owner turns it off |
| R31 | E2E and screenshots on narrow web and desktop with sidebar and Oracle open. Check the main actions below 900 px of content width and after restoring space |

**Captures**

- **Screens**: Accounts, Distribution, both in exclusive use, the two expanded windows, the dialogs and the narrow window. Each one is compared with its reference image.
- **Command**: `npm run screenshot -- --view settings`, with the sample accounts in `scripts/screenshot/views/settings.js`, first added in step 8.
- **Not verified**: the capture of the new screens. This plan has no screenshots attached.

**Final simulated run**: two subscriptions, one prepaid and one postpaid account. Work goes through a switch, a wait and exclusive use, then returns to the saved rules.

## Progress

| Step | Status | Run | Commit / PR | Issue |
|---|---|---|---|---|
| 1. Flags, storage and import | not started |  |  |  |
| 2. Check what each provider really offers | not started |  |  |  |
| 3. Readings and states | not started |  |  |  |
| 4. Recorded use and limits | not started |  |  |  |
| 5. Choice with Priority | not started |  |  |  |
| 6. Runs on the new choice | not started |  |  |  |
| 7. Agents outside runs | not started |  |  |  |
| 8. Tabs and account list | not started |  |  |  |
| 9. Account actions | not started |  |  |  |
| 10. Expanded use | not started |  |  |  |
| 11. Distribution screen with Priority | not started |  |  |  |
| 12. Alternating and Smart | not started |  |  |  |
| 13. Next run | not started |  |  |  |
| 14. Account in the run screen | not started |  |  |  |
| 15. Exclusive use in the service | not started |  |  |  |
| 16. Exclusive use on screen | not started |  |  |  |
| 17. Narrow window | not started |  |  |  |
| 18. Full check and release of the switches | not started |  |  |  |
