---
item: 2026-12-05-sdlc-design-flow
issue: "eduardogalbiati/craftorio#292"
doc_stage: design
status: draft             # written on 2026-12-05 from the owner's decisions; Q1 (placement) open; waiting for the product owner's sign-off
intent: intent.md (accepted)
author: Claude (Code session)
approver: Eduardo Galbiati (product owner)
date: 2026-12-05
translation: spec.pt-BR.md
---

# Spec: the SDLC design flow

## Flow

```mermaid
flowchart LR
  A[1 · Intent<br/>the problem and outcome] --> B[2 · Interview<br/>blind spots, one question at a time]
  B --> C[3 · Spec<br/>requirements and decisions]
  C --> D[4 · Mockups<br/>made in the Mockups tool, frozen]
  D --> E[5 · Coded prototype<br/>LAB view on mock data]
  E --> F[6 · Issues<br/>with the mockup and the prototype branch]
  F -.-> G[7 · Runs<br/>real backend, the LAB removed]
```

Steps 4 and 5 apply to screens; a change with no screen goes from the spec to the issues. Step 5 is optional per screen (Q2).

## Requirements

**R1. The spec interview.** Before a spec is offered for sign-off, write-doc interviews the owner one question at a time, with a recommended option for each, walking the decisions as a tree and answering from the code and documents when it can. It ends when the checklist (R2) is covered or the owner says "enough"; it never blocks a sign-off (#293).

**R2. The blind-spot checklist.** The interview always covers, each answered or written as out of scope: settings and where they are edited; defaults at import and onboarding; migration of existing projects and data; screens and their states (empty, error, loading, many items); local, remote and fork modes; permissions; i18n (en and pt-BR); release, version and changelog effects; documentation; E2E coverage; cost and limits. Each answer becomes a requirement, a decision or an "out of scope" line; the transcript stays beside the spec (#293).

**R3. Mockups proposed and made.** When a requirement adds or changes a screen, the writer proposes its mockup and, accepted (estimate shown first), creates it in the project's Mockups tool from a reference (today's screenshot or a sketch) with the project's kit; the owner iterates in the editor and freezes it (#294).

**R4. Mockups linked.** The frozen version's image and HTML are written into the item's folder in the documents' location (`mockups/`, `images/`); the requirement embeds them with today's screenshot beside, and names `mockup: <screen>@<commit>` (#294).

**R5. Mockups reach the run.** The Product Owner and the runs find a spec's mockups in the documents' location (the project's own `docs/work` or another repository's folder); an issue filed from the spec names its mockups by a readable link and its frozen version; a roadmap item runs with feature's `mockup` input filled from it (#295).

**R6. The coded prototype.** From a frozen mockup, a prototype run builds the screen in the product's code as a LAB view on mock data (real components, navigation, interactions, no backend), visible only in developer mode; the owner clicks through it and asks for changes at the run's gate; approved, its branch is where the issue that implements the backend starts, and the LAB entry is removed when the real screen replaces the old one (#296).

**R7. Prototype readiness of imported projects.** For an imported project, Craftorio reports whether it can host coded prototypes (a developer mode or feature flags, a place for LAB entries, mock data sources, a dev server) with the evidence; when pieces are missing, "Prepare for prototypes" files the issue that adds them in the project's own stack; until then the prototype step and anything that needs a developer mode are shown unavailable with the reason. Craftorio reads as ready (#298).

**R8. The flow written down.** The stages, their outputs and which are mandatory by kind of work go into craftorio-docs `CONVENTIONS.md` and the Documents screen's help, after a walk-through with the owner (#297).

## Interview checklist applied to this spec

| Blind spot | Answer |
|---|---|
| Settings | the prototype placement per project (R7, Q1); the interview needs none |
| Defaults at import | readiness checked at import (R7) |
| Migration | existing specs keep their mockups; `docs/work` still read (R5) |
| Screen states | the disabled state with its reason (R7); the prototype's gate (R6) |
| Modes | prototypes in Local and Remote; the readiness issue follows the project's mode |
| Permissions | nothing added to an imported project without an accepted issue |
| i18n | the interview and the checklist in the owner's language; documents en + pt-BR |
| Release and changelog | prototypes never ship: LAB entries only in developer mode, removed at replacement |
| Documentation | R8 |
| E2E | a prototype is not covered by E2E; its real screen is (#271) |
| Cost | mockups and prototypes show an estimate first (R3, R6) |

## Decisions

| Requirement | Decisions |
|---|---|
| R1, R2 | D1 |
| R3, R4 | D2 |
| R6 | D3 |
| R7 | D4, D5 |

### D1 · Where the interview lives
- [ ] **A · A separate workflow before write-doc**
  - **+** Reusable for any document.
  - **−** One more run to start; the answers must be carried to the spec.
- [x] **B · A step of write-doc's spec stage, with a `spec-interview` skill** · recommended
  - **+** The answers land in the spec being written.
  - **−** write-doc grows.

### D2 · Where mockups are kept
- [ ] **A · Only in the documents' folder**
  - **+** One place.
  - **−** Loses the tool's versions, kit, variants and chat.
- [x] **B · Made and versioned in the Mockups tool, the frozen version exported to the documents' folder** · recommended
  - **+** The tool keeps the history; the spec, the portal and the run read a stable copy.
  - **−** Two copies (the export is the reference).

### D3 · Fidelity stages
- [ ] **A · Mockup → clickable prototype → coded prototype**
  - **+** The classic UX path.
  - **−** One more stage to make and review.
- [x] **B · Mockup → coded prototype** · decided by the owner
  - **+** Code is cheap with agents; the prototype is the real screen on mock data.
  - **−** Needs a project ready for LAB views (R7).

### D4 · An imported project not ready for prototypes
- [ ] **A · Warn and let the prototype run anyway**
  - **+** No friction.
  - **−** It fails late, in someone's code, without a place to show.
- [x] **B · Unavailable with the reason until "Prepare for prototypes" is done** · decided by the owner
  - **+** Clear; the missing development becomes an issue.
  - **−** One more step for new projects.

### D5 · Where prototypes appear in the project's app (Q1, open)
- [ ] **A · A "Labs" menu entry with every prototype as a sub-item**
  - **+** One place; easy to hide.
  - **−** Far from the screen it replaces.
- [ ] **B · Their own menu items, marked LAB**
  - **+** What Craftorio did on 2026-12-04; side by side with the current screen.
  - **−** The menu grows while prototypes exist.
- [ ] **C · A "Labs" variant inside the screen itself**
  - **+** Compare in place.
  - **−** Every screen needs the switch.

> [!TIP]
> **To decide with the owner**, possibly per repository: the project records its choice and the prototype run follows it.

## Phases

| Phase | Issues | Estimate (factory run time) |
|---|---|---|
| 1. Interview and checklist | #293 | ≈ 1.5–2 h |
| 2. Mockups in the spec and to the run | #294, #295 | ≈ 4.5–6 h |
| 3. Coded prototypes and readiness | #296, #298 | ≈ 6–8 h |
| 4. The flow written down | #297 | a session + ≈ 1 h |

About 12–16 h of runs. Phase 3 waits for D5.

> [!NOTE]
> Done when: a spec with screens gets an interview, mockups made in the tool and linked, a coded prototype the owner approves in developer mode, and issues whose runs start from them; an imported project is told what it lacks for prototypes.

## Sources

- [Claude Code best practices](https://code.claude.com/docs/en/best-practices): "let Claude interview you" before writing a spec.
- [grill-me](https://www.aihero.dev/skills-grill-me): one question at a time along the design tree.
- [Smashing Magazine, wireframing and prototyping](https://www.smashingmagazine.com/2018/03/guide-wireframing-prototyping/) and [UX Design Institute, prototyping](https://www.uxdesigninstitute.com/blog/prototyping/): the fidelity path, coded prototypes last before development.
