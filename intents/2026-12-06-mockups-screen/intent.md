---
item: 2026-12-06-mockups-screen
issue: "eduardogalbiati/craftorio#348"
doc_stage: intent
status: accepted          # by the product owner on 2026-12-06 (proposal C)
author: Claude (Code session), from the owner's demo rehearsal of 2026-12-06
approver: Eduardo Galbiati (product owner)
date: 2026-12-06
translation: intent.pt-BR.md
stage: building          # initiative: study | intent | spec | plan | building | released
stage_guess: false
visibility: public
kind: feature
issues:
  - eduardogalbiati/craftorio#348
  - eduardogalbiati/craftorio#343
  - eduardogalbiati/craftorio#344
  - eduardogalbiati/craftorio#345
  - eduardogalbiati/craftorio#346
  - eduardogalbiati/craftorio#347
  - eduardogalbiati/craftorio#502
  - eduardogalbiati/craftorio#504
prs: []
release: null
roadmap: "craftorio stages K–N, beside the editor (2026-12-06)"
state_note: "Building. Shipped in v1.10.0: canvas first, the designer drawer, the UI kit inside the screen, freeze and link to a spec (#343–#346). Now (owner, 2026-12-10): a new mockup starts from an issue or a spec (#504) and the UI kit comes first (#502). Not scheduled: interaction flows (#347), freezing at the plan's sign-off (#349), the layout follow-ups (#368, #375). Design frozen in assets/issues/mockups-redesign/."
type: screen
area: [app]
package: planning
value: 3
effort: 3
resolves: []
related: []
---

# Intent: the Mockups screen, canvas first

## Problem

The Mockups screen (Plan & Design › Mockups) is where a person sees and shapes a screen before a run builds it. In the demo rehearsal of 2026-12-07 on craftorio-demo the owner called it "tenebrosa":

- **A header of about 15 controls in two rows:** a version chip, three monospace status boxes (lint, axe, Storybook), variants, compare, interact, the device toggle, review, a disabled share, a security-review line and the run button. The mockup's name is cut ("resum…").
- **The mockup is cut on the right** at 1440 px; the page scrolls sideways.
- **The designer chat is a long column** with a cost line on top; versions and flows are rows above it.
- **No way to see the mockup whole**, and no icons to tell what each button does.
- **A project without a UI kit** can draw and freeze a mockup that maps to no real component.
- **A mockup made here cannot go into a spec**; only the other way is planned (#334).

## Proposed outcome

**Proposal C, "the editor's model", chosen by the owner:** the same shell as the Documents editor (#325).

- **Canvas first (#343):**
  - the mockup drawn at its real size (Desktop 1440, Tablet 768, Phone 390) and scaled to fit, never cut; zoom "Caber", 100%, 50%;
  - one floating toolbar over the canvas, like Figma: Desenhar | Interagir, device size, zoom, Foco;
  - a slim header with the name, variant, version and one health pill ("1 problema");
  - focus mode (F) hides everything but "Sair do foco";
  - icons on every button, one set added to the Craftorio kit.
- **One next step, always bottom-right:** Revisar esta tela → Congelar → Preparar as issues / Iniciar uma run; never duplicated. The "Mais" menu holds export, Discovery, the document link, issues and share, each disabled item saying why.
- **The designer as a drawer (#344):** closed by default; a selection bar on the canvas (Pedir ao designer, Vincular a uma tela, Promover ao kit); the moments of a drawing with elapsed and usual time; a queue; failures in words with the previous version kept; versions and variants as a strip.
- **The UI kit in the screen (#345):** a project without a kit is offered "Gerar o UI kit do projeto" first; a draft without a kit can be drawn but not frozen; a Kit drawer with the components used, new ones to promote, and the kit's health.
- **Freeze and link (#346):** freezing offers the issues, never forces them; Mais › "Vincular a um documento" puts the mockup in a spec screen (or an intent as a reference), with the current link shown in the menu; an accepted spec takes it as a change to review.

![Proposal C](../../assets/issues/mockups-redesign/Ca.dc.html)

## Affected users and systems

- **Users:** whoever designs screens before a run: the owner first, and the product people who review mockups with him.
- **Screens:** Plan & Design › Mockups (`fronts/plan/views/mockups/`), the spec's "Telas e mockups" section (#334).
- **Engine:** the kit build (`mockups:build-kit`), freezing, issue creation from a frozen mockup, the designer's run moments.
- **Related initiatives:** [2026-12-06-documents-screens](../2026-12-06-documents-screens/intent.md) (the same shell and principles), [2026-12-05-sdlc-design-flow](../2026-12-05-sdlc-design-flow/intent.md) (mockups in specs, #294; the frozen mockup reaching the run, #295).

## Constraints

- **Decisions of the owner (2026-12-06):**
  - proposal C, the editor's model;
  - floating commands over the canvas instead of a header full of buttons;
  - a way to hide everything and see the mockup whole;
  - icons on the buttons;
  - the UI kit is required to freeze, not to open or draw (recommendation shown on frame Ci for him to confirm);
  - a mockup can be linked to a document;
  - interaction flows chaining screens wait (#347).
- **Nothing is lost:** every action of today's header and right column stays reachable (variants, compare, versions, flows, export, Discovery, delete).
- **Real data only:** each state comes from what the engine knows; a state it cannot tell is left out.
- **i18n:** the screen in English and pt-BR.

## Decisions

### D1 · The UI kit as a prerequisite
- [ ] **A · Required to freeze, optional to draw** (the 2026-12-06 proposal, frame Ci)
  - **+** A draft can start at once.
  - **−** Screens drawn before the kit do not look like the product.
- [x] **B · Required to generate any mockup screen, and its build visible first** · decided by the owner (2026-12-09)
  - **+** Every screen already looks like the product.
  - **+** The kit is no longer hidden as the second tab: the person sees it being generated, then makes the mockup.
  - **−** The first mockup waits for the kit build.

> [!TIP]
> Built in #502.

### D2 · Icons in the kit
- [x] **The kit's icon set (#343) is the icon set of every screen** · decided by the owner (2026-12-09)
  - **+** The same action has the same icon everywhere.
  - **−** 62 front files draw their own SVGs today and must change.

> [!TIP]
> Built in #503, last step of the frontend refactor (#482).

### D3 · How a person authors a flow (#347)
- [ ] **A · By hand, like Figma: drag from a button to another screen**
  - **+** Familiar to designers.
  - **−** Slow with many screens.
- [x] **B with A · The designer generates one flow per journey of the linked spec; the person adjusts by hand** · decided by the owner (2026-12-09)
  - **+** The presentation shows the journeys the spec promises.
  - **+** The UI Reviewer can check that each journey has its flow.
  - **−** A mockup with no spec authors its flows by hand only.
- [ ] **C · An ordered list of screens, no hotspots**
  - **+** Cheapest.
  - **−** A slide show, not an interaction.

> [!TIP]
> Recorded on #347, still off the roadmap.

### D4 · Where a new mockup comes from, and the link to its spec
- [x] **Three large cards when creating: free mockup, from an SDLC document (intent or spec, born linked), or an imported text; the link shows on the mockup and on the spec, and a spec has a "Create mockup" button** · decided by the owner (2026-12-09)
  - **+** The link is chosen at the start, not hidden in a menu afterwards.
  - **+** Same model as the setup and add-project wizards.
  - **−** One more step before the description.

> [!TIP]
> Built in #504.
