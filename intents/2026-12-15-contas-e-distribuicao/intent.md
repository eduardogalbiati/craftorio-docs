---
item: 2026-12-15-contas-e-distribuicao
stage: intent
status: accepted
date: 2026-12-15
translation: intent.pt-BR.md
approver: Eduardo Galbiati
---

# Intent: Contas e distribuição de execuções

## Problem

The owner pays for AI subscriptions, but Craftorio only moves to another account after one hits its limit. Quota can renew unused on one account while work piles up on another.

How it works today:

- **Fixed order**: Settings › Agents & CLIs takes several Claude Code and Codex accounts. A new session always uses the first enabled account that is not at its limit.
- **Stops**: when every account of the provider is at its limit and no fallback is set, the run waits for a reset.
- **No API choice**: an account is a name and a config folder. Nothing marks it as a subscription or as paid API, or says when API may be used.
- **Mixed spending**: budgets add real API cost to the API-equivalent value of subscription use. The owner cannot cap only the money actually charged.

## Proposed outcome

The owner connects subscriptions and API accounts, and the factory picks an account of the agent's provider for each run. The owner chooses how it picks and when it may spend on API.

**Accounts**

- **One list**: every account of every provider, tied to no project. Each shows its name, logo, type, sign-in, use and how much is left of the total.
- **Managing accounts**: the owner can rename an account, or remove it after confirming. The list keeps a stable order, and priority changes only in Distribution.
- **Clear state**: the list tells apart a paused account, a lost sign-in, a used-up quota, a protected balance, a spending cap and an unavailable provider. An expired sign-in offers Sign in on the right profile.
- **Pause an account**: the factory stops picking it, and runs already on it can finish. Its settings and recorded use are kept, and a quota renewal does not undo the pause.
- **Resume an account**: only the owner does it. The app checks the sign-in, the quotas and the balance again before the account can be picked.

**How it picks (strategy)**

Every strategy picks only from eligible accounts: those that support the requested model, are signed in, available and not paused, and fit the quotas, the policy and the limits.

- **Priority**, the default: the first available account in the owner's order.
- **Alternating** (Beta): takes turns between the available accounts, run by run.
- **Smart** (Beta): balances use and favours quota close to renewal. It weighs the five-hour and weekly windows together, the remaining capacity, the configured limits, the queue and the expected use when known.
- **Smart's safeguards**: it does not sacrifice the week to use up five hours, assume a full renewal, or push API spending because a budget is about to renew. Without enough data, it follows Priority.
- **Switching threshold**: starts at 90%, adjustable for all accounts and for each one. The first applicable window to reach it guides the distribution.
- **Subscription reserve**: when no compatible subscription is below the threshold, use goes up to 100% only if the owner enabled the reserve (D4).

**When it may use API (policy)**

- **Subscriptions only**, the default on new installations: never uses API credits.
- **API as reserve**: uses API only when the usable subscriptions run out, including their reserve if the owner enabled it.
- **Subscriptions and API**: shares the work between both from the start.

**Limits per account**

- **Prepaid**: shows the balance and protects a minimum. At the minimum, new calls stop until the owner tops up or changes it.
- **Postpaid**: daily, weekly and monthly caps in US dollars, in any combination. Each expense counts in every active period, and the first cap reached blocks new calls until all of them allow it.
- **Changing a cap**: never clears what was spent. A cap set below the current spending blocks new calls.
- **At a limit**: only that account stops taking new calls. The factory looks for another eligible one, except under exclusive use (D1), and waits for a renewal if there is none.
- **General budgets**: they apply together with the limits per account, for every agent, inside and outside runs.

**What the owner sees**

- **Subscription use**: the real five-hour and weekly windows, each with its own start, end, remaining quota, tokens and models ordered by use. The current week opens first. An account with no weekly limit shows only the five hours, once that is confirmed.
- **API use**: today's tokens, dollars and share of spending per model, with the use and cap of each active period. The period with the least left in dollars comes first.
- **Real API spending**: shown apart from the estimated value of subscriptions.
- **Honest data**: official data first, then labelled estimates, then "unknown". Missing or outdated data never reads as zero or unlimited. A model's share of local tokens is not presented as provider quota, which may include use outside Craftorio.
- **The next run**: with a queue, its model, the expected account and why, checked again at the start. With no queue, no forecast is shown.
- **The account used**: each run shows which account it ran on, why it was picked, and any switch with its reason.
- **No eligible account**: the reason and the next attempt. When no renewal time is known, the owner chooses a wait of 30 minutes, 1 hour or 2 hours, and the app checks again before releasing work.

**Exclusive use (D1)**

- **One account for the whole factory**: until its five-hour window renews, for five hours, until midnight, or until the owner ends it. Other accounts are not paused.
- **Always visible**: Accounts and Distribution both show the account, the time left, the suspended strategy and how to leave. Use stays accessible.
- **Distribution is read-only**: strategy, order, threshold, reserve, API policy, minimum balances and caps cannot change, even from another open window.
- **No automatic switch**: if the account becomes unavailable, work waits. When exclusive use ends, the previous rules return and are applied to the current use.

## Affected users and systems

- **The owner**: connects accounts, then chooses the strategy, the policy and the limits.
- **Every agent that spends**: the agents of a run, and those that work outside one, such as the Oracle, the Product Owner and the Supervisor chat.
- **Settings › Agents & CLIs**: accounts, their sign-in, their order, the strategy and the policy.
- **Settings › Budget and Usage**: limits per account, and API spending apart from subscriptions.
- **Runs**: the choice of account, the move to another one, the wait for a renewal and the run's record.
- **Roadmap and Night watch**: both start runs without the owner present, so they follow the same limits.
- **Providers**: Claude Code and Codex. Grok depends on D7.

## Constraints

- **Same provider**: the factory never moves from one provider to another on its own. It chooses only between accounts of the same provider.
- **No stored credentials**: Craftorio does not store API keys or credentials. Sign-in happens in the integrated terminal, through the provider's own mechanism or an external secrets manager.
- **Isolated profiles**: each account has its own profile, and one account's sign-in never serves another.
- **Limits always win**: every strategy and policy respects each account's financial limits.
- **Calls in progress**: a limit blocks new calls, so a call already started can end slightly above it.
- **What stays**: the workflows, the human approvals, and the manual choice of provider and model for each agent.
- **Provider terms**: the owner remains responsible for following each provider's terms on using more than one account.

Assumption: the current daily, nightly and monthly budgets keep working next to the new limits per account.

Not verified: whether each provider lets the app read a prepaid balance. Subscriptions have no public usage API, according to the project's documentation (D3).

## Open questions

**D1. What does exclusive use of an account mean?**

**Recommended:** The owner ties an agent or a run to one account. At that account's limit the work waits and never moves to another, because the owner chose the account on purpose.

- Alternatives: the account is reserved for one project; the account is used by one run at a time
**Chosen:** The owner can temporarily select one account for the entire factory. Automatic distribution is suspended and its settings are read-only until the current five-hour window resets, five hours have elapsed, midnight arrives, or the owner ends exclusive use manually, depending on the selected duration. If the account reaches a limit, work waits. The saved distribution settings are restored when exclusive use ends.

**D2. Which policy applies to people who already use Craftorio?**

**Recommended:** Keep today's behaviour until the owner chooses a policy, and ask once after the update. Switching to Subscriptions only without asking could stop a setup that already relies on API.

- Alternatives: switch everyone to Subscriptions only; switch only those with no API account
**Chosen:** Build Accounts v2 as a separate module behind a feature flag. With the flag off, Craftorio retains all current behavior. With it on, the new account management and distribution features are available for use and validation. Separate feature flags control the availability of the Alternating and Intelligent strategies. Decide on the permanent migration only after the module has stabilized.

**D3. What happens when the app cannot read an account's remaining quota or balance?**

**Recommended:** Estimate it from the use recorded on this computer and label it as an estimate. For prepaid accounts, the owner enters the balance and the app subtracts what it spends. With no data at all, Smart follows the Priority order.

- Alternatives: leave accounts that cannot be read out of Smart; offer Smart only for providers that report their quota
**Chosen:** Prioritize official provider data. When unavailable, show a clearly labeled estimate based on usage recorded by Craftorio. When there is insufficient data, indicate that usage is unknown. The Intelligent strategy may fall back to Priority while preserving financial safeguards.

**D4. What do the reserve settings contain?**

**Recommended:** An ordered list of the API accounts allowed as reserve, empty until the owner fills it. They come in as soon as the compatible subscriptions run out, which avoids a stop without surprise spending.

- Alternatives: also wait a set time for a renewal before using API; ask the owner each time before using API
**Chosen:** No account will be individually classified as Primary or Reserve. Subscription reserve means the capacity remaining after the switching threshold, initially set at 90%. The user may allow usage up to 100% when all compatible subscriptions reach the threshold. The global distribution policy determines whether to use API accounts as a fallback, respecting each account's financial limits.

**D5. How long does a run stay on the account it was given?**

**Recommended:** For the whole run, one account per provider, changing only at a limit. This keeps the spending easy to follow. Outside a run, the choice is made for each new conversation.

- Alternatives: choose again for each agent session; choose again for each step
**Chosen:** Keep one account per provider throughout the run. Switch only when the account reaches its limit. If the account is exhausted mid-session, preserve context through a summary and continue on another eligible account under the distribution policy. Outside a run, choose an account for each new conversation.

**D6. Do the fallbacks to another provider that the owner already configured still apply?**

**Recommended:** Yes, as the last resort, after every eligible account of the same provider. The owner wrote that list, so the factory is not changing provider on its own.

- Alternatives: turn them off while automatic choice is on; ask the owner before each change of provider
**Chosen:** Automatic distribution stays within the same provider. Only after all eligible accounts of that provider are exhausted may Craftorio switch providers, and only through a fallback explicitly configured by the user.

**D7. Does Grok take part in this first version?**

**Recommended:** With a single account, its limits and its spending. Craftorio has no separate config folder for Grok today, so it cannot isolate two accounts.

- Alternatives: leave Grok out of the first version; hold the delivery until Grok accepts several accounts
**Chosen:** Support a single Grok account in the first version, showing its limits and usage. Defer support for multiple Grok accounts.

**D8. When a subscription reaches the switching threshold and its reserve is off, what happens to a run already in progress?**

**Recommended:** Treat the threshold as the account's limit. No new run starts on it, and a call in progress finishes. Before its next call, the run moves to another eligible account with a summary (D5), or waits if there is none.

- Alternatives: block only new runs and let the current one continue on the account up to 100%; let the current run finish its step on the account, then switch or wait
**Chosen:** Treat the threshold as the account's limit. No new run starts on it, and a call in progress finishes. Before its next call, the run moves to another eligible account with a summary (D5), or waits if there is none

**D9. Under API as reserve, when can the owner turn on exclusive use of an API account?**

**Recommended:** Only when no subscription of the same provider is usable, including its reserve if enabled, and after the owner confirms the API spending. The confirmation says that this spending continues even if a subscription renews before exclusive use ends. The minimum balance and the caps still apply, and work waits when one is reached.

- Alternatives: allow it at any time, with the same confirmation and limits; never allow it under this policy, so the owner must first change to Subscriptions and API
**Chosen:** Under API as reserve, the owner may activate exclusive use of an API account at any time after explicitly confirming the charges. The confirmation explains that API charges may continue even when subscriptions are available or renew during exclusive use. The minimum balance and spending caps remain in force.
