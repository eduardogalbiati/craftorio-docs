---
item: 2026-12-08-tests-tab
issue: "eduardogalbiati/craftorio#454"
doc_stage: intent
status: draft             # waiting for the product owner's acceptance
author: Claude (Code session), from the owner's idea on 2026-12-08
approver: Eduardo Galbiati (product owner)
date: 2026-12-08
translation: intent.pt-BR.md
depends_on:
  - 2026-12-06-horizontal-scaling   # deterministic steps (suites, checks) on other machines
  - 2026-11-29-modular-monolith     # Craftorio's own tests by module, the first customer of this
  - 2026-12-02-project-templates    # new projects start with these optimisations
stage: intent
stage_guess: false
visibility: public
kind: feature
issues:
  - eduardogalbiati/craftorio#454
  - eduardogalbiati/craftorio#455
prs: []
release: null
roadmap: null
state_note: "Opened by the owner on 2026-12-08: tests are a pain for most teams and for Craftorio itself; problem first, the solution is for the spec."
---

# Intent: tests of imported projects — see them, improve them, run them faster

## Problem

Running tests is the slowest and most expensive part of a run, and it gets worse as a project grows.

- **In Craftorio itself:** the unit suite alone takes about 27 minutes in one CI job; on 2026-12-07 it blew the 45-minute limit and had to be split into parallel jobs. In the factory, a run's suite was 21.7 % of its working time in a measured week (#175).
- **In imported projects:** Craftorio chooses a run's tests from the import graph. On a well-organised repository that selects little; on one whose tests cross module lines it pulls much of the suite, in the worst case all of it. Safe, but slow, and the person never sees why.
- **Nobody shows the person their tests.** The project screen has Security and Quality tabs; there is no place that shows coverage, how the tests are organised, which are slow or flaky, or whether they can run in parallel, and no one proposes how to improve them.
- **Everything runs on one machine.** The deterministic steps (suites, linters, checks) compete with the agents for the same CPU and memory; the factory's WSL has run out of memory with three suites at once.

## Proposed outcome

- **A Tests tab on every imported project**, next to Security and Quality: coverage (overall and by area), the map of how tests are organised (by folder or module, by type: unit, integration, E2E), suite time and the slowest files, flaky tests, and whether the suite can run in parallel and how.
- **Deterministic first.** Coverage, timings, the test-to-source map and flakiness come from running the suite and reading its results, with no model.
- **A tests agent in the tab.** It reads that data and the code and proposes improvements, each with its **expected gain** (minutes, cost per run, risk): split a slow file, isolate shared state so tests can run in parallel, remove duplicated tests, add missing coverage on risky code, choose tests by coverage (#455). Each proposal can become an issue or a roadmap item with one click.
- **Faster runs on any repository.** A run selects tests from the coverage map when it is fresh and falls back to the import graph and then the whole suite when it is not (#455). The whole suite still runs at release and at night.
- **Deterministic steps on other machines.** With the horizontal scaling intent, the steps the orchestrator runs without a model (suites, checks, builds) can run on configured workers while the agents stay local: "run this workflow here, its suites there".
- **New projects start right.** A project created by Craftorio (project templates) comes with coverage, a parallel-ready test layout and this tab already working.

## Affected users and systems

- **People with an imported project:** see their tests' state and act on proposals.
- **Craftorio's own repository:** the first project to use it (the modular monolith refactor and #175 are its in-house version).
- **App:** a Tests tab on the project screen (like Security and Quality), proposals as issues.
- **Engine:** coverage collection and storage, the test selector (#455), suite timing and flakiness records, workers for deterministic steps (horizontal scaling), the tests agent.

## Constraints

- **Never less safe than running everything.** Any shortcut falls back to the whole suite when unsure.
- **Numbers from runs, not from a model.** The agent explains and proposes; coverage, times and gains come from measurements, and an estimated gain is marked as estimated.
- **Language-agnostic where possible.** JavaScript/TypeScript, Python, Go, Rust, Java and C# (the languages Craftorio already has skills for); others get what git and the test command's output allow.
- **Cost visible.** A coverage run and the agent's analysis show their cost before running.
- **Workers are optional.** Everything works on one machine; workers only add speed.

## Open questions

1. **Where to start:** the Tests tab (visibility) first, or test selection by coverage (#455) first, since it speeds up every run?
2. **Coverage cadence:** collect at night, at each release, or on demand from the tab?
3. **The agent's proposals:** issues in the project's backlog, or a dedicated "test improvements" roadmap stage?
4. **Workers:** reuse the GitHub Actions POC (#380) as the first kind of worker for suites, or a machine of the person's own?
5. **Flakiness:** quarantine automatically (with a gate) or only report?
6. **Craftorio's own tests:** run the modular monolith steps (#173, #174, #175) as the first application of this intent, or keep them separate?

Related: #454 (epic), #455 (coverage-based selection), #373 (horizontal scaling epic), #380 (GitHub Actions workers POC), #172 (modular monolith), #175 (Craftorio's selection by module, held), #153 (Security tab).
