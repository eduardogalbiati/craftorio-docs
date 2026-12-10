---
item: 2026-12-06-documents-screens
issue: "eduardogalbiati/craftorio#260"
doc_stage: intent
status: accepted          # by the product owner on 2026-12-06 (the Documents list design and the editor's model C)
author: Claude (Code session), from the owner's demo rehearsal of 2026-12-06
approver: Eduardo Galbiati (product owner)
date: 2026-12-06
translation: intent.pt-BR.md
stage: building          # initiative: study | intent | spec | plan | building | released
stage_guess: false
visibility: public
kind: feature
issues:
  - eduardogalbiati/craftorio#260
  - eduardogalbiati/craftorio#319
  - eduardogalbiati/craftorio#320
  - eduardogalbiati/craftorio#321
  - eduardogalbiati/craftorio#322
  - eduardogalbiati/craftorio#325
  - eduardogalbiati/craftorio#326
  - eduardogalbiati/craftorio#327
  - eduardogalbiati/craftorio#328
  - eduardogalbiati/craftorio#329
  - eduardogalbiati/craftorio#330
  - eduardogalbiati/craftorio#331
  - eduardogalbiati/craftorio#332
  - eduardogalbiati/craftorio#333
  - eduardogalbiati/craftorio#334
  - eduardogalbiati/craftorio#566
  - eduardogalbiati/craftorio#567
  - eduardogalbiati/craftorio#568
prs: []
release: null
roadmap: "craftorio stages J–R (2026-12-06)"
state_note: "Building. Shipped in v1.10.0: the Documents list (#319) and the editor's model C (#325–#329, #331–#333). Now (owner, 2026-12-10): the simple flow from the idea to the Roadmap, #566, #567 and #568. Still open and not scheduled: #262, #265, #320–#322, the history timeline (#330), the spec proposing mockups (#334) and #350. Design frozen in assets/issues/editor-redesign/."
type: screen
area: [app]
package: planning
value: 4
effort: 4
resolves: []
related: []
---

# Intent: the Documents screens, from the list to the editor

## Problem

The Documents screens are where a demo of Craftorio starts and where most of a person's decisions happen (intent, spec, plan, the reviewer's notes, sign-off). Rehearsing the demo of 2026-12-07 on craftorio-demo, the owner found both screens hard to read and to act on.

**The Documents list**
- An item has no name: a row shows the date and stage words ("06/12/2026 · Plano ✓ · Design ✓ · Build").
- A badge covers the row's text, and an action shows twice.
- The New item panel speaks in file names ("Começa por: intent.md (Plano)").
- Nothing says which items need the person and which are in progress.

**The editor**
- **Too much at once:** outline, document, writer chat, queue, changes and review in three columns.
- **Answering an open decision is indirect:** the person selects its text and asks the writer, instead of picking an option.
- **The queue shows no context:** each request is a bare line ("sim", "siga o recomendado") with no passage.
- **Reviewing the writer's changes is a git diff:** versions and hashes, raw markdown with word-level strike-through.
- **While a run works, the screen says only "The writer is working":** first draft, applying requests, the reviewer reading, merging and filing issues (#320).
- **The reviewer's score is plain text on an amber band,** and amber means "waits for you" elsewhere.
- **Editing in Portuguese is not possible** (#321), and a disabled Send does not say why (#322).
- **Accepting a plan files its issues right away** without saying which.
- **A mockup has to be retyped** in the Mockups tool, although the intent and the spec already define the screen.

## Proposed outcome

**The Documents list (approved, being built in #319).** One centred column:
- **New item on top:** the idea in plain words, a suggested title, where to start (Intent, Spec or Plano) and the estimate.
- **Item cards below**, each with:
  - its title, one line of summary and the date or the release that shipped it;
  - a five-stage track (Intent, Spec, Plano, Construção, Entregue), coloured done, agents working, waits for you, failed or skipped;
  - a badge and a detail line in words, and the actions of its state.
- **Filters:** Precisa de você, Em andamento, Entregues, Parados.

![The Documents list](../../assets/issues/documents-redesign/documentos-lista.png)

**The editor (model C, "Revisão por seções", chosen by the owner).**
- **Layout:**
  - a checklist of the document's sections on the left, with the review state of each;
  - the selected section on the right;
  - the writer as a compact bottom drawer, opened only when asked;
  - a fixed 1440×900 desktop frame where each panel scrolls inside itself.
- **C1 · Reviewing the changes:**
  - one change at a time, named by its request in plain words ("Nota do revisor · Restrições");
  - before and after rendered as text, with only the changed words highlighted;
  - "Está bom", "Desfazer" and "Pedir ajuste" on each change;
  - a whole-document view like git;
  - the history as a left-to-right timeline in a bottom drawer.
- **C2 · Open decisions as option cards:**
  - "Recomendado" marked, "Outro" with free text;
  - focus moves to the next decision after each answer;
  - "Aceitar todas as recomendações", and the answers recorded in one writer pass ("Gravar N decisões");
  - a change that only records the chosen option enters already reviewed.
- **C3 · Asking the writer:**
  - select a passage, then "Aplicar agora" or "Fila";
  - each queued request shows its section and passage;
  - closing a nested panel returns to the state before it.
- **C4 · While a run works:**
  - a state of its own for every moment, with elapsed time and a usual duration;
  - requests can be queued while the reviewer reads;
  - every disabled control says why.
- **C5 · The reviewer's verdict and sign-off:**
  - the score as its own element, coloured by quality, with a verdict in words;
  - open notes said apart, anchored to their sections, with Aplicar, Editar and Descartar;
  - for a plan, the issues that accepting will file, listed before the click ("Aceitar o plano e criar 3 issues"), with their language chosen there.
- **C6 · Language is transparent:**
  - the document shows in the person's language, a preference set once;
  - the other language is kept in step silently;
  - the original is only behind a quiet menu.
- **C7 · Starting an intent with an interview:** one question per card, with options, before the draft is written.
- **C8 · Mockups from the spec:**
  - the spec's "Telas e mockups" section proposes the screen's mockup, its prompt built from the intent and the requirements;
  - sign-off freezes the mockup, and the plan, the issues and the run carry it.
- **Throughout:**
  - the person's next step is always one filled button, in the same place;
  - the components are Craftorio's UI kit's.

## Affected users and systems

- **Users:** everyone who writes and approves work items: the owner first, and the product people who review intents and specs with them.
- **Screens:** Plan & Design › Documents (`fronts/plan/views/docs/`), the Mockups tool (C8), the Roadmap (the frozen mockup reaching a run).
- **Engine:** write-doc (the interview, the decisions recorded in one pass, the run's progress for the editor), sdlc-record, the issue filer (the preview of the issues), the review step (the score and notes).
- **Related initiatives:**
  - [2026-12-05-sdlc-design-flow](../2026-12-05-sdlc-design-flow/intent.md): the interview, mockups in the spec (#294) and the frozen mockup reaching the run (#295);
  - [2026-12-06-inbox](../2026-12-06-inbox/intent.md): where work starts, before an intent exists.

## Constraints

- **Decisions of the owner (2026-12-06):**
  - the list design as approved;
  - the editor's model C, designed part by part and validated by the owner;
  - the score's colours by quality, not amber;
  - language as a quiet preference, never a sync worry;
  - decisions recorded in one writer pass;
  - the next step always in one place;
  - the editor's fixes #320–#322 folded into the redesign;
  - the design built in full first, then split into issues to see how much ships before the demo.
- **Nothing lost:**
  - Documents in another repository (#302) and local-only documents (#304) keep working;
  - every input of today's panels stays reachable;
  - selecting a passage and asking the writer stays.
- **Real data only:** each state comes from what the engine knows; a state it cannot tell is left out, never guessed.
- **i18n:** the screens in English and pt-BR; documents in English with the pt-BR translation.

## Open questions

1. ~~**Split into issues.**~~ Answered by the owner (2026-12-06): #325 layout (closes #321, #322), #326 changes one at a time, #327 decision cards, #328 writer drawer and run moments (closes #320), #329 reviewer verdict, #331 plan sign-off, #333 interview, #332 language, #334 mockups from the spec, in that order on the roadmap; only the history timeline (#330) waits.
2. **The interview's place.** Starting an intent with an interview (C7, #333) answers the Inbox intent's open question 1. Does the Inbox's conversation hand over to the same interview?
3. ~~**The issues preview at a plan's sign-off.**~~ Filed as #331, with the owner's addition from the rehearsal: the sign-off also links the epic and puts the issues on the roadmap.
