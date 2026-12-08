---
item: 2026-12-08-menu-reorganisation
issue: "eduardogalbiati/craftorio#478"
doc_stage: intent
status: draft             # parked: not in the coming weeks
author: Claude (Code session), from the owner's request on 2026-12-08
approver: Eduardo Galbiati (product owner)
date: 2026-12-08
translation: intent.pt-BR.md
stage: intent
stage_guess: false
visibility: public
kind: feature
issues:
  - eduardogalbiati/craftorio#478
prs: []
release: null
roadmap: null
state_note: "Parked by the owner on 2026-12-08: registered, not scheduled."
type: improvement
area: [app]
package: code-build
value: 3
effort: 3
resolves: []
related: []
---

# Intent: reorganise the menu and the settings

## Problem

The app grew one screen at a time and each got its own menu entry or settings section: Home, Projects, Backlog, Roadmap, Runs, PRs, Releases, Workflows, Builder, Agents, Skills, Usage, Night watch, Oracle, Arena, Duo, Inbox, Documents, Mockups, Discovery, Analytics, Errors, Sessions, Artifacts, Settings and Project Settings. More are on the way (Connectors, Documentation settings, a Tests tab). Finding a screen takes scanning a long list, related things sit far apart, and configuration is split between app and project settings without a rule.

**The current project is ambiguous (owner, 2026-12-08).** A project is selected at the top and screens like the Roadmap follow it, but opening another project from the Projects screen shows that other project's settings while the top still says the first one: you are "in" one project looking at another's configuration. The menu reorganisation must give one clear notion of the current project. The owner already finds it uncomfortable, and it gets worse with each feature.

## Proposed outcome

- A menu grouped by what people do (for example along the SDLC: plan, build, ship, operate), with the daily screens one click away and the rest one level down.
- One clear rule for what is an app setting and what is a project setting, with connectors and documentation in a predictable place.
- No broken deep links, notifications or E2E selectors along the way.

## How we'll know

Fewer top-level entries; people find a named screen without scanning; new features land in an existing group instead of a new entry.

## Open questions

1. Group by SDLC stage, by role (product, engineering), or by frequency of use?
2. Do project screens move under the project, with the app menu only for cross-project things?

Related: #478 (epic), #468 (Connectors), #477 (Documentation screen), #454 (Tests tab).
