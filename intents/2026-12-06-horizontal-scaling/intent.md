---
item: 2026-12-06-horizontal-scaling
issue: "eduardogalbiati/craftorio#373"
doc_stage: intent
status: draft             # waiting for the product owner's acceptance
author: Claude (Code session), from the owner's idea on the night of 2026-12-06
approver: Eduardo Galbiati (product owner)
date: 2026-12-06
translation: intent.pt-BR.md
stage: intent             # initiative: study | intent | spec | plan | building | released
stage_guess: false
visibility: public
kind: feature
issues:
  - eduardogalbiati/craftorio#373
  - eduardogalbiati/craftorio#371
  - eduardogalbiati/craftorio#372
prs: []
release: null
roadmap: null
state_note: "Opened by the owner on 2026-12-06 while the factory built two screens on one roadmap; problem first, the solution (and build vs adopt) is for the spec."
type: feature
area: [engine, app]
package: distributed
value: 4
effort: 5
resolves: []
related: []
---

# Intent: horizontal scaling of roadmaps and workers

## Problem

Craftorio's factory is one engine on one machine. That machine runs:

- every roadmap of every project;
- every run and every agent session;
- every test suite and every E2E pass.

That causes four problems:

- **One machine is the ceiling.** How many runs go at once (Settings › Execution, perProject, test workers) is set by one machine's CPU and memory. A full suite of ~19,000 tests in one run slows every other run on the box.
- **One roadmap per project serialises unrelated work.**
  - On the night of 2026-12-06, the Documents screen and the Mockups screen were built together on craftorio's single roadmap.
  - Stage L waited about 2 h on its last item, while ready items of the other screen sat behind it.
  - The owner had to reorder the whole roadmap ("Documents first, Mockups last") so that at least one screen would be finished by the morning (#371).
- **More capacity means a bigger machine, not more machines.** There is no way to add a second computer and give it work.
- **A machine that stops stops the factory.** Runs recover after a restart of the same engine (recover.js), but no other machine can pick them up.

## Proposed outcome

- **A master and workers.** One coordinator (the master) keeps projects, roadmaps, backlog, gates, the app's channels and the cost ledger. It delegates work to worker machines, the way a Jenkins controller hands jobs to its agents.
- **The roadmap as the unit of delegation.** A project can have several roadmaps (#371). Each roadmap, or each run of it, can run on a different worker, so two screens built in two roadmaps progress side by side on two machines.
- **Add a machine, get more throughput.** Registering a worker adds capacity without changing projects or workflows. The gain is measured in runs per day and suite time.
- **Failures move, they don't stop.** When a worker disappears, its runs resume on another worker from their last step.
- **One place to decide.** Human gates, approvals, costs and limits stay in the app and the master, whatever machine runs the work.
- **Build only what is ours.** Where an existing engine already does the distribution well (queues, leases, retries, worker registration), Craftorio adopts it and keeps its own workflows, agents and gates on top.

## Affected users and systems

- **The owner / product person:** sees which machine runs what, adds or removes workers, and answers gates as today.
- **Engine:**
  - `packages/engine/domains/roadmap/`: several roadmaps, scheduling across workers;
  - `packages/engine/engine/run/`: runs that can execute away from the master;
  - recovery, cost and limit accounting.
- **App:** the Roadmap and run screens (machine per run, worker health), and Settings › Execution (workers, global limits).
- **Infrastructure:** worker machines (WSL, Linux, macOS, cloud VMs), the network between them and the master, and the repos and run artefacts on each worker.

## Constraints

- **Global limits.** Run limits, plan/API usage and cost caps hold for the whole fleet, not per machine.
- **Security first.**
  - Workers authenticate to the master.
  - No secret is stored in clear on a worker.
  - Nothing is exposed to the internet by default.
  - Repos stay private where they are private.
- **Same workflows.** feature.yaml and the other workflows run unchanged on any worker. A run's result (branch, evidence, record) is the same wherever it ran.
- **No conflicting parallel work.** Items that predict the same files (Expected files, impact preview) are not started together, across roadmaps and machines.
- **Works with one machine.** A single-machine install keeps working with no worker setup.
- **Incremental.** The first phase is one extra worker running one roadmap, measured before anything bigger.

## Open questions

1. **Build or adopt?**
   - Candidates to evaluate in the spec: a Jenkins controller with agents, Temporal, HashiCorp Nomad, Kubernetes Jobs or Argo Workflows, Buildkite or GitHub self-hosted runners, a job queue (BullMQ/Redis).
   - Criteria: fit with a desktop-first product, licence, operational weight, Windows/WSL/macOS workers, resuming long runs (hours), cost.
2. **Unit of placement:** a whole roadmap per worker, or each run placed on any free worker?
3. **Repos and artefacts:** a clone per worker or a shared store? How do branches, evidence and logs reach origin and the master?
4. **Agents' credentials:** where do they live (Claude plan or API keys), and how is usage counted across machines?
5. **Cloud workers:** only the owner's machines at first, or also cloud VMs started on demand?
6. **How the app shows it:** a fleet view, a machine badge per run, worker health.

Related: #371 (several roadmaps per project), #372 (worker design), #89 (run isolation spike), #13 (post-demo epic).
