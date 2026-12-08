---
title: SDLC document conventions
translation: CONVENTIONS.pt-BR.md
---

# SDLC document conventions

How the AI-native SDLC artifacts in `intents/<item>/` are written. Agents (the write doc writer, the documentation agent) and the portal (the reader in `portal/`, assembled by `scripts/site.js`) follow this file. Each block is plain GitHub markdown, so the files also read well on GitHub; the reader turns the blocks into richer views.

An item's folder starts with the day it was created, in ISO form: `intents/YYYY-MM-DD-<name>/` (e.g. `intents/2026-11-29-modular-monolith/`). The whole folder name is the item's id (the front matter's `item:`, `depends_on:`, the reader's `item.html?item=`); the screens show the name without the date, and the date apart. The reader redirects an old undated id to its dated folder.

## Files of an item

| File | Stage | Written by | Approved by |
|---|---|---|---|
| `intent.md` | Plan | the writer, with the owner | product owner (`status: accepted`) |
| `spec.md` | Design | the writer, with the owner | product owner, tech lead for risky parts (`status: signed off`) |
| `plan.md` | Build | the writer or the developer | engineer (`status: accepted`) |
| `test.md` | Test | the runs | code owner |
| `deploy.md` | Deploy | the review and the release | code owner, release manager |
| `maintain.md` | Maintain | the Monitor and the Night watch | service owner |
| `images/` | all | screenshots and mock images | — |

- **Languages:** the English file is the source (`spec.md`), and the Portuguese translation sits beside it (`spec.pt-BR.md`). Edit the English first, then the translation. The front matter links the pair: `translation: spec.pt-BR.md` in the source, `source: spec.md (English)` in the translation.
- **No rendered HTML is committed.** The reader renders the markdown at runtime.

## Initiative state (craftorio-docs)

The lead file of each initiative (`intent.md`, or `study.md` / `milestone.md`) also carries the initiative's state: `stage` (`study | intent | spec | plan | building | released`; a study has `study.md` in place of `intent.md`), `stage_guess`, `visibility` (`public | private`), `kind`, `issues`, `prs`, `release` and `roadmap`. See [README.md](README.md#initiative-state). In this repository the per-document stage below is written `doc_stage:`, so that `stage` means the initiative's stage only. Only `visibility: public` initiatives reach the portal; private ones live in the gitignored `private/` folder.

## Front matter

```yaml
---
item: 2026-10-31-first-project-onboarding
issue: "#628"
doc_stage: design        # plan | design | build | test | deploy | maintain
status: signed off       # proposed | accepted | draft | signed off | not started | …
approver: Eduardo Galbiati (product owner)
date: 2026-10-31
translation: spec.pt-BR.md
---
```

Optional fields:
- `depends_on: 2026-10-31-write-doc` (or a list: `depends_on:` followed by `- 2026-10-31-write-doc` lines): the item folders this item builds on, with the reason as a `#` comment. The reader orders an item after the items it depends on and shows "after write-doc" on its card.

## Requirements

In `spec.md`, each requirement is a bold paragraph that starts with its id. The reader lists every requirement in the index.

```md
**R3. Import.**
- The repository and the project name.
```

## Decisions

A `## Decisions` section in `spec.md` keeps every decision with the options that were weighed, so a reader sees what was chosen and what was set aside. A table maps each requirement to its decisions. Each decision is:

- an `### Dn · Title` heading;
- an optional question line;
- a **task list**: `- [x]` is the chosen option, `- [ ]` the others. After the option's name, `· recommended` or `· decided by the owner` marks why it was chosen;
- under each option, its points: `- **+** …` for a pro, `- **−** …` for a con (bold, because a bare `+` starts another list);
- an optional `> [!TIP]` alert with the reason.

```md
### D3 · How the clone happens
- [ ] **A · Synchronous, as today**
  - **+** Nothing new.
  - **−** A big repository blocks the screen for minutes.
- [x] **B · A background job with a progress tray** · recommended
  - **+** The user picks analyses and workflows while it clones.
  - **−** A new job in the service, with state and events.

> [!TIP]
> **Recommendation:** B with a full clone.
```

On GitHub this shows checked boxes and a highlighted tip. The reader draws one card per option: the chosen one in green, pros and cons coloured, the tip below.

## Alerts

GitHub alerts, styled by the reader: `> [!TIP]` (a recommendation or reason), `> [!NOTE]` (context, "done when"), `> [!WARNING]` (a risk), `> [!IMPORTANT]`, `> [!CAUTION]`.

## Flow

A `mermaid` flowchart. GitHub draws it as a diagram, and the reader draws it as a step strip, in the order the nodes first appear. A dashed edge (`-.->`) marks a later step. Node labels use `Title<br/>subtitle`.

````md
```mermaid
flowchart LR
  A[1 · Start<br/>create or import] --> B[2 · Repository<br/>background clone]
  B -.-> C[6 · Monitor<br/>later]
```
````

## Progress

`plan.md` ends with a `## Progress` table, one row per step of the order of work, filled in by the runs. The reader shows "plan: N of M steps" from the rows whose Status is `done`.

```md
| Step | Status | Run | Commit / PR |
|---|---|---|---|
| 1. `onboarding-model.js` and tests | done | run-0142 | a1b2c3d |
```

## Images and screens

- Before/after screenshots and mock images live in `images/` and are referenced relatively (`![Step 1](images/mock-1.jpg)`).
- Interactive HTML mocks, once supported by the reader, live in `mockups/` and are embedded in a sandboxed iframe, with the image as a fallback.

## How work is organised (owner, 2026-12-08)

- **Package**: an executive group of initiatives with a horizon (next week, the following weeks, to come). Not an issue; the docs site shows packages (and, later, the product: craftorio#487).
- **Initiative**: the SDLC documents in `intents/<folder>/` **plus exactly one epic issue** — the why/what and the execution, always 1:1. Its lead document carries `type`, `area`, `package`, `value`, `effort`, `resolves`, `related`.
- **Issue**: always a sub-issue of an epic. No issue stays without an epic: the PO or the issue creator attaches it when it is filed.
- **Trail**: an epic without an intent for continuous work in one area (fixes, polish, small improvements), titled `Trail: …` (e.g. Trail: releases, Trail: app polish, Trail: security, Trail: E2E improvement). A change big enough to need a design (e.g. a security refactor) becomes an initiative with its own intent.
