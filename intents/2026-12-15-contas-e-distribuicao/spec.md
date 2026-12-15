---
item: 2026-12-15-contas-e-distribuicao
stage: spec
status: signed off
date: 2026-12-15
translation: spec.pt-BR.md
approver: Eduardo Galbiati
---

# Spec: Contas e distribuição de execuções

## Requirements

File names in brackets are the visual references attached to the item. Their names, amounts and times are illustrative. Where a reference differs from the signed intent, the intent wins.

**Rollout**

**R1. With the Accounts v2 flag off, Craftorio behaves as it does today.** The existing tests `provider-accounts-312`, `accounts-out-restart-651`, `quota-wait-one-account-584` and `agent-providers.feature` pass unchanged, and Settings › Agents & CLIs shows today's page.

**R2. Three flags control the feature: Accounts v2, Alternating and Smart.** With a strategy's flag off, the screen does not offer it and the service refuses it. If it was the saved strategy, Priority applies. A new configuration starts with Priority and Subscriptions only.

**Accounts**

**R3. One list shows every account of every provider, tied to no project.** Each row shows name, logo, type, state, use and what is left. The header counts the available accounts, as in "4 of 8 available". Pausing or using an account does not reorder the list. [Normal-contas-desktop.png]

**R4. Each row shows one clear state.** Tests cover Connected, Paused, Session expired, Limit reached, Cap reached, Protected balance, Provider unavailable and Exclusive use. The state is always written out, never shown by colour alone. [Normal-contas-desktop.png, Exclusiva-contas-desktop.png]

**R5. The owner can pause and resume an account.** A paused account gets no new run, its current runs can finish, and a renewal does not resume it. Resume checks sign-in, quota and balance before the account can be picked. [Normal-contas-desktop.png, Ciclos-semana.png]

**R6. The owner can add an account without giving Craftorio a credential.** The form asks for provider, connection type and name, plus billing type and limits for an API account. The API key field in the reference is replaced by sign-in in the integrated terminal. [Ciclos-cadastro.png]

**R7. Sign in opens the integrated terminal on that account's own profile.** An expired account shows Sign in instead of Pause. Signing in to one account leaves the sign-in state of the others unchanged. [Normal-contas-desktop.png]

**R8. The account menu offers Use only this account, Rename and Remove.** Renaming keeps the history. Removing asks for confirmation and never deletes the profile folder. [Exclusiva-menu.png]

Assumption: Remove is refused while a run or exclusive use is on the account.

**R9. Grok appears as a single account.** Its limits and use are shown, and the service refuses a second Grok account.

**Use**

**R10. An expanded subscription shows its real windows.** Weekly opens first, and a control switches to 5 hours. Each window shows start, end, quota left, total tokens and models from most to least used. An account confirmed to have no weekly limit shows only 5 hours. [Normal-contas-desktop.png, Ciclos-semana.png, Ciclos-5h.png]

**R11. An expanded API account shows real spending.** It shows each active period's use and cap, then today's tokens, dollars and share of spending per model. The row shows the period with the fewest dollars left, which may not be the daily one. [Normal-contas-desktop.png]

**R12. Every figure says where it comes from.** Official data comes first, then a labelled estimate, then "unknown". Missing or outdated data never reads as zero or unlimited. Local token shares are not presented as provider quota. [Ciclos-semana.png, Ciclos-5h.png]

**Distribution**

**R13. Every strategy picks only from eligible accounts.** An account is excluded when it is paused, signed out, unavailable, known not to support the model, or blocked by quota, policy or a limit. Each reason has a test.

**R14. Priority and Alternating follow the owner's order.** Priority takes the first eligible account. Alternating (Beta) takes the next eligible one after the last used, run by run. With accounts A, B and C and B paused, four runs go to A, C, A, C. [Normal-distribuicao-desktop.png]

**R15. Smart (Beta) favours quota close to renewal without sacrificing the week.** With the reference's figures, it picks Trabalho over Pessoal and says why. Without enough data it follows Priority. Under Subscriptions and API, prepaid accounts take part from the start and postpaid ones are the last resort (R17). The badge reads Beta, not "Recommended" as in the reference. [Normal-distribuicao-desktop.png]

**R16. The switching threshold starts at 90% and can be set for all accounts or for one.** The first window to reach it counts. A first pass picks only subscriptions below their threshold, their own or the global one, in every window that applies. [Normal-distribuicao-desktop.png]

If no compatible, usable subscription is below its threshold and the reserve is on, a second pass accepts those below 100% in every window. All other blocks still apply. With the reserve off, the threshold is the limit. In exclusive use, only the chosen account is considered.

Example: the only two usable subscriptions are at 92% and 94%, with a 90% threshold. With the reserve on, both can be picked, with 8 and 6 points left. With it off, neither can.

**R17. One policy decides when API may be used.** Subscriptions only never picks an API account. In automatic distribution, API as reserve picks one only after the compatible subscriptions and their enabled reserve run out. Subscriptions and API uses both from the start. With Smart, this second group starts with prepaid accounts only. A postpaid account is picked only when no subscription, enabled reserve included, and no prepaid account is eligible. Exclusive use, which the owner turns on by hand, follows R27. [Normal-distribuicao-desktop.png]

**R18. With work in the queue, Distribution shows the next run.** It shows the model, the expected account and the reason, and the choice is checked again at the start. With no queue, the card is absent. [Normal-distribuicao-desktop.png]

**Limits**

**R19. A prepaid account shows its balance and protects a minimum.** With a US$ 5 minimum, a balance of US$ 5 blocks new calls. They resume after a top-up or a lower minimum. [Normal-contas-desktop.png, Normal-distribuicao-desktop.png]

An account with no known balance stays visible but gets no new call. It needs an official balance or one the owner enters with Update balance. The app then checks the minimum and every other condition before releasing it, in exclusive use too.

A balance entered by the owner is labelled as an estimate, and each later call is subtracted from it.

**R20. A postpaid account needs at least one daily, weekly or monthly cap.** Each expense counts in every active period. The daily cap renews every day, the weekly on Monday and the monthly on day 1, at midnight. Changing a cap never clears spending. [Ciclos-cadastro.png, Ciclos-editar.png]

Invalid amounts are refused before saving: empty with no other cap, negative, zero or not a number.

**R21. Limits are checked before every new call, inside and outside runs.** The account's limits and the general budgets both apply. A call already started may finish above the limit. Tests cover a run, the Oracle, the Product Owner and the Supervisor chat.

**Runs**

**R22. A run keeps one account per provider and switches only at a limit.** The current call finishes, then the next one continues on another eligible account with a summary. Outside a run, each new conversation picks its account.

**R23. Another provider is used only through a fallback the owner configured.** It is tried after every eligible account of the first provider is exhausted. The fallback provider's accounts follow the same policy and limits.

**R24. With no eligible account, work waits and says why.** It shows the reason and the next attempt. With no known renewal time, the owner's wait of 30 minutes, 1 hour or 2 hours applies, and the app checks again before releasing work. [Normal-contas-desktop.png]

**R25. Each run shows the account it used.** It shows why the account was picked and every switch with its reason. The record stays readable after the account is renamed or removed. No reference covers this screen.

**Exclusive use**

**R26. The owner can use one account for the whole factory for a chosen time.** The options are until the 5-hour window renews, for the next 5 hours, until midnight, or until turned off. Each shows its end. The first needs a known renewal time. [Exclusiva-menu.png, Exclusiva-duracao.png]

Assumption: the dialog opens on "for the next 5 hours", as in the reference. A paused or signed-out account cannot be chosen.

**R27. Exclusive use of an API account needs explicit confirmation of the charges.** With it, the owner can choose an eligible API account at any time under API as reserve or Subscriptions and API, even with subscriptions available. Subscriptions only forbids it. The text says charges may continue even when subscriptions are available or renew. The service refuses activation without that confirmation or under Subscriptions only. The minimum balance, the caps and the other safeguards still apply. No reference covers this step.

**R28. Accounts and Distribution both show that exclusive use is on.** A banner shows the account, the end, the suspended strategy and Return to distribution. The row offers End, and use stays accessible. The next-run card is absent. [Exclusiva-contas-desktop.png, Exclusiva-distribuicao-desktop.png]

**R29. Distribution is read-only during exclusive use.** Strategy, order, threshold, reserve, API policy, minimum balances and caps are visibly disabled, although the reference draws some as editable. The service also refuses these changes from another window. [Exclusiva-distribuicao-desktop.png]

**R30. Exclusive use never switches account on its own.** At a limit, work waits and no fallback is used. At the end, the saved rules return and apply to current use, even if the app was closed when the time ran out. The other accounts are never paused by it. [Exclusiva-duracao.png]

**Narrow window**

**R31. In a narrow window, the same data and actions remain available.** Each account becomes a stacked card. Accounts and Distribution stay visible as tabs, and the others move under More. [Exclusiva-menu.png]

## Design

Accounts v2 is a separate module with its own data. Today's path stays in place and runs when the flag is off.

**Modules**

- **Domain**: `packages/engine/domains/accounts/` holds the configuration, the recorded use, the limits and the choice of account.
- **Service**: a new area and its channels under `packages/engine/service/`, added to `packages/contract/contract.json`.
- **Runs**: `packages/engine/engine/run/accounts.js` keeps its current logic and calls the new module when the flag is on.
- **Agents outside runs**: the Oracle, Product Owner, Supervisor and refactor analysis call `runTurn` with no account today. They will ask the same module for one.
- **Screens**: new views in `packages/ui-kit/views/settings/`, with every text in the `en` and `pt-BR` catalogs.

**Screens**

With the flag on, the page is called Agents and accounts and has five tabs. Tools, Fallbacks and Model limits hold today's sections without changing them.

**Data**

Everything lives in `<workspace>/accounts/`, with no credential in any file:

- **`config.json`**: accounts, order, strategy, threshold, reserve, policy, limits, exclusive use and a revision number.
- **`ledger.jsonl`**: one line per call, with account id, model, tokens, dollars, source of the cost and run.
- **`state.json`**: each account's last reading, its time and source, and when a blocked account returns.

The three flags go in `settings.json`. They must be declared in `DEFAULT_SETTINGS`, because `writeSettings` drops unknown keys.

**Contracts**

- **Choice**: one function receives provider, model, run and time. It returns an account with its reason, or a wait with its reason and next attempt. The forecast and the real start both use it.
- **Reading**: each reading carries its value, source (`official`, `estimate` or `unknown`), time and window start and end.
- **Writing**: each change sends the revision it was based on. The service refuses an outdated one, and refuses Distribution changes during exclusive use.
- **Events**: `agent.account_switch` and `run.waiting_credits` keep their fields. Account id and reason are added.

**Where the data comes from**

- **Codex**: its local logs carry the windows, percentage used and renewal time. Today's reader, `local-usage.js`, scans only the default folder, so it must also read each account's folder.
- **Claude Code**: the app reads the reset time from the limit message. No reading of the used percentage was found in the code, so that figure depends on D4.
- **Cost**: Claude Code and Grok report it. Codex does not, so it needs a price per model (D6).

**How Smart decides**

1. It keeps only eligible subscriptions below their threshold in every window that applies. If there is none and the reserve is on, it checks again and keeps those below 100% in every window (R16).
2. For each one, it divides the quota left up to the limit of the current pass, the threshold or 100%, by the hours until renewal. It uses the weekly window, or the 5-hour one when there is no weekly limit.
3. It subtracts the expected use of the queue and of runs in progress, when known.
4. The highest result wins, and a tie follows the owner's order.

In the reference, Trabalho has 20 points left and renews in 15 minutes: 80 per hour. Pessoal has 52 points and about 3 h 10 min: 16 per hour.

Enough data means every eligible subscription has an official or estimated reading, with its renewal time, for each window. Otherwise that choice follows Priority.

Under Subscriptions and API, the choice has two more steps:

1. The subscription picked above competes with every eligible prepaid account. The one with the fewest runs in progress wins. If the number of runs in progress is tied, the subscription wins. Ties between prepaid accounts follow the owner’s order. Dollars are never compared with quota percentages.
2. If no subscription and no prepaid account is eligible, it picks an eligible postpaid account, in the owner's order. If there is none, work waits (R24).

An API account is eligible only with a compatible model, a known price (D6) and free limits. A prepaid one also needs a known balance above its minimum (R19). Without enough data, Priority applies among subscriptions and prepaid accounts, and postpaid ones still come last.

Example, with three accounts that support the model: subscription A has one run in progress, prepaid B has none, and postpaid C is within its caps.

- **With B available**: B gets the run. If A had no run in progress either, A would win the tie as a subscription.
- **With B at its minimum balance**: A gets the run, and C is not used.
- **With A and B both blocked**: C gets the run. If C has reached a cap, work waits.

**Choices that are hard to reverse**

- **Stable account id**: names can change, while today's records identify an account by its name.
- **Separate configuration**: turning the flag on copies today's accounts. Turning it off returns to the original list, untouched.
- **Recorded use starts with the flag**: older runs have no account type, so they are not turned into API spending.

## Areas of concern

- **Charges on the wrong account**: an account marked as a subscription may be signed in with paid API. Mitigation: show the sign-in method when the provider reports it, and otherwise say the type was declared by the owner.
- **Several calls at once**: each call in progress can pass the cap a little, so concurrent runs add up. Mitigation: check just before each call, record the cost as it ends, and test two concurrent runs.
- **Codex cost**: without a price, a dollar cap cannot work. Mitigation: D6.
- **Credentials**: the API key field in `Ciclos-cadastro.png` conflicts with the intent. Mitigation: no field, no channel that accepts a key, and a test that searches the workspace and run folders for a test key.
- **API sign-in**: today the app offers each CLI's normal sign-in command. Not verified: whether it covers API accounts for each provider. Mitigation: test it per provider before offering that type.
- **Isolation on macOS**: the code notes that Claude's Keychain is not separate per folder. Mitigation: test two accounts on macOS before allowing several there.
- **Existing contract**: today a run that is out of credits, with no return time, fails (`quota-wait-one-account-584`). R24 makes it wait. Mitigation: the exception applies only with the flag on and needs sign-off in D7.
- **Two processes writing**: the app and the command line can run together. Mitigation: write files atomically, check the revision and test simultaneous changes.
- **Expired sign-in**: today's check for Claude looks at the saved sign-in and may miss one the provider refuses. Mitigation: each adapter also recognises the provider's sign-in error.
- **Reference files**: the ten images are attached to the item and are not in the repository. Mitigation: commit them beside this spec before development starts.

## Open questions

The numbers below belong to this spec. Decisions of the intent are cited as "intent D1".

**D1. During exclusive use, what happens to agents that use another provider?**

**Recommended:** They wait, and the dialog lists the affected agents before activation. The intent selects one account for the entire factory and forbids changing provider automatically.

- Alternatives: they continue on their own provider's accounts; activation is refused while such agents have work
**Chosen:** They wait, and the dialog lists the affected agents before activation. The intent selects one account for the entire factory and forbids changing provider automatically

**D2. What happens to runs already in progress when exclusive use starts?**

**Recommended:** They finish on their current account, and new runs use the chosen one. This keeps one account per run (intent D5). If they reach a limit, they move only to the exclusive account, or wait.

- Alternatives: move them to the chosen account before their next call; make them wait until exclusive use ends
**Chosen:** They finish on their current account, and new runs use the chosen one. This keeps one account per run (intent D5). If they reach a limit, they move only to the exclusive account, or wait

**D3. Does the switching threshold stop a subscription under exclusive use?**

**Recommended:** It follows the saved reserve setting. With the reserve on, use goes up to 100%. With it off, work waits at the threshold (intent D8).

- Alternatives: always go up to 100%; always stop at the threshold
**Chosen:** It follows the saved reserve setting. With the reserve on, use goes up to 100%. With it off, work waits at the threshold (intent D8)

**D4. How is the percentage estimated when the provider does not report it?**

**Recommended:** Use the tokens recorded in the last window that reached the limit as the estimated total. Until that happens once, show the tokens and "unknown", and let the provider's limit message stop the account.

- Alternatives: the owner enters an estimated total for each account; show only tokens, with no percentage
**Chosen:** When the provider does not report a percentage, use the tokens recorded in the last comparable window that reached its limit as the reference. Clearly label the percentage as an estimate. Until there is enough history, show only the tokens consumed and mark capacity as unknown. Honor the provider’s limit notification.

**D5. How does Smart share work between subscriptions and API?**

**Recommended:** Under Subscriptions and API, alternate runs between the two groups. Inside each group, pick the best subscription by the Smart rule, or the API account with the largest share of its limit free. This spends on API from the start, as the policy says.

- Alternatives: prefer subscriptions and use API only when they are falling behind the queue; let the owner set a percentage for API
**Chosen:** In automatic distribution, with the Smart strategy and the Subscriptions and API policy, eligible subscriptions and prepaid API accounts participate together from the start. A prepaid account must have a known balance above its protected minimum. Postpaid accounts are the last resort, used only when no subscription, enabled reserve included, and no prepaid account is eligible. Limits, known prices and model compatibility always apply, and work waits when no account is eligible. There is no mandatory alternation or fixed percentage, and dollars are not compared with quota percentages.Between the selected subscription and prepaid accounts, the account with the fewest runs in progress wins. If the number of runs in progress is tied, the subscription wins. Ties between prepaid accounts follow the owner’s order.

**D6. Can an API account be used when the cost of a model is unknown?**

**Recommended:** No. The account is not eligible for that model until the owner sets a price, because the cap could not be enforced.

- Alternatives: allow it with a token cap; allow it after the owner accepts the risk
**Chosen:** The API account is ineligible for that model until its price is known and spending limits can be enforced.

**D7. With the flag on, should a run that is out of credits wait instead of failing?**

**Recommended:** Yes. It waits and checks again at the owner's interval, as the intent asks. With the flag off, it still fails as it does today.

- Alternatives: keep failing in both cases; wait only during exclusive use
**Chosen:** Yes. It waits and checks again at the owner's interval, as the intent asks. With the flag off, it still fails as it does today

**D8. Which time zone do caps and midnight use?**

**Recommended:** The workspace time zone already in Settings, which the current budgets use, with its name on screen. For São Paulo it matches the Brasília time in the references.

- Alternatives: always Brasília; the computer's time zone
**Chosen:** The workspace time zone already in Settings, which the current budgets use, with its name on screen. For São Paulo it matches the Brasília time in the references

**D9. How does the owner update a prepaid balance the app cannot read?**

**Recommended:** With an Update balance action in the expanded account, available during exclusive use too. It changes the recorded balance, not the protected minimum. The app then subtracts each call and labels the result as an estimate.

- Alternatives: place it in the account menu; accept only providers that report the balance
**Chosen:** When the provider does not report a prepaid balance, show Update balance in the expanded account, including during exclusive use. The action updates only the recorded balance. The protected minimum remains locked during exclusive use. Deduct the cost of each subsequent call and label the resulting balance as an estimate.

**D10. Which values can the owner choose for the threshold and the minimum balance?**

**Recommended:** Threshold from 50% to 95%, in steps of 5. Minimum balance: any amount from zero, entered by the owner. The references show only 90% and US$ 5.

- Alternatives: any whole percentage from 1 to 99; a short fixed list for both
**Chosen:** The switching threshold defaults to 90% and can be set from 50% to 95% in increments of 5 percentage points. The owner can enter any minimum balance in US dollars from zero upward.

**D11. How does the owner change the Priority order, and for which accounts?**

**Recommended:** By dragging the rows under Limits per account, with Move up and Move down for the keyboard. The list shows every account, including paused and expired ones, so their order and limits can be prepared. The reference omits those.

- Alternatives: a separate ordering dialog; list only the accounts that can be used now
**Chosen:** In Distribution, allow reordering only when Priority is selected and exclusive use is inactive. In Limits per account, let the owner drag and drop rows or use Move up and Move down with the keyboard. Show all accounts, including paused accounts and those with expired sign-ins, so the owner can prepare their priority and limits without making them eligible. Keep the Accounts list order unchanged.

**D12. How do accounts already registered get their type when the flag is turned on?**

**Recommended:** The owner confirms Subscription or API for each one. An unconfirmed account is listed but not picked, which avoids unexpected charges.

- Alternatives: treat all as subscriptions; detect the type and ask only when unsure
**Chosen:** When Accounts v2 is enabled, automatically identify each existing account as a subscription or API account only if the provider supplies reliable evidence of its type. Ask the owner to confirm only when the type is uncertain. Keep unconfirmed accounts visible but exclude them from distribution until confirmed to prevent unintended API charges.

**D13. Can an API account have exclusive use under the other two policies?**

**Recommended:** Not under Subscriptions only, which never uses API credits. Under Subscriptions and API, yes, with the same confirmation as intent D9.

- Alternatives: allow it under every policy with the confirmation; skip the confirmation under Subscriptions and API
**Chosen:** Not under Subscriptions only, which never uses API credits. Under Subscriptions and API, yes, with the same confirmation as intent D9
