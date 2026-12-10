---
item: 2026-12-06-inbox
issue: "eduardogalbiati/craftorio#483"
doc_stage: intent
status: accepted          # by the product owner on 2026-12-06 (the direction and the mockups A, B and C)
author: Claude (Code session), from the owner's requests of 2026-12-06
approver: Eduardo Galbiati (product owner)
date: 2026-12-06
translation: intent.pt-BR.md
stage: intent            # initiative: study | intent | spec | plan | building | released
stage_guess: false
visibility: public
kind: feature
issues:
  - eduardogalbiati/craftorio#483
  - eduardogalbiati/craftorio#311
  - eduardogalbiati/craftorio#312
prs: []
release: null
roadmap: null
state_note: "intent and mockups accepted on 2026-12-06; next: the spec (with the interview of 2026-12-05-sdlc-design-flow), then the issues. #311 reshaped to follow this intent; #312 stays as filed."
type: screen
area: [app, engine, workflows]
package: planning
value: 4
effort: 4
resolves: []
related: [292]
---

# Intent: the Inbox, where work starts

## Problem

Craftorio has no good place where a piece of work begins, and it decides how much documentation that work gets in the wrong place.

- **The work model is chosen per project, once.** The wizard's step 3 saves `workModel` (light, standard, full; `packages/shared/onboarding-model.js`), and nothing in the engine reads it. What really decides is whether an intent lists the issue: then a run chains `sdlc-record` (`packages/shared/chain-model.js`, `defaultThen`). A project holds small and large work at once; one choice for all of it forces either ceremony for a typo or no structure for a new screen.
- **The documents' location is asked before anyone knows there will be documents.** The wizard's step 1 asks where the documents live (#304), even for a project that only ever uses issues.
- **The Inbox is a capture box.** Today it is a title and a text box, a list of cards and the triage actions (accept, merge, discard), plus the backlog import (`fronts/plan/views/inbox/`). It does not help decide what an idea should become, does not find what already exists, and does not remember how the owner likes to work.
- **The documentation works for intents only.** An issue-only piece of work leaves no record in the Documents screen or the portal.

## Proposed outcome

The Inbox becomes the main entry point of a project: a conversation with a documentation specialist agent that turns what the user writes into the right kind of work.

- **The path is chosen per item, not per project.** Each idea picks one of: *Just an issue* (issue, then the workflow of its type); *AI SDLC (Anthropic)*: intent, interview, spec with mockups, plan, issues, following [Anthropic's AI-native SDLC playbook](https://claude.com/resources/articles/the-ai-native-sdlc-playbook); *Add to an initiative*; *Spec-driven (SDD)*, shown disabled, "Not ready yet" (the owner has not decided to build it).
- **A recommendation, from an agent with persistent memory.** The documentation specialist reads the idea, the code and the project's items, gives each idea its type, complexity, areas and whether it touches a screen, finds duplicates, and recommends a path with its reason. No fixed rules: it learns the owner's preferences from their choices ("new screens start with an intent", "bugs go straight to fix"), shows them, and lets the owner correct or forget any line.
- **Multiple-choice questions, as in Claude.** The agent asks one question at a time with options, a recommended one, a free "something else" field, keys 1/2/3 and Esc to skip. Nothing is created until the owner picks an option; "Keep as idea" leaves it undecided.
- **One conversation per idea, not one endless thread.** The composer always starts a fresh conversation; a message with two ideas becomes two. A decided conversation leaves the Inbox and lives in the item it became (the issue or the intent), so the Inbox holds only what is open. The agent carries memory between conversations, not their transcripts.
- **A side panel of fixed size.** An icon bar switches the panel between Conversations, What I remember, Initiatives and the Inbox settings. Conversations shows everything waiting on the owner, the last 5 ideas and the last 7 decisions; "All conversations and items" opens a drawer with search, filters and the history grouped by initiative, or by area label for issue-only work.
- **The documents' location is asked when it is first needed.** The first time an intent is started on a project, the agent asks where its documents live; the wizard's step 1 no longer asks.
- **Documentation for both paths.** An issue-only item records its runs as comments on the issue and reaches Released with its release; an intent records in the documents' location as today. The Documents screen and the portal show both with the same stages.

### Mockups (accepted by the owner on 2026-12-06)

**A · The entry.** The user writes; the agent splits the message into ideas, points to an existing issue for one and asks how to start the other.

![Inbox entry](images/inbox-a-entry.png)

**B · The interview of the intent path.** One question at a time, multiple choice here; the intent's draft writes itself on the right.

![Inbox interview](images/inbox-b-interview.png)

**C · The history drawer.** Every conversation of the project, searchable, grouped by initiative or by area.

![Inbox history](images/inbox-c-history.png)

## Affected users and systems

- **Users:** everyone who adds work to a project: the owner first, later a team.
- **Screens:** the Inbox (`fronts/plan/views/inbox/`), the wizard's steps 1 and 3 and Project Settings (the work model and the documents' location), the Documents screen and the portal (issue-only items).
- **Engine:** a documentation specialist agent with a per-project memory; the chain after a Code & Build run (`sdlc-record`) and after a release (`sdlc-release`, #312); the run record on an issue; the triage (`complexity:n`, `impact:n`, `area:*`, #277).
- **Related initiatives:** [2026-12-05-sdlc-design-flow](../2026-12-05-sdlc-design-flow/intent.md) covers what follows the choice of an intent (interview, spec, mockups, prototype, issues); this intent covers what comes before it.

## Constraints

- **Decisions of the owner (2026-12-06):** the Inbox is per project; the recommendation comes from a documentation specialist agent with persistent memory, not from rules; the project's preferences are recorded; the paths are named Just an issue, AI SDLC (Anthropic) with a small link to the playbook, and SDD disabled with "Not ready yet".
- **Nothing is created without a choice:** no issue, intent or comment before the owner picks an option.
- **The memory is visible and editable:** every remembered preference can be corrected or forgotten.
- **Existing projects keep working:** a saved `workModel` is read as the project's preferred path; the backlog import and the current Inbox cards carry over as ideas.
- **Cost is shown:** the agent runs on each message; its model and the cost per conversation follow Settings › Agents and are visible.
- **i18n:** the screen in English and pt-BR; documents in English with the pt-BR translation.

## Open questions

1. **The interview's place.** Mockup B interviews before the intent is written; the design flow's D1 puts the interview in write-doc's spec stage. One interview that starts in the Inbox and continues into the spec, or two?
2. **Events in the Inbox.** Only what the user writes, or also what comes from outside (a gate waiting, a failed run, a review comment)?
3. **The memory's home.** Per project in the workspace, in the documents' location, or both (a readable file the owner can edit by hand)?
4. **Issue-only records.** A comment per run on the issue may be noisy for long issues; one comment updated in place instead?
5. **SDD.** Kept as a disabled option until the owner decides; what would make it worth building (a spec → tasks path lighter than AI SDLC)?
