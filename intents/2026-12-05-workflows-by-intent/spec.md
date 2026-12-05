---
item: 2026-12-05-workflows-by-intent
issue: "eduardogalbiati/craftorio#276"
doc_stage: design
status: signed off        # by the product owner on 2026-12-05 ("I read it all and agree with the decisions")
intent: intent.md (accepted)
author: Claude (Code session)
approver: Eduardo Galbiati (product owner)
date: 2026-12-05
translation: spec.pt-BR.md
---

# Spec: workflows by intent

## Model

### Types

| Type | Intent | Default workflow | What proves it is done | Version |
|---|---|---|---|---|
| `feat` | a new capability | feature | acceptance tests written first pass; E2E covers the screen | minor |
| `fix` | a bug fixed | fix | the reproduction (red first) passes; nothing else breaks | patch |
| `perf` | faster or lighter | perf (new) | a before/after measure meets the target; behaviour pinned by tests | patch |
| `refactor` | structure, same behaviour | refactor | the same tests, untouched, still pass; public API unchanged | — |
| `style` | formatting only | style (new, light) | the diff is formatting only (parse before/after equal) | — |
| `test` | tests only | test (new) | only test files change; green on the current code, stable over three runs | — |
| `docs` | documentation | write-doc | links and examples checked; approved | — |
| `build` | dependencies, build tools | deps (new) | install and build on every platform; dependency and secret checks | patch for app dependencies |
| `ci` | pipeline, release process | ci (new) | the pipeline runs green on the platform before merge | — |
| `chore` | maintenance | chore (new, light) | rule checks and the suite green, at minimal cost | — |
| `revert` | undo a merged change | revert (new) | the regression is gone; the reverted issue is reopened | patch |
| `!` (any) | breaking change | modifier of the above | migration notes, docs, a human gate | major |

### How an issue gets its workflow

```mermaid
flowchart LR
  A[1 · Issue<br/>created or triaged] --> B[2 · Type<br/>type:* label]
  B --> C[3 · Project's choice<br/>Settings or kinds]
  C --> D[4 · Default<br/>bundled workflow]
  D --> E[5 · Run<br/>commits type and scope]
  E -.-> F[6 · Release<br/>version and notes by type]
```

The resolution order: the roadmap item's own workflow (the owner's change) → the project's choice for the type (Project Settings) → the manifest's `kinds` (`.craftorio/project.yaml`) → the bundled default for the type → feature (fix for revert) when that workflow is not installed, said on the item.

The type is read from, in order: a `type:<t>` label → a GitHub native issue type (Bug → fix, Feature → feat, Task → chore) → `bug` (fix) / `enhancement` (feat) → none (the workflow's own: feature → feat).

### The new workflows' steps

```mermaid
flowchart LR
  P1[perf · baseline<br/>measure N times] --> P2[pin behaviour<br/>tests green] --> P3[optimize] --> P4[measure again<br/>same method] --> P5[gate<br/>gain ≥ target] --> P6[review · suite · merge]
```

```mermaid
flowchart LR
  C1[ci · change<br/>pipeline or template] --> C2[validate locally<br/>actionlint, GitLab lint] --> C3[push branch · PR<br/>always Remote] --> C4[PR monitor<br/>checks green] --> C5[human gate<br/>release process before/after] --> C6[merge<br/>update the release flow]
```

- **style:** formatter/linter fix → format-only check → quick suite → merge (no agent when the formatter does it all).
- **chore:** develop → rule checks → suite → merge (review only when production code changes).
- **test:** find the gaps → write tests only → green on the current code → three runs, and alone → review → merge.
- **deps:** update → install → build on every platform → full suite, dependency guard, secret scan → note → merge.
- **revert:** find the commits → `git revert` → suite → the regression is gone → reopen the issue → merge.

## Requirements

**R1. The issue's type.** Every issue can carry one type (`feat`, `fix`, `perf`, `refactor`, `style`, `test`, `docs`, `build`, `ci`, `chore`, `revert`) as a `type:<t>` label, created on the platform when missing. New issue asks for it with a suggestion pre-selected; the Product Owner proposes one at triage with the reason. Legacy labels and native issue types are read when no `type:*` exists (#277).

**R2. The type picks the workflow.** The kinds map covers every type with the resolution order of the Model; Project Settings lists each type's workflow; a missing workflow falls back and says so; projects without types behave as today (#278).

**R3. Conventional Commits messages, and a guard that makes them hold.** A run's commits and merge messages are `type(scope): subject (#n)`, the scope from the issue's `area:*`, `!` and a `BREAKING CHANGE:` footer when breaking; a project's own convention wins. Today no run does it (0 of the last 200 commits on this repository's main; the agents write `Area (#n): subject`) and no skill says how (#279):
- a `commit-message` skill (format, type from `type:*` or the workflow, scope from `area:*`, an imperative subject, a body that says why, footers, nothing secret or local), given to every agent that commits;
- the engine's own commits in the same form (`chore(release): app 1.8.1`, `docs(release): …`, `test: … (#n)`, `chore: initial commit …`, the docs record and the Oracle's commits);
- a check step beside `rule_check` that reads the run's commits and sends a subject that does not parse back to the developer, with the expected form.

**R4. Releases read the intent.** The version suggestion follows the types (breaking → major, feat → minor, fix/perf → patch) with the issues that decided it; changesets still win and a mismatch is pointed out; the release notes are grouped by type in en and pt-BR, so work merged without a changeset still reaches them (#280, #268).

**R5. perf.** Baseline, pinned behaviour, optimize, measure again, a gate on the target with at most N rounds, a before/after table as evidence (#281).

**R6. chore and style.** Light workflows with a cheap model; style proves a format-only diff and refuses a logic change (#282).

**R7. test.** Only test files change, green on the current code, stable over three runs; a real bug found files a `fix` issue instead (#283).

**R8. build/deps.** Update, install, build on every platform, full suite, dependency guard and secret scan; a major upgrade with failing tests goes to a developer with the upstream changelog (#284).

**R9. ci.** Changes the pipeline or applies a release-flow template on a branch, validates locally, always runs as a pull request with the PR monitor, opens a human gate with the release process before/after, and updates the project's release flow after merge; secrets are listed for the owner, never written (#285).

**R10. Release analysis on import.** Detects the current release flow and its pieces (who tags, what CI does on a tag, changelog source, versioning, signing), shows it in the wizard and on the Releases screen, lists gaps with a suggested change, and "Apply" files a `ci` issue or starts the ci workflow (#286).

**R11. revert.** Reverts the commits of an issue or run, proves the regression gone, reopens the reverted issue (#287).

**R12. Breaking change.** A modifier of any workflow: migration notes, deprecation, docs, a human gate always, a major suggestion and the notes opening with it (#288).

**R13. Workflows screen.** Code & Build first (one card per intent with what it proves, its steps and the type it runs for), Planning & Design apart, the AI Arena as its own entry, Monitor & Improve apart; a mockup reviewed by the owner before code (#289).

**R14. The defaults per type, editable at import and in Project Settings.** An imported project comes with the default workflow of each type; the person can change any of them (owner, 2026-12-05) (#291).
- **Project Settings › Workflows** becomes "Workflow por tipo de issue": one row per type with its workflow (badged `padrão`, `ajustado`, `do repositório` or `em breve · usa feature`), its mode (Merge local / PR remoto, where the workflow has modes) and what it proves; filters (All, Adjusted, Not installed yet) and "Restaurar padrões". It replaces today's two selects (Feature, Fix); the Release and CI process stays below, with "Analisar o processo de release" (R10).
- **The wizard's step 3** shows the 11 types pre-filled with the defaults, the analysis's adjustments badged `da análise` with their reason, each editable, and the release process found (R10).

Today: only Feature and Fix have a workflow to pick.

![Project Settings › Workflows today](images/settings-workflows-today.png)

Proposed: one row per type.

![Project Settings › Workflows per issue type (mockup)](images/settings-workflows-by-type.png)

Proposed: the wizard's step 3, pre-filled.

![The wizard's workflows per issue type (mockup)](images/wizard-workflows-by-type.png)

## Decisions

| Requirement | Decisions |
|---|---|
| R1 | D1 |
| R2, R13, R14 | D2, D6 |
| R4 | D5 |
| R6 | D3 |
| R9, R10 | D4 |
| R12 | D7 |
| R3 | D8 |

### D1 · Where the issue's type lives
- [ ] **A · GitHub native issue types only**
  - **+** First-class in GitHub, filterable in Projects.
  - **−** Three default types; not on GitLab or local backlogs; one per org to configure.
- [ ] **B · Labels only**
  - **+** Works on GitHub, GitLab and the local backlog.
  - **−** Ignores what a repository already set as native types.
- [x] **C · A `type:*` label, reading native types and legacy labels as fallbacks** · recommended
  - **+** Works everywhere and respects what is already there.
  - **−** Two sources to keep consistent (the label wins).

### D2 · One workflow per type, or one workflow with modes
- [ ] **A · One feature workflow with a mode per type**
  - **+** One file to maintain.
  - **−** A long file of conditions; each type's proof gets lost in it.
- [x] **B · One workflow per type, sharing steps** · decided by the owner
  - **+** Each workflow shows exactly what proves its kind of change; light ones stay cheap.
  - **−** More files; shared steps must stay in sync.

### D3 · How style proves a format-only diff
- [ ] **A · The linter's own check passes**
  - **+** Uses the project's tools.
  - **−** A linter can pass on a logic change.
- [x] **B · The code parsed before and after compares equal, plus the linter** · recommended
  - **+** A logic change cannot pass.
  - **−** A parser per language; unknown languages fall back to A with a warning.

### D4 · Where the ci workflow proves its change
- [ ] **A · Locally (act, a local runner)**
  - **+** Fast, no push.
  - **−** Not the platform's runners, secrets or permissions: green locally proves little.
- [x] **B · Always on the platform, through a pull request** · recommended
  - **+** The real pipeline runs before merge; the owner sees it.
  - **−** Slower; needs a remote even in Local projects.

### D5 · What decides the release version
- [ ] **A · Changesets only (today)**
  - **+** Explicit, per package.
  - **−** Work merged without a changeset is missed (1.8.1's notes).
- [ ] **B · The types only**
  - **+** One source, no extra files.
  - **−** Drops what changesets do well (per-package bumps).
- [x] **C · Changesets when present, the types otherwise, a mismatch pointed out** · recommended
  - **+** Keeps changesets, fills their gaps.
  - **−** Two sources to reconcile.

### D6 · How the Workflows screen groups
- [x] **A · By category: Code & Build first, Planning & Design apart, AI Arena on its own, Monitor & Improve apart** · decided by the owner
  - **+** The daily workflows are found first.
  - **−** The screen changes; its E2E scenarios follow.
- [ ] **B · One flat list with filters**
  - **+** Simple.
  - **−** Mixes the AI Arena with the build workflows, as today.

### D7 · Breaking change: a type or a modifier
- [ ] **A · A type of its own**
  - **+** Easy to pick.
  - **−** A breaking fix or feature loses its real intent.
- [x] **B · A modifier (`!`) of any type** · recommended
  - **+** As Conventional Commits defines it; the workflow of the real intent runs, with extra steps.
  - **−** One more field at creation.

### D8 · This repository's own commit convention
- [ ] **A · Keep `Area (#n): subject` here; Conventional Commits only for other projects**
  - **+** No change to habits or history.
  - **−** Craftorio's own releases cannot read the types; the guard stays off on its main repository.
- [x] **B · Switch to `type(area): subject (#n)` before the guard is turned on here** · recommended
  - **+** Craftorio's own versions and notes come from the types (#280); it proves the workflow on itself.
  - **−** One line in `CONTRIBUTING.md`; old history keeps the old form.

## Phases

| Phase | Issues | Estimate (factory run time) |
|---|---|---|
| 1. The intent on the issue and the run | #277, #278, #279, #291 | ≈ 5.5–7 h |
| 2. Releases and the Workflows screen | #280, #289 | ≈ 3–4 h |
| 3. New workflows | #281, #282, #283, #284 | ≈ 7.5–10 h |
| 4. CI and the release process | #285, #286 | ≈ 6–8 h |
| 5. Revert and breaking changes | #287, #288 | ≈ 2.5–3 h |

About 25–32 h of runs in total; in stages of 2–3 items in parallel, 3–4 working days. The owner's gates, the screen's mockup review and a release per phase are not counted.

> [!NOTE]
> Done when: every type has its workflow as the default, an issue's type picks it, runs write Conventional Commits messages, releases read the types, and a project can switch its release flow through the ci workflow.

## Sources

- [Conventional Commits](https://en.wikipedia.org/wiki/Conventional_Commits_Specification) and its types.
- [semantic-release/commit-analyzer](https://github.com/semantic-release/commit-analyzer): breaking → major, feat → minor, fix and perf → patch.
- [GitHub issue types](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/managing-issue-types): Task, Bug and Feature by default, editable.
