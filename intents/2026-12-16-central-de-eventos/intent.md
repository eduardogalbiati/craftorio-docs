---
item: 2026-12-16-central-de-eventos
stage: intent
status: accepted
date: 2026-12-16
translation: intent.pt-BR.md
approver: Eduardo Galbiati
---

# Intent: Central de eventos e supervisão do Oráculo em modo Shadow

## Problem

The factory can stop without the owner knowing when or why, unless somebody is watching. The Oracle cannot help: it only receives events that belong to a run.

Two cases from 2026-12-16 show the gap:

- **Before a run exists (#951)**: at about 07:30, the Roadmap items #904 and #905 failed during refinement. The Oracle said nothing, and an agent outside the product noticed.
- **Inside a run (#967)**: the review returned the work three times for the same missing test, which needed real data from #912 and #913. The run ended as failed.

In the #967 run, about US$ 1.23 of the US$ 3.43 total was spent after the first return. A review return does not wake the Oracle today, so nobody knows if its advice would have helped.

Failed project imports have the same limit. A failed clone or dependency install stays in that project's onboarding and never reaches the Oracle.

## Proposed outcome

The owner can see when and why the factory stopped, and can compare what the Oracle would have advised with what really happened.

**Delivery order**

1. **Roadmap errors**: refinement failures and items that cannot start, as #951 defines them.
2. **First review return**: the first one of each real run, analysed once.
3. **Project imports, in a later stage**: failed clones and failed dependency installs use the same hub.

**What the owner can check**

- **Every stop has a record**: time, project, cause and evidence, even when no run exists.
- **Normal waits stay quiet**: waits for a slot, memory, shared files or budget enter the history with no alert and no model call.
- **The opinion comes first**: the Oracle's Shadow opinion is saved before the outcome is known. A late opinion does not count as a comparison.
- **The comparison comes after**: for a review return, the opinion appears only beside the real result.
- **The app records the result**: it compares the two, and the owner can correct it or mark the case inconclusive.
- **Agreement is not proof**: the comparison shows "agreed" separately from "was right".

After 20 comparisons with a real result, the owner evaluates the Oracle's advice. Inconclusive cases do not count. Reaching 20 grants the Oracle no new permission.

**Assumption:** for Roadmap errors, the advice #951 shows at once is also the opinion compared later. This keeps one paid analysis per error.

## Affected users and systems

- **The owner**: stops depending on somebody watching, and corrects comparisons when needed.
- **The Oracle**: receives events with or without a run, and records opinions.
- **Roadmap**: shows the error, its cause and the next step on the item, as #951 defines.
- **Oracle's panel**: shows the stops, the quiet history and the comparisons.
- **Issue refinement and Roadmap dispatch**: report their failures to the hub.
- **Code review in runs**: reports its first return; the run goes on as today.
- **Project import**: connected in the later stage.

## Constraints

**The Shadow opinion only observes**

- It never acts, blocks a run, answers a question or changes the queue.
- It never holds up the event it is about. The run or the Roadmap does not wait for it.

**Records**

- Detection uses fixed rules, with no model deciding what is an event.
- Each project's records stay separate from the others.
- Evidence contains no tokens, passwords or other secrets.
- With the Oracle unavailable or out of budget, the event is still recorded, with the reason there is no opinion.

**No duplicate alerts or costs**

- A repeated error stays one record with a count and one analysis, as #951 defines.
- While the automatic correction of #956 runs, the Oracle makes no second paid call.
- The notices of #951 stay. The hub adds no entry to the notification bell and no new screen.
- Simulated runs call no real model.

**Limits with other work**

- The owner's decisions in #951 stay as they are.
- Watching the engine itself and acting by day belong to `2026-12-11-oracle-day-watch`.
- More autonomy for the Oracle belongs to #731.

## Open questions

**D1. Do Roadmap errors count towards the 20 comparisons, if the owner sees the advice before deciding?**

**Recommended:** Yes, with the results shown separately for Roadmap errors and review returns. Seeing the advice can influence the owner's choice, so the two groups should not be mixed.

- Alternatives: count only review returns; require 20 comparisons from each source
**Chosen:** count only review returns

**D2. How long does the history stay?**

**Recommended:** Normal waits follow the retention period already set for notifications. Failures, opinions and comparisons stay at least until the evaluation, so no evidence is lost before it.

- Alternatives: keep everything with no limit; use the notification period for everything
**Chosen:** Normal waits follow the retention period already set for notifications. Failures, opinions and comparisons stay at least until the evaluation, so no evidence is lost before it
