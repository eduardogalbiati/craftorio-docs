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
type: feature
area: [app, engine, workflows]
package: distributed
value: 4
effort: 5
resolves: []
related: []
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
- **A tests agent in the tab.** It reads that data and the code and proposes improvements, each with its **expected gain** (minutes, cost per run, risk): split a slow file, isolate shared state so tests can run in parallel, remove duplicated tests, add missing coverage on risky code. Each proposal can become an issue or a roadmap item with one click.
- **Selecting tests is turned on here** (owner, 2026-12-10). Every project runs its whole suite by default (#571). The tab analyses the project and says whether it is ready to run only the tests a change reaches, and why. A person turns it on; nothing detected does.
- **A weak safety net is said** (owner, 2026-12-10). A project with few tests passes every suite and can still break a screen far away. The tab says so in plain words, and proposes tests for what exists before changing it.
- **Mutation testing measures what the tests are worth** (owner, 2026-12-10). Coverage says that a line ran; a mutation says whether a test would notice if it broke. It runs on a sample, when asked or at night, with the time said before, and feeds the notice of the weak safety net.
- **A guided path to better tests**, step by step in the tab, each step with its predicted gain: (1) **see the coverage**; (2) **refactor the tests keeping the coverage**, which is the safety net when changing tests (tests have no tests of their own); (3) **organise them**: unit tests isolated with their dependencies mocked, E2E grouped by module, so a run tests only the touched module without guessing; (4) **run in parallel**, and on a worker if one is connected. No map of "what affects what" is needed once the tests are organised.
- **New tests come out right** (#455): the test writer writes isolated unit tests and E2E grouped by module, and the reviewer blocks the ones that aren't, so the problem does not come back.
- **Deterministic steps on other machines.** With the horizontal scaling intent, the steps the orchestrator runs without a model (suites, checks, builds) can run on configured workers while the agents stay local: "run this workflow here, its suites there".
- **New projects start right.** A project created by Craftorio (project templates) comes with coverage, a parallel-ready test layout and this tab already working.

## Affected users and systems

- **People with an imported project:** see their tests' state and act on proposals.
- **Craftorio's own repository:** the first project to use it (the modular monolith refactor and #175 are its in-house version).
- **App:** a Tests tab on the project screen (like Security and Quality), proposals as issues.
- **Engine:** coverage collection and storage, suite timing and flakiness records, the test writer and reviewer rules (#455), workers for deterministic steps (horizontal scaling), the tests agent.

## Constraints

- **Never less safe than running everything.** Any shortcut falls back to the whole suite when unsure.
- **Numbers from runs, not from a model.** The agent explains and proposes; coverage, times and gains come from measurements, and an estimated gain is marked as estimated.
- **Language-agnostic where possible.** JavaScript/TypeScript, Python, Go, Rust, Java and C# (the languages Craftorio already has skills for); others get what git and the test command's output allow.
- **Cost visible.** A coverage run and the agent's analysis show their cost before running.
- **Workers are optional.** Everything works on one machine; workers only add speed.

## Open questions

1. **Where to start:** the rules for new tests (#455) first, so nothing gets worse, then the tab with coverage and the guided refactor path?
2. **Coverage cadence:** collect at night, at each release, or on demand from the tab?
3. **The agent's proposals:** issues in the project's backlog, or a dedicated "test improvements" roadmap stage?
4. **Workers:** reuse the GitHub Actions POC (#380) as the first kind of worker for suites, or a machine of the person's own?
5. **Flakiness:** quarantine automatically (with a gate) or only report?
6. **Craftorio's own tests:** run the modular monolith steps (#173, #174, #175) as the first application of this intent, or keep them separate?

Related: #454 (epic), #455 (new tests isolated, enforced by the test writer and reviewer), #373 (horizontal scaling epic), #380 (GitHub Actions workers POC), #172 (modular monolith), #175 (Craftorio's selection by module, held), #153 (Security tab).
