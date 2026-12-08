---
item: 2026-12-05-workflows-by-intent
issue: "eduardogalbiati/craftorio#276"
doc_stage: plan
status: accepted          # by the product owner on 2026-12-05 ("these workflows become the defaults")
author: Claude (Code session), from the owner's request of 2026-12-05
approver: Eduardo Galbiati (product owner)
date: 2026-12-05
translation: intent.pt-BR.md
stage: released
stage_guess: false
visibility: public
kind: feature
issues:
  - eduardogalbiati/craftorio#276
  - eduardogalbiati/craftorio#277
  - eduardogalbiati/craftorio#278
  - eduardogalbiati/craftorio#279
  - eduardogalbiati/craftorio#280
  - eduardogalbiati/craftorio#281
  - eduardogalbiati/craftorio#282
  - eduardogalbiati/craftorio#283
  - eduardogalbiati/craftorio#284
  - eduardogalbiati/craftorio#285
  - eduardogalbiati/craftorio#286
  - eduardogalbiati/craftorio#287
  - eduardogalbiati/craftorio#288
  - eduardogalbiati/craftorio#289
  - eduardogalbiati/craftorio#291
  - eduardogalbiati/craftorio#306
prs: []
release: v1.9.0
roadmap: null
state_note: "Steps done: 1. The issue's type; 2. The kinds map for every type; 3. Conventional Commits, skill and guard; 3b. The defaults per type, wizard and Settings; 4. Releases read the types; 5. Workflows screen by category; 6. perf workflow; 7. chore and style workflows; 8. test workflow; 9. build/deps workflow; 10. ci workflow; 11. Release analysis on import; 12. revert workflow; 13. Breaking change modifier"
type: feature
area: [workflows, engine, app]
package: none
resolves: []
related: []
---

# Intent: workflows by intent

## Problem

Every change Craftorio builds goes through one of a few workflows, mostly `feature`, whatever the change is for. But each kind of change has its own way to prove it is done:

- **A fix** must reproduce the bug first, then show the reproduction passes.
- **A performance change** must measure before and after; nothing measures today.
- **A refactor** must prove nothing changed from the outside: the same tests, untouched, still pass.
- **A formatting change** must prove the diff is formatting only.
- **A test-only change** must touch no production code and be stable.
- **A dependency or build change** needs the install and the build on every platform more than reviews.
- **A CI or release-process change** can only be proven on the platform: the pipeline must run on GitHub before it merges.

Today the issue does not say what it is beyond `bug` / `enhancement`, the kinds map (`packages/shared/default-workflow.js` `KINDS`) knows three kinds (feature, fix, refactor), small chores pay for the full feature flow, and release notes and versions are read from changesets only (release 1.8.1 shipped with two features missing from its notes).

The Conventional Commits types (`feat`, `fix`, `perf`, `refactor`, `style`, `test`, `docs`, `build`, `ci`, `chore`, `revert`) already name these intents, and semantic-release maps them to versions (breaking → major, feat → minor, fix and perf → patch).

## Proposed outcome

- **The issue says what it is.** When an issue is created (or triaged by the Product Owner), it gets one type. That type is a label `type:<t>`, read together with the legacy `bug`/`enhancement` labels and GitHub's native issue types.
- **The type picks the workflow.** Each type has a default workflow that proves that kind of change; the project can choose another per type (Project Settings, `.craftorio/project.yaml` `kinds`), and the owner can still change it per roadmap item.
- **These workflows are Craftorio's defaults** (decided by the owner on 2026-12-05): feature, fix, perf, refactor, style, test, docs, build/deps, ci, chore and revert, with breaking change as a modifier of any of them.
- **Runs write Conventional Commits messages**, so the history, the version suggestion and the release notes read the intent.
- **The release process is part of it.** On import, Craftorio analyzes how the project releases (tags, CI, changelog, versioning) and offers improvements; the `ci` workflow applies them through a pull request, for example switching a project from milestones to release candidates.
- **The Workflows screen puts Code & Build first**, with Planning & Design apart and the AI Arena not mixed with them.

## Affected users and systems

- The owner and any Craftorio user: issue creation, triage, the roadmap, Project Settings, the Workflows and Releases screens.
- The agents: the Product Owner (proposes the type), the developers (commit messages), the release run (version and notes).
- The engine: the kinds map, the manifest, the workflow catalogue, the release overview.

## Constraints

- Projects without type labels keep working as today (feature/fix by bug/enhancement).
- A project's own commit convention wins over the prefix.
- The `ci` workflow always runs in Remote mode (a pull request); it never writes secrets into files.
- Nothing goes on the roadmap until the owner schedules it.

## Open questions

- **Q1.** Should `docs` issues of a project with a docs repository run write-doc there by default? (proposed: yes, #259's docs location)
- **Q2.** Should `style` run with no agent when the formatter does all of it? (proposed: yes)
- **Q3.** Which release-flow templates ship first for the `ci` workflow? (proposed: milestone → rc + stable, as the owner's first case)
