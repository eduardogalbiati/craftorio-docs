---
item: 2026-12-15-contas-e-distribuicao
stage: intent
status: draft
date: 2026-12-15
translation: intent.pt-BR.md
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

**How it picks (strategy)**

- **Priority**, the default: the first available account in the owner's order.
- **Alternating** (Beta): takes turns between the available accounts, run by run.
- **Smart** (Beta): balances use and favours quota close to renewal. It considers the five-hour and weekly windows, the remaining capacity and the configured limits.

**When it may use API (policy)**

- **Subscriptions only**, the default on new installations: never uses API credits.
- **API as reserve**: uses API when the compatible subscriptions run out, following the reserve settings.
- **Subscriptions and API**: shares the work between both from the start.

**What the owner sees**

- **Limits per account**: a minimum balance for prepaid accounts; daily, weekly and monthly caps for postpaid ones.
- **At a limit**: only that account stops taking new calls. The factory looks for another eligible one, except under exclusive use (D1), and waits for a renewal if there is none.
- **Pause an account**: the factory stops picking it, and runs already on it can finish. Its settings and recorded use are kept, and a quota renewal does not undo the pause.
- **Resume an account**: only the owner does it. The app checks the sign-in, the quotas and the balance again before the account can be picked.
- **Real API spending**: shown apart from the estimated value of subscriptions.
- **The account used**: each run shows which account it ran on and why it was picked.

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
