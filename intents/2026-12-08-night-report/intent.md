---
item: 2026-12-08-night-report
issue: "eduardogalbiati/craftorio#449"
doc_stage: intent
status: draft             # waiting for the product owner's acceptance
author: Claude (Code session), from the owner's idea on 2026-12-08
approver: Eduardo Galbiati (product owner)
date: 2026-12-08
translation: intent.pt-BR.md
stage: intent
stage_guess: false
visibility: public
kind: feature
issues:
  - eduardogalbiati/craftorio#449
prs: []
release: null
roadmap: null
state_note: "Opened by the owner on 2026-12-08 after an external user wrote, by hand, the morning report of his first night with Craftorio; problem first, the solution is for the spec."
type: feature
area: [app, engine, workflows]
package: autonomy
value: 5
effort: 4
resolves: []
related: []
---

# Intent: the morning report of a night of work

## Problem

Craftorio can now work all night: the roadmap runs, PRs merge by themselves when CI is green, and the Night watch decides what may be done without asking. What it does not do is **tell anyone, in the morning, what happened**.

On 2026-12-08 an external user ran his company's roadmap overnight for the first time. To show the result to his team and his boss he **wrote the report by hand**, pulling from three places:

- **What was delivered:** the work items closed (Jira cards in his case), each with its PR, issue, what changed and the CI result; the refactors done without a card.
- **What is still running** and **what depends on someone:** migrations to apply, PRs to rebase or redirect, issues waiting on open PRs, product decisions.
- **How much it cost:** cost of the period, tokens by kind and by model, runs, agent turns, cost per delivered item, tokens per workflow.
- **What went wrong in Craftorio itself:** the problems he reported and their state.

That report was the best artefact of the night: the owner turned it into a presentation for the user's company within the hour. But today it exists only if someone assembles it, the data is spread across the Runs, Usage, Roadmap and PRs screens and the platform, and nothing ties it to "the night" as a unit.

## Proposed outcome

- **A report per night (or per session of unattended work).** When the Night watch ends, or when the person says "I'm done for the night, give me my report" (a button, the Oracle, or the outside-control channel), Craftorio assembles the report of the runs of that period.
- **Built from what Craftorio already knows, deterministic first.** Runs and their outcomes, the issues and PRs they closed (with links), merges, CI results, gates still waiting, items that failed or were skipped and why, cost and tokens by model and by workflow, problems the supervisor escalated. A model only writes the short summary on top, following the human-writing rules (#432).
- **What depends on someone, as a checklist.** Gates waiting, PRs needing a rebase, migrations or deploy steps noted by the runs, product decisions, each with a link to act on it.
- **A Reports tab.** Every report is kept and listed (by date, project, period); it opens as a page made to be read and shared: the numbers first, then delivered work, what is running, what depends on someone, cost, problems.
- **Shareable.** Export as a document (Markdown/PDF) or a link for people who do not use Craftorio, without secrets or local paths; optionally with the external tracker's ids (Jira, GitLab) the issues came from.

## Affected users and systems

- **The person who left the factory running:** reads the report in the morning and acts on the checklist.
- **Their team and managers:** receive the shared report; they never open Craftorio.
- **App:** a Reports screen (list and report view), an entry in the Night watch end and in the Oracle; the notification at the end of the night links to the report.
- **Engine:** collecting the period's runs, issues, PRs, gates and usage (Usage already has cost by model and day); the summary step; export.

## Constraints

- **Numbers come from records, never from a model.** Every count, cost and link in the report is read from runs, the platform and Usage; the model writes words, not figures.
- **Honest about failures.** Failed and skipped items and their reasons are in the report, not only the successes.
- **No secrets or private paths** in a shared report; the person sees what will be shared before sharing.
- **Cheap.** The deterministic part costs no tokens; the summary is one short turn, with its cost shown.
- **Works without a night watch.** A report for "since this morning" or "this roadmap stage" uses the same builder.

## Open questions

1. **Period:** the Night watch window only, or any period the person picks (since the last report, a stage, a day)?
2. **External trackers:** show the Jira/GitLab ids the issues came from from the start, or later?
3. **Sharing:** a file the person sends, a public link, or both? Where is a link hosted?
4. **Cost comparison:** should the report compare the cost with a reference the person sets (e.g. the cost of a developer day)?
5. **Craftorio's own problems:** list the issues the run filed against Craftorio (as the user did by hand), or keep the report about the person's project only?
6. **Schedule:** send the report automatically at a set hour (e.g. 07:00) even if the night watch is still on?

Related: the Night watch (`fronts/ai/views/nightwatch/`), Usage, #432 (writing rules), #438 (gates), #422 / #439 (auto-merge), #144 (workflows).
