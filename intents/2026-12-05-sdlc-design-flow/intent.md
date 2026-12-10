---
item: 2026-12-05-sdlc-design-flow
issue: "eduardogalbiati/craftorio#292"
doc_stage: plan
status: accepted          # by the product owner on 2026-12-05 (his decisions on the epic #292)
author: Claude (Code session), from the owner's requests of 2026-12-05
approver: Eduardo Galbiati (product owner)
date: 2026-12-05
translation: intent.pt-BR.md
stage: building        # initiative: study | intent | spec | plan | building | released
stage_guess: false
visibility: public
kind: feature
issues:
  - eduardogalbiati/craftorio#292
  - eduardogalbiati/craftorio#293
  - eduardogalbiati/craftorio#294
  - eduardogalbiati/craftorio#295
  - eduardogalbiati/craftorio#296
  - eduardogalbiati/craftorio#297
  - eduardogalbiati/craftorio#298
prs: []
release: null
roadmap: null
state_note: "Built in part through other issues, shipped in v1.9.0 and v1.10.0: the intent interview (#333), freezing and linking a mockup to a spec screen (#346), mockups read from the documents' location (#303, #308) and frozen frames reviewed side by side (#361), plan sign-off (#331, #376). Not built: the spec interview and its checklist (R1–R2), the spec proposing mockups (#334), the run's mockup input (#349), the coded prototype (#296), readiness (#298), the written flow (#297). Next on the owner's plan (2026-12-10): the spec interview (#293), waiting for design; #296–#298 are not scheduled. The spec stays a draft; Q1/D5 still open. See Delivered through."
type: feature
area: [workflows, app]
package: planning
value: 4
effort: 4
resolves: []
related: []
---

# Intent: the SDLC design flow

## Problem

Between an idea and the issues the runs build, three things leak:

- **Specs miss requirements nobody asked about.** The workflows-by-intent spec (2026-12-05) was signed off without the per-project settings of the workflows; neither the owner nor the writing session thought of them until later (its R14). Nothing interviews the owner about the usual blind spots.
- **Mockups are not connected.** The Mockups tool keeps its screens in `<workspace>/mockups/<project>/`, linked neither to the spec nor to the issue. The spec's mockups are read only from `docs/work/<item>/`, which is no longer where Craftorio's documents live (craftorio-docs `intents/`). A frozen mockup reaches a run only when the run is started from the editor.
- **No navigable step before the real implementation.** On 2026-12-04 three ad hoc sessions built the new Runs, Releases and Settings screens as LAB views on mock data first, navigable in the real app, then backed them by the engine. It worked well, but nothing in Craftorio makes it a step, and an imported project usually has no developer mode or place for such views.

## Proposed outcome

- **The spec interviews the owner** (grill-me style, as Anthropic's best practices recommend: AskUserQuestion about implementation, UI/UX, edge cases and tradeoffs) over a checklist of blind spots, before sign-off.
- **The spec proposes mockups** for the screens it adds or changes and makes them in the Mockups tool; the frozen versions are linked in the spec and reach the issue and its run by themselves.
- **From the frozen mockup straight to a coded prototype** (decided by the owner on 2026-12-05): the screen built in the product's code on mock data, navigable in developer mode, approved before the backend. No separate clickable-prototype stage: code is cheap now.
- **Imported projects are checked for readiness** (developer mode, a place for LAB entries, mock data, a dev server); Craftorio suggests the development they need, and the steps that need it are shown unavailable with the reason until then.

## Affected users and systems

- The owner and any Craftorio user writing specs and reviewing screens.
- write-doc (the spec stage), the Mockups tool, the Product Owner (issues from a spec), feature runs (the `mockup` input), the project analysis on import.
- Imported projects' code (the readiness development).

## Constraints

- The interview never blocks a spec the owner wants to sign off.
- Prototypes are visible only in the project's developer mode.
- Nothing is added to an imported project's code without an issue the owner accepts.

## Open questions

- **Q1.** Where the prototypes appear in an imported project's app: a "Labs" menu entry with sub-items, their own menu items marked LAB, or a "Labs" variant inside the screen itself (possibly chosen per repository).
- **Q2.** Which kinds of work need a prototype by default (a new screen yes; a settings row no?).

## Delivered through

As of 2026-12-08 (merged to main, not in a release yet; the latest tag is v1.9.0). None of this epic's issues is closed: the parts below were built through other issues.

| Part of the outcome | Delivered by | Still missing |
|---|---|---|
| The interview (R1) | #333, an optional interview when an intent starts, one question per card | The spec stage's interview and the blind-spot checklist (R2), #293 |
| Mockups made and linked (R3, R4) | #343–#345, #360 (the Mockups screen); #346 (freeze without issues, link a mockup to a spec screen) | The spec proposing its mockups and the frozen export in the item's folder, #294, #334 |
| Mockups reach the run (R5) | #302–#305, #308 (mockups read from the documents' location); #361 (an issue's frozen frames reviewed side by side) | The roadmap filling feature's `mockup` input and the version recorded, #295, #349 |
| Plan sign-off | #331, #376 | — |
| Coded prototype (R6), readiness (R7), the written flow (R8) | — | #296, #298, #297 |
