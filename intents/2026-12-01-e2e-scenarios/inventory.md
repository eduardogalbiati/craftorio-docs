---
item: 2026-12-01-e2e-scenarios
doc_stage: plan
status: proposed
date: 2026-12-01
---

# Inventory: every feature file and scenario

Generated on 2026-12-01 from the local main (`10fb10e5`) by parsing the 134 feature files and the 2434 step definitions. Times are the scenario's duration in the whole-suite run of 2026-11-26 (614 scenarios, 4 workers, WSL); a scenario added since then has an estimate from its steps (marked `~`).

## By proposed suite

| Front | Suite (screen) | Feature files today | Scenarios today | Quarantined | Issues | Time today (s) | Scenarios proposed | Time proposed (s) |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| ai | agents-and-oracle | 6 | 33 | 2 | 12 | 222 | 23 | 175 |
| ai | night-watch | 1 | 13 | 0 | 6 | 84 | 8 | 63 |
| analyser | city-and-quality | 3 | 56 | 25 | 25 | 761 | 32 | 634 |
| analyser | reports-and-analyses | 3 | 16 | 2 | 6 | 153 | 9 | 114 |
| analyser | security | 1 | 17 | 0 | 7 | 142 | 7 | 93 |
| build | artifacts | 1 | 10 | 0 | 5 | 60 | 6 | 41 |
| build | backlog | 6 | 32 | 1 | 17 | 290 | 23 | 251 |
| build | product-owner | 3 | 25 | 0 | 12 | 172 | 14 | 124 |
| build | project-wizard | 18 | 118 | 1 | 52 | 829 | 72 | 633 |
| build | projects | 1 | 8 | 0 | 4 | 49 | 6 | 41 |
| build | releases | 2 | 22 | 2 | 10 | 154 | 16 | 122 |
| build | roadmap | 14 | 110 | 9 | 49 | 1163 | 69 | 972 |
| build | run | 13 | 70 | 10 | 32 | 546 | 49 | 466 |
| build | run-pull-requests | 5 | 13 | 0 | 5 | 98 | 13 | 98 |
| build | runs-list | 6 | 20 | 0 | 8 | 132 | 15 | 111 |
| build | workflows | 6 | 25 | 0 | 9 | 155 | 17 | 119 |
| plan | discovery | 1 | 13 | 0 | 5 | 69 | 12 | 64 |
| plan | documents | 1 | 13 | 1 | 5 | 63 | 9 | 51 |
| plan | inbox | 1 | 6 | 0 | 2 | 24 | 5 | 20 |
| plan | mockups | 1 | 20 | 0 | 8 | 117 | 15 | 101 |
| shell | language | 10 | 35 | 0 | 14 | 231 | 8 | 64 |
| shell | settings | 12 | 65 | 2 | 27 | 382 | 36 | 255 |
| shell | setup-and-clis | 6 | 24 | 1 | 9 | 159 | 20 | 147 |
| shell | shell-and-home | 13 | 53 | 8 | 25 | 322 | 41 | 281 |
| | **Total** | **134** | **817** | **64** | | **6377** | **525** | **5040** |

Time is the sum of the scenarios' durations (worker seconds); with 4 workers the wall time is about a quarter of it.

## By feature file

| Feature file | Proposed suite | Scenarios | Quarantined | Smoke | Visual | Issues | Step definitions used | Time (s) |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| `features/101-102-103-project-wizard-analyze-later-filter.feature` | build/project-wizard | 3 |  |  |  | 3 | 20 | ~16 |
| `features/105-local-import-remote-and-backlog.feature` | build/project-wizard | 3 |  |  |  | 1 | 27 | ~27 |
| `features/107-108-project-wizard-import-errors-and-name.feature` | build/project-wizard | 7 |  |  |  | 3 | 31 | ~41 |
| `features/110-ptbr-leftover-texts.feature` | shell/language | 3 |  |  |  | 1 | 14 | ~16 |
| `features/111-codex-model-fallback.feature` | shell/setup-and-clis | 3 |  |  |  | 1 | 14 | ~11 |
| `features/121-ptbr-leftover-texts.feature` | shell/language | 3 |  |  |  | 1 | 22 | ~23 |
| `features/122-project-wizard-setup-details.feature` | build/project-wizard | 3 |  |  |  | 1 | 19 | ~17 |
| `features/126-project-wizard-fork-at-once.feature` | build/project-wizard | 2 |  |  |  | 1 | 14 | ~7 |
| `features/127-project-wizard-step3-back-arrow.feature` | build/project-wizard | 3 |  |  |  | 1 | 19 | ~22 |
| `features/139-reports-result-modal.feature` | analyser/reports-and-analyses | 3 |  |  |  | 1 | 21 | ~25 |
| `features/140-project-wizard-analysis-terminal.feature` | build/project-wizard | 3 |  |  |  | 1 | 20 | ~21 |
| `features/142-project-wizard-repository-workflows.feature` | build/project-wizard | 3 |  |  |  | 1 | 22 | ~24 |
| `features/165-ptbr-security-workflow.feature` | shell/language | 3 |  |  |  | 1 | 15 | ~18 |
| `features/168-roadmap-station-states.feature` | build/roadmap | 3 |  |  |  | 1 | 15 | ~19 |
| `features/197-sync-fork.feature` | build/run-pull-requests | 3 |  |  |  | 1 | 13 | ~16 |
| `features/199-sidebar-run-attempts.feature` | build/runs-list | 3 |  |  |  | 1 | 16 | ~17 |
| `features/20-21-project-wizard-import-manual-new-step3.feature` | build/project-wizard | 5 |  |  |  | 3 | 29 | 36 |
| `features/200-rust-build-cache.feature` | shell/settings | 3 |  |  |  | 1 | 12 | ~17 |
| `features/207-local-issue-ids.feature` | build/backlog | 3 |  |  |  | 1 | 28 | ~28 |
| `features/23-24-ptbr-onboarding-craftorio-name.feature` | shell/language | 5 |  |  |  | 3 | 33 | 29 |
| `features/25-project-without-remote.feature` | build/project-wizard | 3 |  |  |  | 1 | 19 | 33 |
| `features/27-project-start-default-workflow.feature` | build/project-wizard | 3 |  |  |  | 1 | 24 | 23 |
| `features/28-ptbr-first-issue-screens.feature` | shell/language | 3 |  |  |  | 1 | 21 | 20 |
| `features/30-dependencies-not-installed.feature` | build/run | 3 |  |  |  | 1 | 32 | 23 |
| `features/35-local-backlog.feature` | build/backlog | 3 |  |  |  | 1 | 26 | 23 |
| `features/36-ptbr-roadmap-card-assign-dialog.feature` | shell/language | 3 |  |  |  | 1 | 15 | 18 |
| `features/37-review-backlog-open-issues.feature` | build/project-wizard | 2 |  |  |  | 1 | 12 | 12 |
| `features/39-73-local-backlog-states.feature` | build/backlog | 5 |  |  |  | 2 | 21 | 40 |
| `features/40-repository-default-awaiting-acceptance.feature` | build/project-wizard | 3 |  |  |  | 1 | 29 | 29 |
| `features/41-ptbr-new-user-path.feature` | shell/language | 3 |  |  |  | 1 | 34 | 26 |
| `features/472-install-scripts.feature` | shell/shell-and-home | 2 |  |  |  | 1 | 10 | 16 |
| `features/50-project-checks.feature` | build/run | 3 |  |  |  | 1 | 16 | 21 |
| `features/568-platform-triggers.feature` | shell/settings | 3 |  |  |  | 1 | 12 | 25 |
| `features/70-ptbr-first-run-path.feature` | shell/language | 3 |  |  |  | 1 | 20 | 21 |
| `features/740-settings-clis.feature` | shell/setup-and-clis | 3 |  |  |  | 1 | 23 | 25 |
| `features/746-terminal-paste.feature` | build/run | 3 |  |  |  | 1 | 22 | 22 |
| `features/751-findings-remote-capture.feature` | shell/settings | 3 |  |  |  | 1 | 23 | 22 |
| `features/784-backlog-refresh-baseline.feature` | build/backlog | 2 |  |  |  | 1 | 17 | 15 |
| `features/79-84-import-push-and-kind.feature` | build/project-wizard | 7 |  |  |  | 3 | 40 | ~36 |
| `features/790-791-project-workflow-kinds.feature` | build/product-owner | 5 |  |  |  | 2 | 37 | 38 |
| `features/83-ptbr-refactor-workflow-and-sidebar-gate.feature` | shell/language | 2 |  |  |  | 1 | 14 | 13 |
| `features/850-851-852-project-wizard-step3-review.feature` | build/project-wizard | 7 |  |  |  | 4 | 37 | 43 |
| `features/90-outside-issues.feature` | build/backlog | 3 |  |  |  | 1 | 27 | ~89 |
| `features/97-orchestrator-ai-choice.feature` | shell/setup-and-clis | 3 |  |  |  | 1 | 22 | ~18 |
| `features/98-local-folder-any-folder.feature` | build/project-wizard | 3 |  |  |  | 1 | 14 | ~17 |
| `features/account.feature` | shell/settings | 3 | 1 |  |  | 1 | 14 | ~29 |
| `features/agent-chat.feature` | ai/agents-and-oracle | 3 |  |  |  | 1 | 10 | 20 |
| `features/agent-inbox.feature` | ai/agents-and-oracle | 6 | 1 |  |  | 2 | 24 | ~39 |
| `features/agent-providers.feature` | shell/setup-and-clis | 6 | 1 |  |  | 2 | 40 | ~42 |
| `features/agents-window.feature` | ai/agents-and-oracle | 6 |  |  | 1 | 3 | 24 | ~46 |
| `features/app.feature` | shell/shell-and-home | 6 |  | 1 |  | 5 | 20 | 35 |
| `features/codex-run-screens.feature` | build/run | 3 |  |  |  | 1 | 29 | ~21 |
| `features/control-channel.feature` | shell/settings | 7 |  |  |  | 3 | 15 | 34 |
| `features/display-names.feature` | shell/shell-and-home | 3 | 1 |  |  | 2 | 11 | ~18 |
| `features/engine-connection-security.feature` | shell/settings | 2 | 1 |  |  | 1 | 10 | ~11 |
| `features/engine-version.feature` | shell/settings | 3 |  |  |  | 1 | 9 | 12 |
| `features/findings.feature` | shell/settings | 3 |  |  |  | 1 | 19 | 18 |
| `features/header.feature` | shell/shell-and-home | 2 | 1 |  |  | 1 | 9 | ~11 |
| `features/home.feature` | shell/shell-and-home | 3 |  | 1 |  | 1 | 18 | 16 |
| `features/image-viewer.feature` | shell/shell-and-home | 3 |  |  |  | 1 | 12 | 18 |
| `features/interface-language.feature` | shell/language | 7 |  |  |  | 3 | 20 | 46 |
| `features/live-updates.feature` | shell/shell-and-home | 3 | 1 |  |  | 1 | 20 | ~16 |
| `features/monitor.feature` | shell/shell-and-home | 4 |  | 1 |  | 2 | 26 | 21 |
| `features/narrow-panels.feature` | shell/shell-and-home | 4 | 1 |  |  | 2 | 15 | ~28 |
| `features/navigation.feature` | shell/shell-and-home | 9 | 3 | 1 | 1 | 4 | 42 | ~64 |
| `features/onboarding.feature` | build/project-wizard | 56 | 1 | 1 | 2 | 24 | 190 | ~415 |
| `features/phone-gates.feature` | shell/settings | 2 |  |  |  | 1 | 24 | ~8 |
| `features/pulls.feature` | build/run-pull-requests | 3 |  |  |  | 1 | 16 | 25 |
| `features/release-update.feature` | shell/settings | 3 |  |  |  | 1 | 11 | ~6 |
| `features/remote-engine.feature` | shell/settings | 3 |  |  |  | 1 | 13 | 15 |
| `features/resume.feature` | build/runs-list | 4 |  |  |  | 2 | 18 | 37 |
| `features/run-3d-view.feature` | build/run | 5 | 5 |  |  | 2 | 21 | ~29 |
| `features/secret-scan.feature` | build/run | 3 |  |  |  | 1 | 16 | 15 |
| `features/settings.feature` | shell/settings | 30 |  |  |  | 14 | 66 | ~186 |
| `features/setup-projects-onboarding.feature` | build/project-wizard | 2 |  |  |  | 1 | 12 | 11 |
| `features/setup.feature` | shell/setup-and-clis | 7 |  | 1 |  | 3 | 31 | ~49 |
| `features/visual.feature` | shell/shell-and-home | 1 |  |  | 1 | 1 | 4 | ~2 |
| `fronts/ai/features/agents.feature` | ai/agents-and-oracle | 6 |  |  | 1 | 2 | 22 | ~36 |
| `fronts/ai/features/nightwatch.feature` | ai/night-watch | 13 |  |  |  | 6 | 41 | 84 |
| `fronts/ai/features/oracle.feature` | ai/agents-and-oracle | 9 | 1 |  |  | 3 | 27 | ~61 |
| `fronts/ai/features/usage.feature` | shell/setup-and-clis | 2 |  |  |  | 1 | 13 | ~13 |
| `fronts/analyser/features/analytics.feature` | shell/shell-and-home | 10 |  | 1 | 2 | 5 | 29 | 48 |
| `fronts/analyser/features/architecture.feature` | analyser/city-and-quality | 50 | 25 |  |  | 23 | 185 | ~543 |
| `fronts/analyser/features/base-health.feature` | build/roadmap | 1 |  |  |  | 1 | 9 | 6 |
| `fronts/analyser/features/city-camera.feature` | analyser/city-and-quality | 3 |  |  |  | 1 | 14 | 202 |
| `fronts/analyser/features/city-map-modal.feature` | build/roadmap | 5 | 3 |  |  | 2 | 30 | ~66 |
| `fronts/analyser/features/city-release.feature` | build/releases | 3 |  |  |  | 2 | 20 | 28 |
| `fronts/analyser/features/project-lizard.feature` | analyser/city-and-quality | 3 |  |  |  | 1 | 13 | ~17 |
| `fronts/analyser/features/security.feature` | analyser/security | 17 |  |  |  | 7 | 66 | ~142 |
| `fronts/analyser/features/seeds.feature` | analyser/reports-and-analyses | 3 |  |  |  | 1 | 13 | 24 |
| `fronts/analyser/features/ways-of-working.feature` | analyser/reports-and-analyses | 10 | 2 |  |  | 4 | 49 | ~103 |
| `fronts/build/features/29-code-first-order.feature` | build/roadmap | 3 |  |  |  | 1 | 12 | 17 |
| `fronts/build/features/474-workflows-are-code.feature` | build/workflows | 3 |  |  |  | 1 | 13 | 20 |
| `fronts/build/features/artifacts.feature` | build/artifacts | 10 |  |  |  | 5 | 32 | 60 |
| `fronts/build/features/backlog-plan-roadmap-605.feature` | build/roadmap | 3 |  |  |  | 2 | 19 | 29 |
| `fronts/build/features/backlog.feature` | build/backlog | 16 | 1 | 2 |  | 12 | 58 | ~94 |
| `fronts/build/features/local-base-behind-805.feature` | build/roadmap | 3 |  |  |  | 1 | 24 | 26 |
| `fronts/build/features/local-preview-confirm.feature` | build/run | 2 |  |  |  | 1 | 14 | 13 |
| `fronts/build/features/pipelines.feature` | build/workflows | 4 |  |  |  | 2 | 13 | 15 |
| `fronts/build/features/product-owner-reorganize-160.feature` | build/product-owner | 3 |  |  |  | 1 | 27 | ~25 |
| `fronts/build/features/product-owner.feature` | build/product-owner | 17 |  |  |  | 9 | 75 | ~108 |
| `fronts/build/features/project-workflows-729.feature` | build/workflows | 3 |  |  | 1 | 1 | 26 | 26 |
| `fronts/build/features/projects.feature` | build/projects | 8 |  |  |  | 4 | 51 | ~49 |
| `fronts/build/features/releases.feature` | build/releases | 19 | 2 | 1 |  | 8 | 75 | ~126 |
| `fronts/build/features/resumed-runs.feature` | build/runs-list | 3 |  |  |  | 1 | 15 | 17 |
| `fronts/build/features/roadmap-item-inputs.feature` | build/roadmap | 7 |  |  |  | 3 | 27 | ~54 |
| `fronts/build/features/roadmap-refactor-mode-130.feature` | build/roadmap | 2 |  |  |  | 1 | 9 | ~16 |
| `fronts/build/features/roadmap-run-ending-792.feature` | build/roadmap | 2 |  |  |  | 1 | 11 | 15 |
| `fronts/build/features/roadmap-skip-next-804.feature` | build/roadmap | 2 |  |  |  | 1 | 17 | 12 |
| `fronts/build/features/roadmap-stack-on-waiting-stage-807.feature` | build/roadmap | 3 |  |  |  | 1 | 13 | 17 |
| `fronts/build/features/roadmap-test-stage-702.feature` | build/roadmap | 3 |  |  |  | 1 | 14 | 24 |
| `fronts/build/features/roadmap-waiting-merge-797.feature` | build/roadmap | 3 |  |  |  | 1 | 23 | 20 |
| `fronts/build/features/roadmap.feature` | build/roadmap | 70 | 6 |  |  | 32 | 260 | ~842 |
| `fronts/build/features/run-card.feature` | build/runs-list | 5 |  |  |  | 2 | 25 | 26 |
| `fronts/build/features/run-chat-orchestrator-795.feature` | build/run | 3 |  |  |  | 1 | 14 | 94 |
| `fronts/build/features/run-chat-uniform-201.feature` | build/run | 1 |  |  |  | 1 | 9 | ~5 |
| `fronts/build/features/run-dependency-guard-166.feature` | build/run | 3 |  |  |  | 1 | 11 | ~9 |
| `fronts/build/features/run-pr-checks-wait-184.feature` | build/run-pull-requests | 2 |  |  |  | 1 | 15 | ~12 |
| `fronts/build/features/run-pr-fix-811.feature` | build/run-pull-requests | 2 |  |  |  | 1 | 21 | 19 |
| `fronts/build/features/run-pr-merge-810.feature` | build/run-pull-requests | 3 |  |  |  | 1 | 27 | 27 |
| `fronts/build/features/run-pr-monitor-809.feature` | shell/shell-and-home | 3 | 1 |  |  | 1 | 19 | ~28 |
| `fronts/build/features/run-tabs.feature` | build/run | 3 |  |  |  | 1 | 16 | 21 |
| `fronts/build/features/run.feature` | build/run | 36 | 5 | 2 |  | 19 | 110 | ~261 |
| `fronts/build/features/simulated-run-cost-31.feature` | build/run | 2 |  |  |  | 1 | 19 | 13 |
| `fronts/build/features/supervisor-gates-124.feature` | ai/agents-and-oracle | 3 |  |  |  | 1 | 21 | ~19 |
| `fronts/build/features/workflow-runs.feature` | build/runs-list | 3 |  |  |  | 1 | 12 | 16 |
| `fronts/build/features/workflows-import.feature` | build/workflows | 3 |  |  |  | 1 | 12 | 16 |
| `fronts/build/features/workflows-repository.feature` | build/workflows | 9 |  |  |  | 3 | 33 | 67 |
| `fronts/plan/features/arena.feature` | build/runs-list | 2 |  |  |  | 1 | 12 | ~18 |
| `fronts/plan/features/discovery.feature` | plan/discovery | 13 |  |  |  | 5 | 55 | 69 |
| `fronts/plan/features/docs.feature` | plan/documents | 13 | 1 | 1 | 3 | 5 | 61 | ~63 |
| `fronts/plan/features/inbox.feature` | plan/inbox | 6 |  |  |  | 2 | 24 | 24 |
| `fronts/plan/features/mockups.feature` | plan/mockups | 20 |  |  |  | 8 | 68 | ~117 |
| `fronts/plan/features/planning-workflows.feature` | build/workflows | 3 |  |  |  | 1 | 9 | 10 |

## Every scenario

One line per scenario: its tags (without the issue), its issues, its time, and the path it shares with others (its first three action steps), which is what the merge groups by.

### `features/101-102-103-project-wizard-analyze-later-filter.feature` → build/project-wizard

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| When the engine refuses "Analyze with AI", step 3 shows its two choices again, Continue stays locked, and the app says why |  | #101 | 11 | ~4.0 | a local git repository with some code is ready to import › I open the project wizard |
| Defining the workflows manually and continuing while the clone still runs leaves the City and Findings for later, nothing running |  | #102 | 14 | ~6.7 | a local git repository is ready to import › I open the project wizard |
| Pasting a repository's GitHub URL in the repositories filter lists it, and the URL field stays empty | @serial | #103 | 6 | ~5.4 | I open the project wizard › I choose to import a repository in the wizard |

### `features/105-local-import-remote-and-backlog.feature` → build/project-wizard

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| Importing a folder whose git has a GitHub remote gives the project that remote, and step 3 defaults to Remote PR |  | #105 | 16 | ~8.5 | a local git repository whose remote is "https://github.com/acme/widget.git" is ready to import › I open the pr |
| Importing a folder with git and no remote defaults step 3 to Local, and its Backlog is a local backlog that reads without error |  | #105 | 20 | ~8.6 | a local git repository is ready to import › I open the project wizard |
| On a folder imported with no remote, Create issue on a review finding files a local issue of its backlog |  | #105 | 20 | ~9.6 | a local git repository with some code is ready to import › I open the project wizard |

### `features/107-108-project-wizard-import-errors-and-name.feature` → build/project-wizard

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| In Português (Brasil), importing a repository that does not exist says so in Portuguese and leaves no project |  | #107 | 14 | ~5.5 | I open "Settings" in the sidebar › I open the "General" settings tab |
| Importing a private repository I have no access to says I have no access, and leaves no project |  | #107 | 11 | ~4.3 | I open the project wizard › I choose to import a repository in the wizard |
| Creating a new project with an empty name says under the name that it is required |  | #108 | 9 | ~5.9 | I open the project wizard › I choose to create a new project in the wizard |
| A name already taken by a project shows, before Next, the numbered folder the new project really gets |  | #108 | 9 | ~6.2 | the workspace has a project "lista-tarefas" › I open the project wizard |
| A name that is not a folder name as typed shows the folder name it becomes |  | #108 | 5 | ~5.1 | I open the project wizard › I choose to create a new project in the wizard |
| Creating a new project says its repository goes to repos/<name> of the workspace, as an imported one does |  | #99 | 10 | ~6.5 | I open the project wizard › I choose to create a new project in the wizard |
| Creating a project whose folder under repos/ already holds an imported project's repository is refused, naming that folder |  | #99 | 13 | ~7.4 | the workspace has a project "Shared notes" imported into the folder "repos/notes-99" › I open the project wiza |

### `features/110-ptbr-leftover-texts.feature` → shell/language

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| In Português (Brasil), the Night watch screen and its turn-on form show no English |  | #110 | 10 | ~8.0 | the workspace never saved its "Night watch permissions" › I open "Settings" in the sidebar |
| With no Issues language chosen, the Issues language follows the interface language |  | #110 | 7 | ~5.9 | I open "Settings" in the sidebar › I open the "General" settings tab |
| In Português (Brasil), the Setup's install hints for Grok Build and GitLab CLI show no English |  | #110 | 7 | ~2.1 | I choose "Português (Brasil)" as the Setup's language › I go to the Setup's next step |

### `features/111-codex-model-fallback.feature` → shell/setup-and-clis

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| The Setup warns that the Codex account lacks Codex's models and names the one it will use |  | #111 | 8 | ~3.8 | I open "Settings" in the sidebar › I open the "Agents & CLIs" settings tab |
| A Codex account with no usable model cannot be chosen as the orchestrator in the Setup |  | #111 | 8 | ~3.8 | I open "Settings" in the sidebar › I open the "Agents & CLIs" settings tab |
| In Português (Brasil), Agents & CLIs shows the Codex models warning and still lets Codex be chosen |  | #111 | 9 | ~3.5 | I open "Settings" in the sidebar › I open the "General" settings tab |

### `features/121-ptbr-leftover-texts.feature` → shell/language

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| In Português (Brasil), changing the workspace while a run is in progress is refused in Portuguese |  | #121 | 12 | ~8.2 | an empty folder › I open the Start panel |
| In Português (Brasil), the project City says in Portuguese that it cannot be drawn without WebGL |  | #121 | 11 | ~8.3 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a city plan › I open |
| In Português (Brasil), the Product Owner's plan names its calibration in Portuguese |  | #121 | 9 | ~6.9 | I open "Settings" in the sidebar › I open the "General" settings tab |

### `features/122-project-wizard-setup-details.feature` → build/project-wizard

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| Right after filtering the repositories, one click on a repository picks it |  | #122 | 7 | ~5.7 | I open the project wizard › I choose to import a repository in the wizard |
| Importing a folder on this computer by its path does not light the GitHub tab |  | #122 | 6 | ~5.4 | a local git repository in the folder "repos/notes-122" is ready to import › I open the project wizard |
| Asking the review to detect the project's kind from the files shows what it found |  | #122 | 10 | ~6.3 | a local git repository of a web front end is ready to import › I open the project wizard |

### `features/126-project-wizard-fork-at-once.feature` → build/project-wizard

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| Creating a fork while the clone runs shows the fork at once, then the analysis once the clone ends |  | #126 | 12 | ~4.1 | a local git repository is ready to import › I open the project wizard |
| A fork that fails says why at once, with both choices again, while the clone runs |  | #126 | 9 | ~3.4 | a local git repository is ready to import › I open the project wizard |

### `features/127-project-wizard-step3-back-arrow.feature` → build/project-wizard

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| The back arrow after Define manually shows the two ways again and starts no analysis |  | #127 | 16 | ~7.8 | a local git repository with some code is ready to import › I open the project wizard |
| Going back from Define manually and defining manually again keeps the pick made by hand |  | #127 | 13 | ~6.9 | a local git repository with some code is ready to import › I open the project wizard |
| The two choices show no back arrow, the workflows read by the analysis do |  | #127 | 11 | ~7.0 | a local git repository with some code is ready to import › I open the project wizard |

### `features/139-reports-result-modal.feature` → analyser/reports-and-analyses

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| Open result shows the report in a full-screen dialog with its name and the sandboxed frame |  | #139 | 12 | ~8.4 | the workspace has a git project "billing-service" with a JavaScript and a Python file and no architecture repo |
| Esc closes the result dialog and the focus is back on Open result |  | #139 | 13 | ~8.3 | the workspace has a git project "billing-service" with a JavaScript and a Python file and no architecture repo |
| A History entry's Open shows that run in the dialog, and Close leaves the History open |  | #139 | 14 | ~8.7 | the workspace has a git project "billing-service" with a JavaScript and a Python file and no architecture repo |

### `features/140-project-wizard-analysis-terminal.feature` → build/project-wizard

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| While the analysis runs, step 3 shows the analysis terminal open under the phases, with the clone's git command and the phase's end, and no loose lines |  | #140 | 14 | ~7.4 | a local git repository with some code is ready to import › I open the project wizard |
| Hide terminal collapses the analysis terminal and View terminal opens it again |  | #140 | 13 | ~7.1 | a local git repository with some code is ready to import › I open the project wizard |
| A failed phase shows its error in the analysis terminal, which stays open on the failing line |  | #140 | 10 | ~6.3 | a local git repository with some code is ready to import › I open the project wizard |

### `features/142-project-wizard-repository-workflows.feature` → build/project-wizard

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| Step 3 shows the repository's workflows as the project's, without asking the app's, and offers to accept the one not accepted yet |  | #142 | 20 | ~9.6 | a local git repository whose manifest declares its own workflows "ai-development-local-hero" and "ai-developme |
| The review's Workflows card says which repository workflows are accepted and which still need review |  | #142 | 16 | ~8.2 | a local git repository whose manifest declares its own workflows "ai-development-local-hero" and "ai-developme |
| A repository without workflows of its own: step 3 asks the app's workflow choice as today |  | #142 | 9 | ~6.3 | a local git repository with some code is ready to import › I open the project wizard |

### `features/165-ptbr-security-workflow.feature` → shell/language

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| In Português (Brasil), the Security run's major upgrade gate shows its message, its choices and their help in Portuguese |  | #165 | 9 | ~6.3 | I open "Settings" in the sidebar › I open the "General" settings tab |
| In Português (Brasil), the Security run lists its steps in Portuguese |  | #165 | 8 | ~6.0 | I open "Settings" in the sidebar › I open the "General" settings tab |
| In Português (Brasil), the Start panel on the Security workflow shows its inputs and its steps in Portuguese |  | #165 | 9 | ~6.0 | I open "Settings" in the sidebar › I open the "General" settings tab |

### `features/168-roadmap-station-states.feature` → build/roadmap

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A Security dependency item's Secret station is shown as not applicable, with no agents |  | #168 | 9 | ~6.5 | the roadmap has a planned Security item "Upgrade the vulnerable lodash" for a "dependency" finding › the roadm |
| A station the run went past without entering says "not run" in its hover card, with no agents |  | #168 | 8 | ~6.5 | the roadmap has a done Fix item "Crash when a stage is empty" whose run never entered the "Review" station › I |
| Findings sharing a label are shown once, with their count |  | #168 | 7 | ~5.9 | the roadmap has a planned Security item "Upgrade lodash and axios" fixing these findings: › I open "Backlog" i |

### `features/197-sync-fork.feature` → build/run-pull-requests

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A fork behind the original says by how many commits, and Sync with the original opens the Start panel on Sync fork |  | #197 | 6 | ~4.9 | the workspace has a fork project "garden-fork" that is 3 commits behind and 1 commit ahead of the original › I |
| A fork that is up to date with the original has Sync with the original disabled, with the reason |  | #197 | 6 | ~4.9 | the workspace has a fork project "garden-fork" that is up to date with the original › I open "Projects" in the |
| A project that is not a fork shows no sync line and no Sync with the original button |  | #197 | 8 | ~5.8 | the workspace has a fork project "garden-fork" that is 2 commits behind and 0 commits ahead of the original ›  |

### `features/199-sidebar-run-attempts.feature` → build/runs-list

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| After a failed run is retried, the sidebar shows one card for the item with "attempt 2" and the new run's state |  | #199 | 9 | ~5.9 | the roadmap item "Run reports" has a run "fal00199" that failed in its tests › I open "Runs" in the sidebar |
| Unfolding the card lists the earlier failed attempt, which opens its run |  | #199 | 10 | ~6.1 | the roadmap item "Run reports" has a run "fal10199" that failed in its tests › I open "Runs" in the sidebar |
| A failed run with no newer attempt stays its own card, with no attempt chip |  | #199 | 7 | ~5.4 | the roadmap item "Run reports" has a run "fal20199" that failed in its tests › I open "Runs" in the sidebar |

### `features/20-21-project-wizard-import-manual-new-step3.feature` → build/project-wizard

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| Defining the workflows manually on an import runs no analysis, and the review says the analyses were skipped |  | #20 #100 | 16 | 7.9 | a local git repository with some code is ready to import › I open the project wizard |
| Leaving the analysis of an import for later still says on the review that the analyses were skipped |  | #20 #100 | 11 | 7.4 | a local git repository is ready to import › I open the project wizard |
| Going back after leaving the analysis for later and analyzing the repository after all takes the "skipped" notice away |  | #20 | 17 | 8.2 | a local git repository with some code is ready to import › I open the project wizard |
| A new project's step 3 does not speak of analyzing a repository, follows the answers, and leaves nothing waiting without a reason |  | #21 | 12 | 7.1 | I open the project wizard › I choose to create a new project in the wizard |
| An imported repository's step 3 says its analysis only reads the repository |  | #21 | 10 | 5.6 | a local git repository is ready to import › I open the project wizard |

### `features/200-rust-build-cache.feature` → shell/settings

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| Settings shows the Rust build cache's folder and size |  | #200 | 6 | ~5.2 | the workspace's Rust build cache holds 2 toolchains of 1 MB each › I open "Settings" in the sidebar |
| Clearing the Rust build cache empties it |  | #200 | 9 | ~6.1 | the workspace's Rust build cache holds 2 toolchains of 1 MB each › I open "Settings" in the sidebar |
| An empty Rust build cache has nothing to clear |  | #200 | 7 | ~5.5 | the workspace's Rust build cache is empty › I open "Settings" in the sidebar |

### `features/207-local-issue-ids.feature` → build/backlog

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A Security finding's local issue shows "L-n" on the Security tab and the same id on its roadmap item |  | #207 | 14 | ~9.8 | the workspace has a git project "billing-service" with a JavaScript and a Python file and no architecture repo |
| A GitHub issue numbered like a local issue's former number is added to the roadmap as the GitHub issue "#n" |  | #207 | 12 | ~9.3 | the demo project has the private Security issue "Rotate the payments key" filed locally as #17 before local is |
| The run list titles a local issue's run with the same "L-n" id as its roadmap item |  | #207 | 12 | ~9.3 | the demo project has the private Security issue "Rotate the payments key" filed locally as #17 before local is |

### `features/23-24-ptbr-onboarding-craftorio-name.feature` → shell/language

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| In Português (Brasil), Settings › Execution says what this machine can run in Portuguese |  | #23 #69 | 6 | 5.3 | I open "Settings" in the sidebar › I open the "General" settings tab |
| On a new workspace in Português (Brasil), the Oracle's panel shows its suggestions and its Night watch in Portuguese |  | #23 | 6 | 5.9 | I choose "Português (Brasil)" as the Setup's language › I skip the Setup and confirm |
| In Português (Brasil), the wizard's review and the project's Next steps card show no English |  | #23 | 24 | 8.5 | a local git repository with some code is ready to import › I open "Settings" in the sidebar |
| In Português (Brasil), the header's usage counter says "Uso Craftorio", not "Orquestrador" |  | #24 | 8 | 5.2 | I open "Settings" in the sidebar › I open the "General" settings tab |
| In English, the header's usage counter says "Craftorio usage", not "Orchestrator" |  | #24 | 4 | 4.2 | I hover over the usage counter in the header |

### `features/25-project-without-remote.feature` → build/project-wizard

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A project created without a remote starts its Next steps with the Product Owner, not with a repository |  | #25 | 12 | 6.2 | I open the project wizard › I choose to create a new project in the wizard |
| In Português (Brasil), the Product Owner's drawer on a project without a repository does not refuse it, and takes a question |  | #25 | 19 | 21.7 | I open "Settings" in the sidebar › I open the "General" settings tab |
| The wizard's step 2 for a new project no longer warns that without a repository there is no Backlog and no Roadmap |  | #25 | 4 | 4.8 | I open the project wizard › I choose to create a new project in the wizard |

### `features/27-project-start-default-workflow.feature` → build/project-wizard

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| On a new workspace, a created project's page starts on its default workflow, feature |  | #27 | 14 | 7.7 | I skip the Setup and confirm › I choose to create a project from Home |
| An imported project's card on Projects starts on the project's default, not on the last workflow used |  | #27 | 14 | 7.3 | a local git repository whose manifest has "test-backfill" as its default workflow is ready to import › I open  |
| The Backlog's New issue still opens the Start panel on the issue workflow |  | #27 | 7 | 7.7 | the workspace has a project "shop-api" whose repository declares its own workflow "shop-triage", with "feature |

### `features/28-ptbr-first-issue-screens.feature` → shell/language

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| In Português (Brasil), the Caixa de entrada and the Descoberta board show no English |  | #28 | 13 | 5.7 | I open "Settings" in the sidebar › I open the "General" settings tab |
| In Português (Brasil), the Backlog and the Product Owner's drawer for registering an issue show no English |  | #28 | 14 | 8.9 | the workspace has a project "intranet-app" whose repository is on a host the app cannot tell › I open "Setting |
| In Português (Brasil), the Start panel on the Issue workflow shows no English |  | #28 | 9 | 5.4 | I open "Settings" in the sidebar › I open the "General" settings tab |

### `features/30-dependencies-not-installed.feature` → build/run

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A run on a project without installed dependencies stops once at a gate that says so in one line, in Portuguese, and offers "Tentar de novo" |  | #30 | 18 | 8.5 | the demo project has a check script and a lockfile, but its dependencies were never installed › I open the Sta |
| Once the dependencies are installed, "Try again" reruns the checks and the run goes on |  | #30 | 11 | 6.6 | the demo project has a check script and a lockfile, but its dependencies were never installed › I open the Sta |
| Importing a repository with a lockfile and no installed dependencies offers to install them |  | #30 | 15 | 8.0 | a local git repository with a lockfile and no installed dependencies is ready to import › I open "Settings" in |

### `features/35-local-backlog.feature` → build/backlog

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A new project created without a repository starts its Next steps with the Product Owner, who drafts its first issue |  | #35 | 19 | 7.6 | I open the project wizard › I choose to create a new project in the wizard |
| The Backlog of a project with no repository offers New issue…, which opens the Start panel on the issue workflow, and no Sync |  | #35 | 17 | 7.3 | I open the project wizard › I choose to create a new project in the wizard |
| In Português (Brasil), the Backlog and the Roadmap of a project with no repository no longer say it has none |  | #35 | 21 | 8.5 | I open "Settings" in the sidebar › I open the "General" settings tab |

### `features/36-ptbr-roadmap-card-assign-dialog.feature` → shell/language

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| In Português (Brasil), a Roadmap card shows its meters, its mode and its stations in Portuguese |  | #36 | 9 | 6.1 | the roadmap plans the item "Exportar pedidos em CSV" on the workflow "Feature" in "local" mode › I open "Setti |
| In Português (Brasil), the Assign dialog shows its workflow's settings in Portuguese |  | #36 | 10 | 7.0 | the backlog has the open issues "Exportar pedidos em CSV" and "Tema escuro" › I open "Settings" in the sidebar |
| In Português (Brasil), the Descoberta board's description names its columns in Portuguese |  | #36 | 7 | 5.4 | I open "Settings" in the sidebar › I open the "General" settings tab |

### `features/37-review-backlog-open-issues.feature` → build/project-wizard

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| The review's Backlog card counts and lists only the open, non-archived issues |  | #37 | 11 | 6.0 | a local git repository is ready to import › I open the project wizard |
| With only closed issues the review's Backlog card says there are no open issues |  | #37 | 12 | 5.9 | a local git repository is ready to import › I open the project wizard |

### `features/39-73-local-backlog-states.feature` → build/backlog

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| In Português (Brasil), the Backlog and the Roadmap of a project with no repository are a local backlog |  | #39 | 17 | 9.2 | the workspace has a project "diario-da-horta" with no repository and the open local issue "Anotar a colheita"  |
| In English, the Backlog of a project with no repository is a local backlog |  | #39 | 8 | 7.6 | the workspace has a project "garden-log" with no repository and the open local issue "Export the harvest" › I  |
| The issue run of a project with no repository names no platform |  | #39 | 10 | 7.7 | the workspace has a project "garden-log" with no repository and the open local issue "Export the harvest" › I  |
| A project with no repository lists its closed local issue as closed, and shows no push status after a local merge |  | #73 | 10 | 7.2 | the workspace has a project "garden-log" with no repository, the closed local issue "Add a contribution guide" |
| In Português (Brasil), a local merge of a project with no repository leaves no push status on the Backlog |  | #73 | 10 | 8.3 | the workspace has a project "diario-da-horta" with no repository, the closed local issue "Guia de contribuição |

### `features/40-repository-default-awaiting-acceptance.feature` → build/project-wizard

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| The wizard's analysis and review steps say the repository's default must be reviewed and accepted before it runs |  | #40 | 11 | 6.1 | a local git repository whose manifest declares its own workflow "ai-development-remote-hero" as its default is |
| Until the default is accepted, the project page asks for it and Start workflow opens on Feature with a hint linking to Definitions |  | #40 | 23 | 13.9 | the last workflow used is "test-backfill" › a local git repository whose manifest declares its own workflow "a |
| The Backlog's Assign dialog marks the workflow awaiting acceptance and does not open on it |  | #40 | 8 | 8.8 | the workspace has a project "hero-shop" whose repository declares its own workflow "ai-development-remote-hero |

### `features/41-ptbr-new-user-path.feature` → shell/language

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| In Português (Brasil), the Product Owner's simulated draft and the Descoberta board show no English |  | #41 | 23 | 9.6 | I accepted the idea "Tema escuro" in the Inbox › I open "Settings" in the sidebar |
| In Português (Brasil), a waiting Roadmap card and the Assign dialog's inputs show no English |  | #41 | 13 | 8.4 | the backlog has the open issues "Exportar pedidos em CSV" and "Tema escuro" › the roadmap's stage "Atrás de um |
| In Português (Brasil), the Run screen names its steps, its agents and its inputs in Portuguese |  | #41 | 10 | 7.9 | I open the Start panel › I pick "Validated" for "Validation" |

### `features/472-install-scripts.feature` → shell/shell-and-home

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A project of your own installs with its dependencies' scripts until you turn the setting on, and the setting is kept |  | #472 | 9 | 8.7 | I open "Projects" in the sidebar › I choose Edit on the project "demo-app" in the Projects screen |
| A run's start log names the commands it runs from the repository |  | #472 | 5 | 7.1 | I start a simulated run with the task "Add a /health endpoint" › I open the run details' "Events" tab |

### `features/50-project-checks.feature` → build/run

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| The project's settings show the checks found, and the owner's change is what the Start panel shows |  | #50 | 11 | 8.2 | the demo project has a lint script and a typecheck script, and no check script › I open "Projects" in the side |
| The Start panel of Fix shows the checks found before the run starts |  | #50 | 6 | 5.1 | the demo project has a lint script and a typecheck script, and no check script › I open the Start panel |
| Checks turned off in the project's settings show as off in the Start panel |  | #50 | 10 | 7.6 | the demo project has a lint script and a typecheck script, and no check script › I open "Projects" in the side |

### `features/568-platform-triggers.feature` → shell/settings

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| Turned on in Settings, the project page shows the repository's trigger rules |  | #568 | 12 | 8.3 | the workspace has a project "shop-api" whose repository declares these triggers: › I open "Settings" in the si |
| Triggers are off until the owner turns them on, and the project page says so |  | #568 | 9 | 8.0 | the workspace has a project "shop-api" whose repository declares these triggers: › I open "Settings" in the si |
| A rule naming a workflow the project does not have is reported as ignored |  | #568 | 9 | 8.4 | the workspace has a project "shop-api" whose repository declares these triggers: › I open "Settings" in the si |

### `features/70-ptbr-first-run-path.feature` → shell/language

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| In Português (Brasil), a Descoberta card's gaps, its interview and its history read in Portuguese |  | #70 | 10 | 5.8 | I open "Settings" in the sidebar › I open the "General" settings tab |
| In Português (Brasil), committing a Descoberta card to the backlog shows no English |  | #70 | 12 | 6.1 | the Discovery card "Exportar pedidos em CSV" waits in "Define", 90% clear with about 3 h of work › I open "Set |
| In Português (Brasil), resuming the roadmap with real runs warns about spending in Portuguese |  | #70 | 10 | 9.4 | I open "Settings" in the sidebar › I open the "General" settings tab |

### `features/740-settings-clis.feature` → shell/setup-and-clis

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| Agents & CLIs lists the CLIs with their status and actions, closes, and has no setup stepper |  | #740 | 7 | 6.5 | I open "Settings" in the sidebar › I open the "Agents & CLIs" settings tab |
| The wizard's CLI warning opens Agents & CLIs on the missing CLI, and closing it returns to the wizard's step |  | #740 | 13 | 12.1 | I open the project wizard › I choose to import a repository in the wizard |
| Install from Agents & CLIs shows its output in a console panel and checks the row again |  | #740 | 7 | 6.7 | I open "Settings" in the sidebar › I open the "Agents & CLIs" settings tab |

### `features/746-terminal-paste.feature` → build/run

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| Ctrl+V pastes into the terminal from the browser's paste, with no clipboard read and no error |  | #746 | 17 | 7.2 | the served engine has a project "demo-app" › the served engine's first-run Setup is done |
| A read-only terminal tab refuses a Ctrl+V paste with its message |  | #746 | 13 | 7.9 | the served engine has a project "demo-app" › the served engine's first-run Setup is done |
| A refused clipboard read says "Use Ctrl+V to paste", not the browser's error |  | #746 | 13 | 6.5 | the served engine has a project "demo-app" › the served engine's first-run Setup is done |

### `features/751-findings-remote-capture.feature` → shell/settings

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| In a browser tab on the engine server, Findings freezes the captured page and saves it |  | #751 | 14 | 13.2 | the served engine has a project "demo-app" › the served engine's first-run Setup is done |
| The desktop app in remote mode freezes the captured window and saves it with the finding |  | #751 | 12 | 4.7 | the window title says it runs on the remote engine › I open the findings view |
| A failed capture is told in Portuguese, the labels are Portuguese and the finding is still saved |  | #751 | 17 | 4.3 | the served engine has a project "demo-app" › the served engine's first-run Setup is done |

### `features/784-backlog-refresh-baseline.feature` → build/backlog

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| Right after the onboarding, the project's Backlog shows no refresh banner |  | #784 | 13 | 7.4 | a local git repository is ready to import › I open the project wizard |
| A project added days ago whose base got merges since shows the banner, counted since it was added |  | #784 | 7 | 7.8 | the workspace has a project "older-784" added 3 days ago whose base branch got 2 merges since › the backlog of |

### `features/79-84-import-push-and-kind.feature` → build/project-wizard

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| Importing a repository the clone cannot push to says so before the end, with the command to run and a button |  | #79 | 12 | 6.3 | a local git repository is ready to import › I open the project wizard |
| An imported repository that cannot push over HTTPS but can over SSH offers to switch to SSH |  | #198 | 12 | ~3.9 | a local git repository is ready to import › I open the project wizard |
| When SSH cannot push either, the push warning does not offer to switch to SSH and keeps the setup-git fix |  | #198 | 11 | ~3.4 | a local git repository is ready to import › I open the project wizard |
| The wizard says the repository was cloned over SSH because an SSH key was found |  | #198 | 7 | ~2.5 | a local git repository is ready to import › I open the project wizard |
| A run whose CI step opened no pull request says on its gate that no PR was opened, and why |  | #79 | 8 | 7.2 | I open the Start panel › I choose the workflow "feature" in the Start panel |
| A repository imported from a folder on this computer is cloned under its own folder's name |  | #84 | 10 | 5.8 | a local git repository in the folder "repos/eslint-js" is ready to import › I open the project wizard |
| A repository with only a README and a LICENSE is not shown as a backend |  | #84 | 12 | 6.5 | a local git repository with only a README and a LICENSE is ready to import › I open the project wizard |

### `features/790-791-project-workflow-kinds.feature` → build/product-owner

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A project imported from a repository with a default shows it as the default in the Product Owner's select |  | #790 | 16 | 7.6 | a local git repository whose manifest has "test-backfill" as its default workflow is ready to import › I open  |
| Settings no longer has a default development workflow |  | #790 | 5 | 4.6 | I open "Settings" in the sidebar › I open the "General" settings tab |
| A plan with a bug and a feature shows each one's kind, and the bug gets the project's Fix workflow in Remote mode |  | #791 | 16 | 8.6 | the workspace has a project "shop-api" whose repository declares its own workflow "shop-triage", with "feature |
| The kind control swaps a recommendation's workflow, and Other lists every workflow |  | #791 | 16 | 8.9 | the workspace has a project "shop-api" whose repository declares its own workflow "shop-triage", with "feature |
| The project page shows the Feature and Fix workflows, and the Product Owner follows a change |  | #791 | 14 | 8.8 | the workspace has a project "shop-api" whose repository declares its own workflow "shop-triage", with "feature |

### `features/83-ptbr-refactor-workflow-and-sidebar-gate.feature` → shell/language

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| In Português (Brasil), the Start panel on the Refactor workflow shows its description and its stations in Portuguese |  | #83 | 9 | 6.0 | I open "Settings" in the sidebar › I open the "General" settings tab |
| In Português (Brasil), the sidebar's run waiting at a gate reads "Aguardando você" |  | #83 | 10 | 7.1 | I open the Start panel › I pick "Validated" for "Validation" |

### `features/850-851-852-project-wizard-step3-review.feature` → build/project-wizard

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A new Local project leaves the city analysis for later with a reason, and the review shows the Local answer |  | #850 | 15 | 6.1 | I open the project wizard › I choose to create a new project in the wizard |
| Step 3's workflows come with the recommended Light work model picked, Standard and Full coming soon, and no files block |  | #851 | 15 | 6.9 | a local git repository with some code is ready to import › I open the project wizard |
| Analyze with AI is the recommended choice of the suggested workflows |  | #851 | 8 | 5.8 | a local git repository with some code is ready to import › I open the project wizard |
| While the project map runs, the review's City and Findings cards both say so and the city can still be opened |  | #852 | 14 | 5.9 | a local git repository with some code is ready to import › I open the project wizard |
| Creating a new project asks its kind instead of offering to detect it from the files |  | #57 | 10 | 5.8 | I open the project wizard › I choose to create a new project in the wizard |
| Importing a repository keeps "Detect from the files" as its kind |  | #57 | 9 | 5.9 | a local git repository is ready to import › I open the project wizard |
| The kind picked for a new project is saved, and its project page goes by it |  | #57 | 12 | 6.2 | I open the project wizard › I choose to create a new project in the wizard |

### `features/90-outside-issues.feature` → build/backlog

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| An issue opened by an outsider shows the outside badge on the Backlog, an issue of the owner shows none |  | #90 | 7 | ~5.2 | the backlog has the issue "Show the run cost in the header" opened by the owner › the backlog has the issue "A |
| A well-written outside issue shows the Product Owner's verdict and enters the roadmap once the owner approves it |  | #90 | 18 | ~11.4 | the backlog has the issue "Export the run list as CSV" opened by the outsider "stranger42", saying: › I open " |
| An outside issue suspected of prompt injection is quarantined with the verdict's reasons and stays off the roadmap |  | #90 | 14 | ~72.6 | the backlog has the issue "Speed up the run list" opened by the outsider "stranger42", saying: › I open "Backl |

### `features/97-orchestrator-ai-choice.feature` → shell/setup-and-clis

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| Picking Codex as the orchestrator in the Setup runs a simulated fix on Codex's models |  | #97 | 19 | ~6.9 | I open "Settings" in the sidebar › I open the "Agents & CLIs" settings tab |
| A Codex that is not signed in cannot be chosen, and Grok Build offers no orchestrator choice |  | #97 | 11 | ~4.4 | I open "Settings" in the sidebar › I open the "Agents & CLIs" settings tab |
| Settings › Agents & CLIs shows the orchestrator choice and keeps a change to Codex |  | #97 | 10 | ~6.4 | I open "Settings" in the sidebar › I open the "Agents & CLIs" settings tab |

### `features/98-local-folder-any-folder.feature` → build/project-wizard

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A plain folder with files and no git gets a new repository from a copy of its files, and goes on to the analysis |  | #98 | 11 | ~6.7 | a local folder that is not a git repository is ready to import › I open the project wizard |
| A folder that is already a git repository with a commit is still cloned |  | #98 | 7 | ~5.3 | a local git repository is ready to import › I open the project wizard |
| A folder that does not exist says so and keeps Next off |  | #98 | 7 | ~5.3 | a local folder that does not exist is ready to import › I open the project wizard |

### `features/account.feature` → shell/settings

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| The sign-in screen says the account only counts the people using the app |  | #315 | 4 | 4.2 | the app asks me to sign in |
| The account chip shows only my name and no screen mentions a trial or a plan |  | #315 | 6 | 19.5 | I am signed in as "Ada Lovelace" with the email "ada@example.com" › I open the account chip |
| An account whose old trial has ended does not stop a run | @quarantine | #315 | 6 | ~5.0 | I am signed in as "Ada Lovelace" with the email "ada@example.com" and an ended trial › I start a simulated run |

### `features/agent-chat.feature` → ai/agents-and-oracle

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| The Oracle's text box is empty right after Send and the message shows at once |  | #274 | 8 | 6.3 | I open "Backlog" in the sidebar › I open the Oracle |
| The Product Owner's text box is empty right after Ask, in the same chat as the Oracle's |  | #274 | 8 | 5.4 | I open "Backlog" in the sidebar › I open the Product Owner |
| The Supervisor chat's text box is empty right after Send, in the same chat as the Oracle's |  | #274 | 7 | 8.5 | I open the Supervisor chat › I send the message "Why did the last run stop?" to the "Supervisor" chat |

### `features/agent-inbox.feature` → ai/agents-and-oracle

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| The Product Owner's drawer shows the Oracle's request to add an issue to the roadmap, and its result |  | #240 | 9 | 5.0 | the backlog has the open issues "Export the run log as CSV" and "Show the run's branch in the header" › the Or |
| The Supervisor chat shows the Oracle's request to restart the dispatch, and its result |  | #240 | 6 | 6.2 | the Oracle asked the Supervisor to restart the dispatch because "The roadmap stopped after a refused start" ›  |
| A failed request to the Supervisor shows its error in the Supervisor chat |  | #240 | 7 | 6.5 | the Oracle asked the Supervisor to stop the run "20260101-000000-nosuchrun" because "It looks stuck" › the req |
| The Oracle routes adding an issue to the roadmap to the Product Owner, which does it |  | #241 | 14 | 8.4 | the backlog has the open issues "Export the run log as CSV" and "Show the run's branch in the header" › the Or |
| A run retry the Oracle routes to the Supervisor waits for the owner's click in the Supervisor chat, not in the Oracle's |  | #241 | 10 | 8.1 | a finished demo run "res00225" with a result summary, screenshots, tests, reports, process and internal files  |
| The Oracle cannot get a human gate answered through the Supervisor | @quarantine | #241 | 6 | ~5.3 | I start a simulated run with the task "Add a /health endpoint" › a gate card waits for my approval |

### `features/agent-providers.feature` → shell/setup-and-clis

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| The Start panel lists the workflow's agents with their defaults, and a change applies to that run only | @quarantine | #262 | 12 | ~8.3 | I choose the workflow "feature" in the Start panel › I set the Start panel's agent "Developer" to "codex" with |
| An agent whose provider hit its usage limit falls back to the next provider, and the owner is told |  | #262 | 11 | 9.3 | a simulated AI Development run is open whose "developer" on "codex · gpt-6-luna" hits its usage limit once and |
| With no fallback left, the run fails with the provider's message |  | #262 | 8 | 8.2 | the demo project has a finished AI Development run "lim00262" whose developer on "codex · gpt-6-luna" hit "You |
| The owner adds a second Claude account and sees how to log it in |  | #312 | 12 | 6.6 | the workspace has the "claude" account "Claude A" › I open "Settings" in the sidebar |
| A turn whose Claude account hit its usage limit moves to the next Claude account |  | #312 | 6 | 5.5 | a simulated AI Development run is open where the "claude" account "Claude A" hits its usage limit and "Claude  |
| With no account and no fallback left, the run waits for credits |  | #312 | 6 | 4.6 | a simulated AI Development run is open where both "claude" accounts "Claude A" and "Claude B" hit their usage  |

### `features/agents-window.feature` → ai/agents-and-oracle

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| "Open in a window" opens the Agents window on the Oracle |  | #263 | 6 | 8.3 | I open the Oracle › I open the Agents window from the "Oracle" drawer |
| A message sent from the Agents window is the drawer's conversation too |  | #263 | 9 | 9.1 | I open "Backlog" in the sidebar › I open the Product Owner |
| The Agents window's header shows the Oracle's model |  | #77 | 5 | ~7.7 | I open the Agents window with Ctrl+Shift+A › I pick "Oracle" in the Agents window |
| The Agents window's header never shows a model the Oracle does not use |  | #77 | 7 | ~7.7 | I open the Oracle › I open the Agents window from the "Oracle" drawer |
| Opening and closing the Agents window, then a project's page, leaves no run listener behind |  | #76 | 9 | 9.4 | I open "Projects" in the sidebar › I note how many listeners follow the runs |
| The Agents window on the Oracle looks like its baseline in the <theme> theme | @visual | #263 | 5 | ~4.2 | I open the Oracle › I open the Agents window from the "Oracle" drawer |

### `features/app.feature` → shell/shell-and-home

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| The app opens with its sidebar and nothing running | @smoke | #222 | 7 | 5.1 | (launch only) |
| A failed app update leaves a banner with the command to go back, kept until dismissed |  | #222 #279 | 10 | 12.4 | an app update from "febef8b" to "5d9be33" was started 10 minutes ago without finishing › I reload the app |
| Home is shown promptly when the app opens and I can move on at once |  | #222 #389 | 5 | 4.2 | I open "Backlog" in the sidebar |
| The usage widget and the 24/7 chip load after Home, showing a loading state meanwhile |  | #222 #389 | 6 | 4.2 | (launch only) |
| A file dropped outside the drop boxes does not replace the app |  | #222 #466 | 5 | 6.0 | I drop an HTML file onto the Home screen, outside any drop box |
| Starting the app writes no listener leak warning in its log |  | #222 #76 | 3 | 3.6 | (launch only) |

### `features/codex-run-screens.feature` → build/run

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A Codex turn on a ChatGPT account shows its cost as unknown, never $0.00, and the run's total says it is partial |  | #117 | 16 | ~7.7 | the demo project has a finished real run "cdx00117" › its "developer" turn ran on Codex "gpt-6-luna" on a Chat |
| A skipped Rule checks step reads Skipped, and the Codex turn is tagged with its CLI and model |  | #117 | 10 | ~6.3 | the demo project has a finished AI Development run "skp00117" › its "developer" turn ran on Codex "gpt-6-luna" |
| In Português (Brasil), the Run screen of a Codex run shows no English labels |  | #117 | 15 | ~7.2 | I open "Settings" in the sidebar › I open the "Agents & CLIs" settings tab |

### `features/control-channel.feature` → shell/settings

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| The control channel is on by default and says human gates stay closed |  | #336 #32 | 7 | 4.6 | I open "Settings" in the sidebar › I open the "Execution" settings tab |
| A control channel the owner turned off stays off |  | #32 | 6 | 4.6 | I open "Settings" in the sidebar › I open the "Execution" settings tab |
| Unticking the control channel on by default removes the endpoint file |  | #32 | 8 | 4.7 | I open "Settings" in the sidebar › I open the "Execution" settings tab |
| Turning the control channel on shows its port and writes the endpoint file |  | #336 | 6 | 4.7 | I open "Settings" in the sidebar › I open the "Execution" settings tab |
| Turning the control channel off again removes the endpoint file |  | #336 | 9 | 5.1 | I open "Settings" in the sidebar › I open the "Execution" settings tab |
| With the control channel on, Settings shows the craftorio-ctl path to copy |  | #342 | 7 | 5.0 | I open "Settings" in the sidebar › I open the "Execution" settings tab |
| With the control channel off, Settings offers no craftorio-ctl path |  | #342 | 7 | 5.1 | I open "Settings" in the sidebar › I open the "Execution" settings tab |

### `features/display-names.feature` → shell/shell-and-home

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A roadmap card's progress names its step readably, the step id in its tooltip |  | #245 | 7 | 5.4 | the running demo run "run00016" has moved on to the step "acceptance_tests" › I open "Backlog" in the sidebar |
| The run list's progress strip names the steps readably, the step ids in their tooltips |  | #245 #362 | 6 | 7.4 | I open "Runs" in the sidebar › I search the runs for "run00016" |
| The run chat's step tags name the steps readably, the step ids in their tooltips | @quarantine | #245 | 7 | ~5.3 | I start a simulated run with the task "Add a /health endpoint" › I switch the run to its chat |

### `features/engine-connection-security.feature` → shell/settings

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| Without encryption on this computer, the engine connection page warns that the token is stored unencrypted |  | #479 | 8 | 5.1 | this computer cannot encrypt the engine token › I open "Settings" in the sidebar |
| With encryption on this computer, the engine connection page shows no unencrypted-token warning | @quarantine | #479 | 7 | ~5.4 | I open "Settings" in the sidebar › I open the "Execution" settings tab |

### `features/engine-version.feature` → shell/settings

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| The desktop app shows no engine version banner |  | #339 | 2 | 4.2 | (launch only) |
| The browser UI served by its own engine shows no engine version banner |  | #339 | 3 | 2.4 | I open the served UI in the browser |
| An engine with another interface shows a banner with a Reload button |  | #339 | 8 | 5.9 | the served engine reports version "9.9.9" with interface "99" › I open the served UI in the browser |

### `features/findings.feature` → shell/settings

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A finding marked with three numbered pins and a note is saved and listed in Settings |  | #361 | 14 | 6.3 | I open the findings view › I choose the "Pin" marking tool |
| Escape cancels a finding and nothing is saved |  | #361 | 9 | 5.5 | I open the findings view › I choose the "Pin" marking tool |
| A finding filed as an issue reaches the Product Owner's inbox |  | #361 | 15 | 6.3 | I open the findings view › I choose the "Pin" marking tool |

### `features/header.feature` → shell/shell-and-home

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| The header reads project, 24/7, usage, Oracle, bell, and the account last, without the run's controls | @quarantine | #412 | 5 | ~5.4 | I am signed in as "Ada Lovelace" with the email "ada@example.com" |
| A live run's Stop and Pause after current step are at the right end of its tab row, not in the header |  | #412 | 5 | 5.9 | I start a simulated run with the task "Add a /health endpoint" › an agent's turn of the run is under way |

### `features/home.feature` → shell/shell-and-home

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| Home opens on the flow overview with the stage counts and what needs me | @smoke | #255 | 10 | 5.2 | I open the Oracle |
| Analytics is a tab of Home with its own tabs, no longer in the menu |  | #255 | 8 | 5.2 | I open the "Analytics" tab of Home › I open the "Run" Analytics tab |
| A stage's count opens its screen |  | #255 | 6 | 5.5 | I open the "Running" stage of the flow › I open "Home" in the sidebar |

### `features/image-viewer.feature` → shell/shell-and-home

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| The arrow keys move to the next image of the run |  | #182 | 13 | 6.1 | a finished demo run "img00182" with 3 screenshots, the second an original/modified pair › I open the demo run  |
| The first image does not wrap to the last one |  | #182 | 13 | 6.3 | a finished demo run "img00182" with 3 screenshots, the second an original/modified pair › I open the demo run  |
| A run with a single image shows no arrows and no counter |  | #182 | 7 | 6.0 | a finished demo run "one00182" with a single screenshot pair › I open the demo run "one00182" |

### `features/interface-language.feature` → shell/language

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| With Português (Brasil) as the interface language, the Backlog shows no English label |  | #330 | 8 | 6.0 | I open "Settings" in the sidebar › I open the "General" settings tab |
| With Português (Brasil) as the interface language, the run list and its status badges are translated |  | #330 | 8 | 8.2 | I open "Settings" in the sidebar › I open the "General" settings tab |
| Switching the interface back to English restores a screen's English labels without a restart |  | #330 | 11 | 6.8 | I open "Settings" in the sidebar › I open the "General" settings tab |
| With Português (Brasil) as the interface language, the Product Owner's live turn is in Portuguese |  | #423 | 10 | 9.0 | I open "Settings" in the sidebar › I open the "General" settings tab |
| The app under test opens in English whatever the computer's language |  | #444 | 7 | 5.1 | I open "Settings" in the sidebar › I open the "General" settings tab |
| The browser on a served UI opens in English whatever the computer's language |  | #444 | 4 | 2.3 | I open the served UI in the browser |
| In English the Product Owner's live turn still reads in English |  | #423 | 7 | 8.3 | I open "Backlog" in the sidebar › I open the Product Owner |

### `features/live-updates.feature` → shell/shell-and-home

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A gate I answer shows answered at once, even when no live update arrives |  | #603 | 13 | 6.1 | the served engine has a project "demo-app" › the browser's live updates from the engine go through a relay I c |
| Answering a gate already answered elsewhere says when it was answered, not an error | @quarantine | #603 | 13 | ~6.4 | the served engine has a project "demo-app" › the browser's live updates from the engine go through a relay I c |
| A dropped live connection shows a reconnecting indicator that clears once the window reconnects |  | #603 | 7 | 4.0 | the browser's live updates from the engine go through a relay I control › I open the served UI in the browser |

### `features/monitor.feature` → shell/shell-and-home

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| The Monitor group holds Errors and Night watch, and Errors lists a simulated 500 grouped, with its sources and automation | @smoke | #634 | 13 | 5.9 | the demo project's production log records a 500 on "POST /api/checkout" 3 times, from "checkout.js:412" › the  |
| A simulated 500, diagnosed, becomes an Inbox card with its diagnosis |  | #634 | 11 | 4.7 | the demo project's production log records a 500 on "POST /api/checkout" 3 times, from "checkout.js:412" › the  |
| "Propose fix" starts a fix run that stops at the gate |  | #634 | 10 | 4.8 | the demo project's production log records a 500 on "POST /api/checkout" 3 times, from "checkout.js:412" › the  |
| An error tied to an item shows in the item's Maintain stage and opens a new intent that links back |  | #650 | 16 | 5.9 | the demo project's repository has the item "checkout" with an accepted intent › the demo project's production  |

### `features/narrow-panels.feature` → shell/shell-and-home

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| In <language>, the suite card keeps its text inside the run's side column at the minimum window size |  | #443 | 5 | ~4.5 | the demo project has a finished AI Development run "nar00443" whose suite ran only affected test files with lo |
| A gate card keeps its text and buttons inside it at the minimum window size | @quarantine | #443 | 4 | ~7.6 | I start a simulated run with the task "Add a /health endpoint that reports the database, the queue, the cache  |
| In <language>, the run list's status pills stay on one line and long titles end in "…" |  | #437 | 7 | ~4.2 | the demo project has a finished AI Development run "pil00437" whose title is too long for its row › I open the |
| In Português (Brasil), the status pills use short labels |  | #437 | 5 | 11.5 | I open the runs list |

### `features/navigation.feature` → shell/shell-and-home

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| The sidebar groups the screens in the order of the flow, and a collapsed group stays collapsed | @smoke | #254 | 10 | 10.2 | I open "Pipelines" in the sidebar › I collapse the "Workflows" menu group |
| Choosing a project in the header shows that project's Backlog at once |  | #254 | 9 | 7.8 | the workspace has a second project "billing-service" whose backlog has the open issue "Refund a failed payment |
| The header holds the Oracle and the notifications bell |  | #254 | 6 | 4.6 | I open the notifications from the header bell |
| No screen shows a Supervisor button in the header |  | #264 | 2 | 17.3 | (launch only) |
| The Workflows screen opens the Supervisor chat as a drawer on the right |  | #264 | 7 | 6.1 | the Oracle asked the Supervisor to restart the dispatch because "The roadmap stopped after a refused start" ›  |
| The Supervisor's round button opens its drawer from the Definitions and Builder tabs |  | #409 | 12 | 7.8 | I open "Definitions" in the sidebar › I open the Supervisor from its round button |
| In a short window with every group open, the runs stay in view, pinned under the menu | @quarantine | #411 | 12 | ~3.7 | concurrent runs are on › I start a simulated run with the task "Add a /health endpoint" |
| Scrolling the menu to its end reaches Settings and leaves the runs where they are | @quarantine | #411 | 12 | ~3.7 | concurrent runs are on › I start a simulated run with the task "Add a /health endpoint" |
| The sidebar of a short window with two runs and one gate looks like its baseline | @visual @quarantine | #411 | 10 | ~3.1 | concurrent runs are on › I start a simulated run with the task "Add a /health endpoint" |

### `features/onboarding.feature` → build/project-wizard

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| Importing a repository I cannot reach says why and offers to edit the URL |  | #641 | 8 | ~2.5 | I open the project wizard › I choose to import a repository in the wizard |
| The analysis step shows its cost before anything starts, and leaving it for later reaches the review |  | #641 | 13 | 6.5 | a local git repository is ready to import › I open the project wizard |
| The progress tray keeps following the import after the wizard is closed |  | #641 | 9 | 10.3 | a local git repository is ready to import › I open the project wizard |
| The review shows the city and the backlogs, and Finish keeps the idea |  | #642 #730 | 23 | 8.5 | a local git repository with some code is ready to import › I open the project wizard |
| Finish does not wait for an analysis that is still running |  | #642 | 14 | 6.6 | a local git repository with some code is ready to import › I open the project wizard |
| The Next steps card leads to its screens and stays gone once dismissed |  | #642 | 22 | 11.9 | a local git repository is ready to import › I open the project wizard |
| From the empty Home, a sample repository becomes a project with its city, its backlog and the Next steps card | @smoke | #644 | 21 | 9.4 | a local git repository with some code is ready to import › I skip the Setup and confirm |
| From the empty Home, a repository the app cannot reach shows why, and editing the URL imports a reachable one |  | #644 | 14 | ~7.6 | a local git repository is ready to import › I skip the Setup and confirm |
| The wizard's first step shows the numbered steps, the three cards with their icon and points, the other source and Cancel and Next |  | #669 | 14 | 6.8 | I open the project wizard › I pick the wizard's "Use a local repository" card |
| Import from any git URL leads to the Repository step's git URL field |  | #669 | 5 | 4.6 | I open the project wizard › I choose the other source "Import from any git URL" in the wizard |
| Cancel closes the wizard and returns to the screen it was opened from |  | #669 | 7 | 4.6 | I open "Projects" in the sidebar › I choose New project in the Projects screen's header |
| The Analysis & workflows step shows the ways of working profile and suggests feature, fix, release and CI with their reasons |  | #630 | 15 | 7.7 | a local git repository with some code is ready to import › I open the project wizard |
| Creating a new project makes a git repository with a first commit on main and goes on to the workflows |  | #632 | 17 | 6.1 | I open the project wizard › I choose to create a new project in the wizard |
| Without a signed-in GitHub or GitLab CLI the private repository cannot be ticked and the project is created locally only |  | #632 | 9 | 5.2 | I open the project wizard › I choose to create a new project in the wizard |
| An empty project with other answers needs a name first, then is created with git init only |  | #632 | 15 | 6.0 | I open the project wizard › I choose to create a new project in the wizard |
| Analyzing the repository hides the waiting workflows under the analyzing overlay, and Continue unlocks once the analysis is asked for | @visual | #725 | 13 | ~7.4 | a local git repository with some code is ready to import › I open the project wizard |
| Defining the workflows manually shows them ready to change at once, and Continue becomes available |  | #725 | 14 | 7.6 | a local git repository with some code is ready to import › I open the project wizard |
| A paid analysis that failed says why and offers to retry it, and Continue stays available |  | #725 #730 | 11 | 6.1 | a local git repository with some code is ready to import › I open the project wizard |
| With the interface in Português (Brasil), the suggested workflows read in Portuguese with their "Por quê:" label |  | #726 | 15 | 8.6 | a local git repository with some code is ready to import › I open "Settings" in the sidebar |
| Switching the interface language with the wizard open re-renders the suggested workflows and keeps the pick |  | #726 | 14 | 9.8 | a local git repository with some code is ready to import › I open the project wizard |
| Open the city after the analysis lands on the project's City drawn from its plan, and Analyze only refreshes it | @quarantine | #731 | 19 | ~11.4 | a local git repository with some code is ready to import › I open the project wizard |
| After the onboarding's analysis, the project's City tab already has its city plan |  | #731 #730 | 15 | 7.6 | a local git repository with some code is ready to import › I open the project wizard |
| A city plan that could not be drawn says why on the project map's row and offers to retry it |  | #731 | 11 | 6.4 | a local git repository with some code is ready to import › I open the project wizard |
| The analysis has no refactor ranking row, and the review lists the Oracle's findings with their Create issue buttons |  | #730 | 16 | 6.9 | a local git repository with some code is ready to import › I open the project wizard |
| While an import runs the wizard shows its progress and the tray stays hidden, never covering the wizard's action |  | #724 | 9 | 5.2 | a local git repository is ready to import › I open the project wizard |
| Closing the wizard while an import runs shows the import in the progress tray |  | #724 | 9 | 5.4 | a local git repository is ready to import › I open the project wizard |
| An import that ends after the wizard closed leaves the tray and says so with a way to open the project |  | #724 | 12 | 18.8 | a local git repository is ready to import › I open the project wizard |
| Pasting a repository URL names the project after the repository |  | #739 | 5 | 5.3 | I open the project wizard › I choose to import a repository in the wizard |
| A project name the owner typed is kept when the repository URL changes |  | #739 | 8 | 5.8 | I open the project wizard › I choose to import a repository in the wizard |
| Next clones in place and goes on to the analysis step, the wizard keeping its size |  | #743 | 13 | 13.8 | a local git repository is ready to import › I open the project wizard |
| The Next steps card starts with "Create an issue with the PO", whose "Open the PO" opens the Product Owner on an issue for the project |  | #744 | 14 | 7.3 | a local git repository is ready to import › I open the project wizard |
| With no refactor proposals the Next steps card has no refactors step |  | #744 | 11 | 6.8 | a local git repository is ready to import › I open the project wizard |
| A step of the Next steps card that cannot be used yet says why, in its tooltip and in a visible line |  | #744 | 12 | 7.1 | a local git repository of a web front end is ready to import › I open the project wizard |
| Importing a repository I can't push to suggests a fork, and Create a fork picks the Fork + PR way of working |  | #738 | 11 | 6.0 | a local git repository is ready to import › I open the project wizard |
| Choosing to work locally on a repository I can't push to picks the Local way of working, with no pull request |  | #738 | 12 | 6.1 | a local git repository is ready to import › I open the project wizard |
| Importing a repository I can push to does not suggest a fork |  | #738 | 8 | 5.4 | a local git repository is ready to import › I open the project wizard |
| The Analysis & workflows step shows how the work is documented, Light picked, Standard and Full coming soon | @visual | #633 | 16 | ~7.4 | a local git repository with some code is ready to import › I open the project wizard |
| The work model of the wizard is kept when the onboarding is resumed from the Projects screen |  | #633 | 17 | 7.2 | a local git repository with some code is ready to import › I open "Projects" in the sidebar |
| Step 4 shows the language bar, the detected project type and the Backlog card's last activity line |  | #781 | 13 | 6.5 | a local git repository with some code is ready to import › I open the project wizard |
| Finishing the onboarding opens the project page without the Start panel, the analysis still running in the tray |  | #846 | 14 | 8.5 | a local git repository with some code is ready to import › I open the project wizard |
| Starting analyze-project while the onboarding's analysis runs says one is already running and starts no second one |  | #846 | 16 | 9.0 | a local git repository with some code is ready to import › I open the project wizard |
| Typing part of a repository's name lists only the matching repository, even one older than the 5 newest |  | #848 | 5 | 5.0 | I open the project wizard › I choose to import a repository in the wizard |
| With the repository filter emptied again the list shows the 5 newest repositories |  | #848 | 7 | 5.6 | I open the project wizard › I choose to import a repository in the wizard |
| The URL field does not filter the list, a filter that matches no repository shows no list, and Next still imports the typed URL |  | #848 | 13 | 6.4 | a local git repository is ready to import › I open the project wizard |
| Importing a GitHub repository whose Issues are turned off says so on the review and in the Backlog, and the project still opens |  | #845 | 19 | 8.0 | a local git repository is ready to import › I open the project wizard |
| A network failure while reading a GitHub repository's issues still says why and offers Retry |  | #845 | 10 | 6.1 | a local git repository is ready to import › I open the project wizard |
| A backend project with an idea in its Inbox sees the idea step done and no screenshots step |  | #22 | 7 | 8.0 | the workspace has a just-onboarded "backend" project "api-22" with the idea "Export orders as CSV" in its Inbo |
| A frontend project with no idea yet is still offered the Inbox and the screenshots step |  | #22 | 7 | 7.9 | the workspace has a just-onboarded "frontend" project "web-22" with no idea in its Inbox › I open "Projects" i |
| The Feature workflow card of a project working "Local merge · code first" does not describe tests first |  | #22 | 7 | 7.7 | the workspace has a just-onboarded "backend" project "code-22" whose Feature workflow is "Local merge · code f |
| An imported repository detected as backend sees no screenshots step |  | #75 | 15 | 8.4 | a local git repository with some code is ready to import › I open the project wizard |
| A new project created as backend sees no screenshots step |  | #75 | 13 | 7.9 | I open the project wizard › I choose to create a new project in the wizard |
| A backend project changed to frontend in Ways of working is offered the screenshots step again |  | #75 | 13 | 10.6 | the workspace has a just-onboarded "backend" project "kind-75" with no idea in its Inbox › I open "Projects" i |
| Creating a project without a repository writes no error in the app's log |  | #76 | 11 | 5.8 | I open the project wizard › I choose to create a new project in the wizard |
| The analysis step shows what the analyses may cost before anything runs, and the review what each analysis cost |  | #74 | 16 | 6.2 | a local git repository with some code is ready to import › I open the project wizard |
| Leaving the analysis for later reaches a review with no cost, the profile's Oracle turn included |  | #74 | 12 | 6.3 | a local git repository with some code is ready to import › I open the project wizard |
| In Português (Brasil), the profile is not "grátis" when the Oracle may complete it, and the review says the total |  | #74 | 17 | 7.2 | a local git repository with some code is ready to import › I open "Settings" in the sidebar |

### `features/phone-gates.feature` → shell/settings

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A note written under one choice is not pre-filled under another, and comes back under its own choice |  | #819 | 20 | 6.1 | the served engine's first-run Setup is done › the served engine has a project "demo-app" |
| A pairing error stays on the phone after <interruption>, while the phone stays unpaired |  | #819 | 9 | ~2.2 | the gates page for phones is served › I open the gates page on my phone without pairing it |

### `features/pulls.feature` → build/run-pull-requests

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| The PRs screen groups the simulated pull requests by what they need and merges a ready one |  | #812 | 12 | 9.3 | I open "PRs" in the sidebar › I merge the pull request #101 from the PRs screen |
| Stacked pull requests sit together in their merge order and only the bottom one offers Merge |  | #812 | 6 | 8.1 | I open "PRs" in the sidebar |
| A project with no open pull request shows an empty PRs screen and no count in the menu |  | #812 | 5 | 7.4 | I open "PRs" in the sidebar |

### `features/release-update.feature` → shell/settings

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A new stable release is announced with its changelog, Update now and Later |  | #171 | 4 | ~1.2 | (launch only) |
| Later hides the release banner, and the same version does not bring it back |  | #171 | 6 | ~2.8 | the release banner says "New version 9.9.0 available" › I choose "Later" on the release banner |
| Settings › About shows the release check switch, on, and the last check's time and result |  | #171 | 5 | ~2.2 | I open "Settings" in the sidebar › I open the "About" settings tab |

### `features/remote-engine.feature` → shell/settings

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A plain http address on the local network is refused and nothing connects |  | #480 | 9 | 5.0 | I open "Settings" in the sidebar › I open the "Execution" settings tab |
| Allowing an insecure connection shows a warning |  | #480 | 7 | 4.9 | I open "Settings" in the sidebar › I open the "Execution" settings tab |
| A loopback http address needs no insecure opt-in |  | #480 | 7 | 4.8 | I open "Settings" in the sidebar › I open the "Execution" settings tab |

### `features/resume.feature` → build/runs-list

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| The resume dialog preselects the failed step and shows the model choice |  | #799 #56 | 10 | 7.9 | the demo project has a Feature run "res00799" that failed at Develop on "Fable 5.1" with the effort "High" › I |
| A run saved on an older model is resumed on it |  | #56 | 11 | 9.9 | the demo project has a Feature run "old00056" that failed at Develop on "Fable 5.1" with the effort "High" › I |
| A run stopped by a weekly limit says so and offers its step |  | #799 | 8 | 8.3 | the demo project has a Feature run "lim00799" stopped at Develop by "You've hit your weekly limit" with a deve |
| The owner changes the Developer model and the new run uses it while the failed run keeps its own |  | #799 #56 | 16 | 11.1 | the demo project has a Feature run "mod00799" that failed at Develop on "Opus 5.5" with the effort "High" › I  |

### `features/run-3d-view.feature` → build/run

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A finished run's 3D view stays still once drawn | @quarantine | #388 | 9 | ~5.9 | the demo project has a finished AI Development run "fin00388" › its "developer" turn ran on the known model "c |
| A live run's 3D view keeps drawing, and closing it stops the drawing and removes its canvas | @quarantine | #388 | 9 | ~5.6 | I start a simulated run with the task "Add a /health endpoint" › an agent's turn of the run is under way |
| A live run's 3D view stops drawing while the window is minimised and draws again once restored | @quarantine | #388 | 9 | ~5.6 | I start a simulated run with the task "Add a /health endpoint" › an agent's turn of the run is under way |
| The 3D view's HUD shows the run's tokens and the cost per million tokens | @quarantine | #833 | 10 | ~6.2 | the demo project has a finished AI Development run "tok00833" › its "developer" turn ran on the known model "c |
| The 3D view's Tokens card comes right after the Cost card and Elapsed stays last | @quarantine | #833 | 8 | ~5.6 | the demo project has a finished AI Development run "ord00833" › its "developer" turn ran on the known model "c |

### `features/secret-scan.feature` → build/run

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| The Setup of a machine without gitleaks lists it as optional, with its install command |  | #49 | 7 | 4.2 | I go to the Setup's next step |
| A run on a machine without gitleaks goes on, and its gate says the secrets were not scanned |  | #49 | 6 | 5.6 | I open the Start panel › I pick "Validated" for "Validation" |
| The Start panel lets a project with its own scan turn the secret scan off |  | #49 | 5 | 5.2 | I open the Start panel › I choose the workflow "feature" in the Start panel |

### `features/settings.feature` → shell/settings

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| Settings shows a pairing code and a QR code for the phone gates page, with the setup steps |  | #226 | 8 | 5.0 | I open "Settings" in the sidebar › I open the "Phone gates" settings tab |
| The paired devices list says when no phone is paired yet |  | #226 | 5 | 4.5 | I open "Settings" in the sidebar › I open the "Phone gates" settings tab |
| Turned on, the memory guard gives its limit in GB for this machine |  | #276 | 8 | ~5.0 | I open "Settings" in the sidebar › I open the "Execution" settings tab |
| A new memory guard limit is kept after the app reloads |  | #276 | 9 | 7.7 | I open "Settings" in the sidebar › I open the "Execution" settings tab |
| A memory guard limit out of range shows an error and is not saved |  | #276 | 10 | 7.9 | I open "Settings" in the sidebar › I open the "Execution" settings tab |
| In a fresh workspace, Settings › Execution shows the memory guard off, its limit and floor hidden |  | #129 | 5 | ~5.0 | I open "Settings" in the sidebar › I open the "Execution" settings tab |
| In a workspace that never saved the memory guard, turning it on shows a 25% limit and a 10% floor, and it stays on |  | #129 | 12 | ~8.0 | the workspace never saved its "memory guard setting" › I open "Settings" in the sidebar |
| Concurrent runs sizes the runs and test workers from this machine, in auto state |  | #367 | 7 | 4.6 | I open "Settings" in the sidebar › I open the "Execution" settings tab |
| A manual maximum wins over the machine profile until I go back to auto |  | #367 | 14 | 8.4 | I open "Settings" in the sidebar › I open the "Execution" settings tab |
| "Use these values" fills the maximum concurrent runs from the machine profile |  | #367 | 5 | 4.4 | I open "Settings" in the sidebar › I open the "Execution" settings tab |
| The time zone is the computer's until another is chosen, and the choice is kept |  | #273 | 12 | 7.8 | I open "Settings" in the sidebar › I open the "General" settings tab |
| The run list shows a run's start time in the chosen time zone |  | #273 | 14 | 9.0 | the demo workspace gains a finished run "tzr00273" started at "01:14" UTC three days ago › I open "Settings" i |
| A run's start time says which time zone it is in |  | #273 | 9 | 7.8 | the demo workspace gains a finished run "tzt00273" started at "01:14" UTC three days ago › I open "Settings" i |
| The time zone list has a search box that narrows the zones offered |  | #383 | 6 | 4.9 | I open "Settings" in the sidebar › I open the "General" settings tab |
| The AI agents language is the interface's until another is chosen, from the list of languages |  | #327 | 6 | 4.8 | I open "Settings" in the sidebar › I open the "General" settings tab |
| A language chosen for the AI agents is kept after the app reloads |  | #327 | 9 | 9.0 | I open "Settings" in the sidebar › I open the "General" settings tab |
| The Issues language is the interface's by default, and its help names issues, PR descriptions and commit messages |  | #328 | 6 | ~5.2 | I open "Settings" in the sidebar › I open the "General" settings tab |
| A language chosen for issues is kept after the app reloads |  | #328 | 9 | 9.1 | I open "Settings" in the sidebar › I open the "General" settings tab |
| The Interface language is English in E2E, from the languages that have a catalog |  | #329 | 5 | 4.6 | I open "Settings" in the sidebar › I open the "General" settings tab |
| Choosing Português (Brasil) for the interface translates the sidebar and Settings at once, and is kept |  | #329 | 12 | 8.3 | I open "Settings" in the sidebar › I open the "General" settings tab |
| Switching the interface back to English restores the English text at once |  | #329 | 11 | 5.8 | I open "Settings" in the sidebar › I open the "General" settings tab |
| With Português (Brasil) as the interface, the AI agents' default option names Português (Brasil) |  | #424 | 5 | 5.0 | I open "Settings" in the sidebar › I open the "General" settings tab |
| Switching the interface back to English, the AI agents' default option names English at once |  | #424 | 8 | 5.5 | I open "Settings" in the sidebar › I open the "General" settings tab |
| Settings › Execution offers what happens when the base goes red, off by default |  | #405 | 4 | 4.5 | I open "Settings" in the sidebar › I open the "Execution" settings tab |
| A workspace that never saved the base check shows it Off, and the help says what turning it on does |  | #85 | 8 | 7.4 | the workspace never saved its "base check setting" › I open "Settings" in the sidebar |
| Started without the Chromium sandbox, Settings › About warns and gives the alternative |  | #476 | 5 | 4.4 | I open "Settings" in the sidebar › I open the "About" settings tab |
| Started normally, Settings › About shows no sandbox warning |  | #476 | 4 | 4.6 | I open "Settings" in the sidebar › I open the "About" settings tab |
| Changing the workspace folder to a folder that holds another project's files is refused, and the folder is left as it was |  | #106 | 8 | ~5.8 | a folder that holds another project's files › I open "Settings" in the sidebar |
| With Português (Brasil) as the interface, the refusal of a folder with other files is in Portuguese |  | #106 | 9 | ~6.3 | a folder that holds another project's files › I open "Settings" in the sidebar |
| Changing the workspace folder to an empty folder is taken |  | #106 | 7 | ~5.5 | an empty folder › I open "Settings" in the sidebar |

### `features/setup-projects-onboarding.feature` → build/project-wizard

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| The Setup has three steps without Workflows, and its last step opens the wizard |  | #643 | 8 | 5.0 | I go to the Setup's next step › I go to the Setup's next step |
| New project on the Projects screen opens the wizard, from the empty state and from the header |  | #643 | 9 | 6.1 | I skip the Setup and confirm › I open "Projects" in the sidebar |

### `features/setup.feature` → shell/setup-and-clis

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A new workspace opens the Setup on its AIs step, which has no Skip, and Skip on its last step leads to Home | @smoke | #319 | 18 | 9.2 | I go to the Setup's next step › I go to the Setup's next step |
| A skipped Setup does not open again by itself |  | #319 | 6 | 9.8 | I skip the Setup and confirm › I reload the app |
| An existing workspace opens on Home, and Settings can run the setup again |  | #319 | 7 | 8.4 | I open "Settings" in the sidebar › I open the "Agents & CLIs" settings tab |
| Going through the Setup's three steps to Finish leaves the simulation mode off |  | #69 | 16 | 8.0 | I go to the Setup's next step › I go to the Setup's next step |
| A workspace with the simulation mode on keeps it when the Setup is run again |  | #69 | 14 | 10.1 | I open "Settings" in the sidebar › I open the "Agents & CLIs" settings tab |
| Without a commit identity the Setup's Git row says so and shows the two commands that set it |  | #134 | 7 | ~1.9 | I go to the Setup's next step |
| With a commit identity the Setup's Git row has no identity warning |  | #134 | 6 | ~1.7 | I go to the Setup's next step |

### `features/visual.feature` → shell/shell-and-home

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| The Backlog Board looks like its baseline in the <theme> theme | @visual | #222 | 4 | ~1.6 | I open "Backlog" in the sidebar › I open the Board as a kanban |

### `fronts/ai/features/agents.feature` → ai/agents-and-oracle

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| "Customize look" opens a workflow agent's editor with a full-size robot preview |  | #297 | 7 | 6.0 | I open "Agents" in the sidebar › I click "Customize look" on the workflow agent "developer" of "feature.yaml" |
| The Analytics Agents tab keeps its small robots on the cards |  | #297 | 7 | 7.7 | I open "Agents" in the sidebar › I click "Customize look" on the workflow agent "developer" of "feature.yaml" |
| Two uncustomised workflow agents of the same provider are painted in their role colours |  | #297 | 5 | 5.8 | I open "Agents" in the sidebar |
| A hex typed in the Main color field paints the preview and survives Save |  | #309 | 11 | 7.6 | I open "Agents" in the sidebar › I click "Customize look" on the workflow agent "developer" of "feature.yaml" |
| An invalid hex warns and keeps the previous colour |  | #309 | 7 | 6.0 | I open "Agents" in the sidebar › I click "Customize look" on the workflow agent "developer" of "feature.yaml" |
| The look modal with a custom colour looks like its baseline in the <theme> theme | @visual | #309 | 6 | ~2.9 | I open "Agents" in the sidebar › I click "Customize look" on the workflow agent "developer" of "feature.yaml" |

### `fronts/ai/features/nightwatch.feature` → ai/night-watch

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| Ticked permissions stay ticked after Save and after coming back to the screen |  | #239 | 14 | 6.5 | I open "Night watch" in the sidebar › I tick the permission "Skip an item" |
| A workspace that never saved its permissions has Skip an item off and Retry on, and Skip says what it lets the night do |  | #87 | 7 | 7.4 | the workspace never saved its "Night watch permissions" › I open "Night watch" in the sidebar |
| Unticking every permission on purpose and saving keeps them all unticked |  | #239 | 9 | 5.9 | I open "Night watch" in the sidebar › I untick every permission |
| With Self-healing on, the Night watch shows it in place of an end time |  | #278 | 12 | 8.5 | I open "Settings" in the sidebar › I open the "Execution" settings tab |
| Self-healing's permissions link opens the Night watch checklist with the never-allowed items locked |  | #278 | 10 | 5.2 | I open "Settings" in the sidebar › I open the "Execution" settings tab |
| Turning Self-healing off ends the watch at once |  | #278 | 12 | 6.2 | I open "Settings" in the sidebar › I open the "Execution" settings tab |
| Applying merged fixes to the app is unavailable when no project is this app's repository |  | #279 | 7 | 5.2 | I open "Settings" in the sidebar › I open the "Execution" settings tab |
| A step whose cost rose over its last 3 runs is flagged in the morning summary with links to those runs |  | #335 | 9 | 8.8 | the Night watch ended 2 hours ago › the step "test" cost US$ 1.00 in each of 6 finished runs on "claude-sonnet |
| Simulated runs never count, so a rise in simulated runs is not flagged |  | #335 | 7 | 8.1 | the Night watch ended 2 hours ago › the step "test" cost US$ 1.00 in each of 6 simulated runs on "claude-sonne |
| A step that moved to another model is not flagged while the new model has too few runs to measure |  | #335 | 7 | 8.1 | the Night watch ended 2 hours ago › the step "test" cost US$ 1.00 in each of 6 finished runs on "claude-sonnet |
| Expanding all limits ×2 shows the doubled limits and keeps them while the watch is on |  | #337 | 8 | 5.2 | I open "Night watch" in the sidebar › I start turning the Night watch on |
| With "Expand all limits" off, runs keep each workflow's limits |  | #337 | 6 | 4.4 | I open "Night watch" in the sidebar › I start turning the Night watch on |
| Without a nightly budget the limits warn that nothing caps tonight's spending |  | #337 | 6 | 4.6 | I open "Night watch" in the sidebar › I start turning the Night watch on |

### `fronts/ai/features/oracle.feature` → ai/agents-and-oracle

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| Opening the Oracle in a narrow window does not shift the app sideways |  | #208 | 5 | 5.2 | I open "Home" in the sidebar › I open the Oracle |
| The Oracle's header stays readable in a narrow window |  | #208 | 4 | 5.5 | I open "Home" in the sidebar › I open the Oracle |
| Opening the Night watch form in a narrow window does not shift the app sideways |  | #208 | 6 | 5.5 | I open "Home" in the sidebar › I open the Oracle |
| A run's routine wake-up is a notice in the Oracle's chat, not a model answer | @quarantine | #244 | 10 | ~7.1 | I open "Settings" in the sidebar › I open the "Execution" settings tab |
| A session's cumulative cost does not pause the Oracle by budget |  | #244 | 8 | 5.9 | the Oracle's usage log holds one session today reporting the cumulative costs "4, 8, 12, 16" › I open "Backlog |
| The Oracle's status shows its model and whether the last turn resumed the session |  | #244 | 9 | 7.3 | I open "Backlog" in the sidebar › I open the Oracle |
| A fresh workspace's Oracle memory holds the owner's standing decisions |  | #184 | 10 | 5.4 | I open "Backlog" in the sidebar › I open the Oracle |
| The owner's edit of the Oracle memory stays after reopening it |  | #184 | 12 | 9.5 | I open "Backlog" in the sidebar › I open the Oracle |
| The owner imports standing decisions from a pasted memory index |  | #184 | 13 | 9.8 | I open "Backlog" in the sidebar › I open the Oracle |

### `fronts/ai/features/usage.feature` → shell/setup-and-clis

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| In a browser tab, the ▶ of gh's billing scope runs it in a terminal of the dock after confirmation |  | #783 | 12 | ~6.3 | the served engine has a project "demo-app" › the served engine's first-run Setup is done |
| In a browser tab, declining the confirmation of the ▶ opens no terminal |  | #783 | 11 | 6.6 | the served engine has a project "demo-app" › the served engine's first-run Setup is done |

### `fronts/analyser/features/analytics.feature` → shell/shell-and-home

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| The Agents tab shows the Oracle, the Product Owner and the Supervisor with their sessions | @smoke | #280 | 10 | 6.2 | I open the "Analytics" tab of Home › I open the "Agents" Analytics tab |
| Choosing an agent's card shows only that agent's sessions |  | #280 | 5 | 4.7 | I open the "Analytics" tab of Home › I open the "Agents" Analytics tab |
| The cost per day shows the three agents and remembers the Tokens view |  | #280 | 8 | 5.2 | I open the "Analytics" tab of Home › I open the "Agents" Analytics tab |
| An agent whose turns started sub-agents shows their calls and tokens |  | #308 | 7 | 5.3 | I open "Home" in the sidebar › I open the "Analytics" tab of Home |
| A run without sub-agents shows its tokens and no sub-agent line |  | #308 | 7 | 5.4 | I open "Home" in the sidebar › I open the "Analytics" tab of Home |
| The hours heatmap says more is more and carries a legend |  | #275 | 5 | 4.5 | I open the "Analytics" tab of Home › I open the "24/7" Analytics tab |
| The hours heatmap and its legend in the light theme | @visual | #275 #362 | 4 | 3.6 | I open the "Analytics" tab of Home › I open the "24/7" Analytics tab |
| The hours heatmap and its legend in the dark theme | @visual | #275 #362 | 4 | 3.6 | I open the "Analytics" tab of Home › I open the "24/7" Analytics tab |
| The "Last 7 days" preset fills From and To with the last 7 days in the owner's time zone |  | #383 | 7 | 5.4 | I open "Settings" in the sidebar › I open the "General" settings tab |
| The "All" preset empties From and To |  | #383 | 5 | 4.2 | I open the "Analytics" tab of Home › I pick the "Last 7 days" preset of the Analytics date range |

### `fronts/analyser/features/architecture.feature` → analyser/city-and-quality

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A project whose folder is not a git repository has no facts and nothing to analyse |  | #356 | 7 | 5.6 | I open "Projects" in the sidebar › I open the project "demo-app" from the Projects screen |
| A saved report leads the tab, its findings marked new, above the git hotspots |  | #356 | 9 | 7.9 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a saved architecture |
| Analyzing a never-analysed project from its City starts one run, and Health shows its report when it ends |  | #356 #381 #730 | 13 | 9.0 | the workspace has a git project "billing-service" with a JavaScript and a Python file and no architecture repo |
| "Analyze this project" shows its estimate and starts the project map run with no confirmation and no gate |  | #372 #381 | 11 | 10.4 | the workspace has a git project "billing-service" with a JavaScript and a Python file and no project map › I o |
| A project with a saved map offers the action as a refresh and starts nothing on its own |  | #372 #730 | 8 | 7.6 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a project map that c |
| The City advises refreshing the map when files match no district and a new top-level folder appears |  | #372 | 8 | 7.6 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a project map that o |
| The City view draws the project as a city, its header naming files, zones and districts | @quarantine | #373 | 9 | ~11.1 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a city plan › I open |
| A project without a city plan shows its folders as a city and offers to analyze it | @quarantine | #373 #381 | 8 | ~11.3 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a saved architecture |
| The city expands over the whole window and comes back with Esc | @quarantine | #381 | 10 | ~24.4 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a city plan › I open |
| With no run in progress the city says no agent is working on the project | @quarantine | #374 | 8 | ~10.8 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a city plan › I open |
| An agent of a run in progress shows on the city, and a run of another project does not | @quarantine | #374 | 12 | ~11.9 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a city plan › a run  |
| Two runs in progress changing the same file mark it as a collision risk that links to the Conflict map | @quarantine | #374 | 14 | ~12.3 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a city plan › a run  |
| "Show on the map" on a Backlog issue opens the city with the issue's expected footprint | @quarantine | #375 #556 | 12 | ~8.0 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a city plan › the ba |
| "Show the stage on the map" colours the stage's items and marks a building both would change as a conflict | @quarantine | #375 #556 | 13 | ~15.5 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a city plan › the ba |
| Paths cited with a line range count as the files they name | @quarantine | #427 #556 | 10 | ~7.6 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a city plan › the ba |
| A root file name the repository lacks is not counted as an expected file | @quarantine | #427 #556 | 11 | ~7.8 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a city plan › the ba |
| The stage footprint marks a file two items cite with line ranges as a conflict | @quarantine | #427 #556 | 12 | ~11.1 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a city plan › the ba |
| The issue's Expected files section is read as its own source with its own legend colour | @quarantine | #429 #556 | 12 | ~9.6 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a city plan › the ba |
| After a run the impact card names the source of each hit and miss and compares issues with and without the section |  | #429 #556 | 19 | 15.2 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a city plan › the ba |
| Without lizard the JavaScript file still has a measured complexity |  | #385 | 7 | 6.1 | the app is open › the workspace has a git project "billing-service" with a JavaScript and a Python file and no |
| Without lizard the tab names the language not measured and how to install the tool, never a zero |  | #385 | 9 | 8.9 | the app is open › the workspace has a git project "billing-service" with a JavaScript and a Python file and no |
| The Health tab leads with a one-row summary and keeps its caveats behind a button |  | #386 | 12 | 8.1 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a saved architecture |
| A finding shows one line with its problem and proposal open, and folds on demand |  | #386 | 11 | ~7.4 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a saved architecture |
| Create issues files only the findings that have no issue yet |  | #386 #730 | 12 | 9.9 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a saved architecture |
| The city draws each file as a new building whose cards still open on search and on hover | @quarantine | #449 | 12 | ~11.9 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a city plan › I open |
| "Show on the map" still highlights the issue's building and greys the others | @quarantine | #449 #556 | 10 | ~9.3 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a city plan › the ba |
| An agent at work still lights up the building it changes | @quarantine | #449 | 10 | ~11.4 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a city plan › a run  |
| City life is on by default and turning it off hides the trees and cars without rebuilding the city | @quarantine | #450 | 12 | ~11.9 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a city plan › I open |
| Turning City life back on brings the trees and cars back | @quarantine | #450 | 12 | ~11.9 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a city plan › I open |
| The city's Glow can be turned off | @quarantine | #450 | 10 | ~11.4 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a city plan › I open |
| The city opens in Explore titled with the project, and shows the agents at work only in Live | @quarantine | #440 | 16 | ~12.7 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a city plan › a run  |
| A release opened on the map shows the release mode alone, nothing left of an earlier impact preview | @quarantine | #440 #556 | 22 | ~10.2 | the workspace has a git project "shop" tagged "1.1.0", "1.1.1" and "1.1.2" that shipped the release "1.1.2" wi |
| Closing an issue's impact preview goes back to the Backlog and leaves no impact behind on the city |  | #440 #556 | 20 | 10.4 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a city plan › the ba |
| A minimized panel keeps only its title row and expands with its content as it was |  | #441 | 13 | 8.3 | the workspace has a git project "shop" tagged "1.1.0", "1.1.1" and "1.1.2" that shipped the release "1.1.2" wi |
| The legend closes and the "Legend" button brings it back | @quarantine | #441 | 14 | ~12.5 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a city plan › I open |
| A panel minimized in the release mode is still minimized when a release opens again, not in Explore |  | #441 #556 | 18 | 9.0 | the workspace has a git project "shop" tagged "1.1.0", "1.1.1" and "1.1.2" that shipped the release "1.1.2" wi |
| "Create issue and prioritize" files the finding and puts it on the roadmap in an enabled stage at the end |  | #435 #730 #132 | 16 | ~15.7 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a saved architecture |
| In Português (Brasil), "Create issue and prioritize" puts the issue on the roadmap enabled, never "aguardando seu OK" |  | #132 | 19 | ~17.0 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a saved architecture |
| In Português (Brasil) the findings' new and kept badges read "novo" and "mantido" |  | #447 | 10 | 9.4 | the workspace has a git project "billing-service" with a JavaScript and a Python file and two saved architectu |
| A project the wizard just imported is analysed from its City without a "no folder" error | @quarantine | #732 | 17 | ~13.7 | a local git repository with some code is ready to import › I open the project wizard |
| In Português (Brasil) a project with no folder on this machine says so on its City, with what to do and no estimate | @quarantine | #732 | 14 | ~13.4 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a saved architecture |
| Health shows the git facts above the Oracle's report, and a finding's "Create issue" turns into its issue's link |  | #730 | 15 | 10.1 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a saved architecture |
| A mostly unmeasured project opens in Churn, says what is not measured, and going back to Quadrant is kept | @quarantine | #782 | 22 | ~18.4 | the app is open › the workspace has a git project "engine-782" with mostly Rust files, a city plan and a saved |
| The city shows no building or district labels until a building is pointed at | @quarantine | #782 | 14 | ~11.1 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a city plan with the |
| A current plan offers "Analyze again" as secondary with its date, and a new commit brings back the primary action |  | #782 | 16 | 10.9 | the workspace has a git project "billing-service" with a JavaScript and a Python file, a city plan and a saved |
| Refresh shows its estimate, brings the checkout up to its remote and runs the report again |  | #137 | 10 | ~7.9 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a saved architecture |
| Refresh on a checkout with uncommitted changes says it cannot fast-forward and which commit it analyzes |  | #137 | 10 | ~7.9 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a saved architecture |
| A filed finding whose issue is closed and pull request merged shows that instead of "new" and its stage |  | #137 | 16 | ~15.2 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a saved architecture |
| With the interface in Português (Brasil), the Health tab's excluded files, complexity and quality gate read in Portuguese |  | #847 | 10 | 7.8 | the app is open › the workspace has a git project "billing-service" with a JavaScript and a Python file and no |
| With the interface in Português (Brasil), the city's "Most connected" panel says in one Portuguese sentence that it has nothing to list |  | #847 | 10 | 8.2 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a city plan › I open |

### `fronts/analyser/features/base-health.feature` → build/roadmap

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| The Roadmap shows the base check waiting for the suite slot while another run holds it |  | #527 | 9 | 5.7 | the base check is set to "Issue + fix item" › the demo project is a git repository on the base "main" |

### `fronts/analyser/features/city-camera.feature` → analyser/city-and-quality

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| The City tab opens with the whole city in the frame when one file towers over the rest | @webgl | #849 | 8 | 18.0 | the workspace has a git project "billing-service" with one file far larger than the others and a city plan › I |
| The city expanded over the whole window shows the whole city in the frame | @webgl | #849 | 9 | 30.2 | the workspace has a git project "billing-service" with one file far larger than the others and a city plan › I |
| Each click of Zoom out moves the camera visibly away, back to the whole city | @webgl | #849 | 13 | 153.5 | the workspace has a git project "billing-service" with one file far larger than the others and a city plan › I |

### `fronts/analyser/features/city-map-modal.feature` → build/roadmap

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| "Show the stage on the map" opens the city in a modal over the Roadmap, and Close leaves the Roadmap as it was | @quarantine | #430 | 15 | ~15.8 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a city plan › the ba |
| Esc closes the city modal opened from a Backlog issue, and the Backlog stays in its list view | @quarantine | #430 | 13 | ~10.0 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a city plan › the ba |
| The city modal of a release offers "Open in Projects", which leads to the project's City tab | @quarantine | #430 | 11 | ~7.7 | the workspace has a git project "shop" tagged "1.1.0", "1.1.1" and "1.1.2" that shipped the release "1.1.2" wi |
| The stage card opens at the top of the city's left column and the city has no "Arcs" note |  | #428 | 12 | 15.9 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a city plan › the ba |
| With no building changed by two items, the stage card's conflicts are one muted line, not a red box |  | #428 | 11 | 16.6 | the workspace has a git project "billing-service" with a JavaScript and a Python file and a city plan › the ba |

### `fronts/analyser/features/city-release.feature` → build/releases

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| The release legend shows the change ramp in four shades with their line counts, and the rename sign |  | #438 | 13 | 10.0 | the workspace has a git project "studio" whose release "2.0.1" after "2.0.0" changes four files by 2, 30, 60 a |
| An older release does not report today's plan as problems, only one muted line of what did not exist yet |  | #439 | 10 | 9.1 | the workspace has a git project "atlas" that shipped the release "1.1.0" after "1.0.0", then added the distric |
| Closing the release view brings back today's notes of the city plan |  | #439 | 9 | 8.9 | the workspace has a git project "atlas" that shipped the release "1.1.0" after "1.0.0", then added the distric |

### `fronts/analyser/features/project-lizard.feature` → analyser/city-and-quality

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A project with code files lizard would measure asks to install it, naming how many and their languages |  | #202 | 10 | ~4.8 | the workspace has a git project "billing-service" with a JavaScript and a Python file and no architecture repo |
| "Don't ask again" hides the lizard prompt, and it is not asked again when the facts are generated again |  | #202 | 14 | ~7.5 | the workspace has a git project "billing-service" with a JavaScript and a Python file and no architecture repo |
| Install runs the lizard install in the command terminal, showing its command |  | #202 | 8 | ~4.4 | the workspace has a git project "billing-service" with a JavaScript and a Python file and no architecture repo |

### `fronts/analyser/features/security.feature` → analyser/security

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| The tools that fit the project are suggested, then Run all shows their findings |  | #154 | 15 | ~9.0 | the workspace has a git project "billing-service" with a JavaScript and a Python file and no architecture repo |
| Create issue files one issue for the findings the same upgrade fixes |  | #154 | 9 | ~7.4 | the workspace has a git project "billing-service" with a JavaScript and a Python file and no architecture repo |
| An accepted risk leaves the open findings, with its reason and term |  | #154 | 12 | ~8.2 | the workspace has a git project "billing-service" with a JavaScript and a Python file and no architecture repo |
| A tool that is not installed offers Install, and the others still run |  | #154 | 9 | ~4.7 | the workspace has a git project "billing-service" with a JavaScript and a Python file and no architecture repo |
| Create issue on a repository whose visibility is unknown files a local issue and says why |  | #158 | 10 | ~7.7 | the workspace has a git project "billing-service" with a JavaScript and a Python file and no architecture repo |
| Create issue and prioritize on a public repository files a local issue on the roadmap |  | #158 | 10 | ~7.7 | the workspace has a git project "billing-service" with a JavaScript and a Python file and no architecture repo |
| Create issue and prioritize plans the finding's group as one item on the Security workflow |  | #159 | 16 | ~10.4 | the workspace has a git project "billing-service" with a JavaScript and a Python file and no architecture repo |
| The Security tab suggests packages of findings above the findings, with their count and tools |  | #170 | 14 | ~8.8 | the workspace has a git project "billing-service" with a JavaScript and a Python file and no architecture repo |
| Create issue and prioritize the package files one issue and plans one Security item for its findings |  | #170 | 15 | ~10.1 | the workspace has a git project "billing-service" with a JavaScript and a Python file and no architecture repo |
| A finding unselected from a package stays out of its issue, and a package can be made by hand |  | #170 | 19 | ~11.2 | the workspace has a git project "billing-service" with a JavaScript and a Python file and no architecture repo |
| Tools whose last scan is behind the remote are stale, and Update the stale ones brings main up to it first |  | #169 | 21 | ~12.3 | the workspace has a git project "billing-service" with a JavaScript and a Python file and no architecture repo |
| When the project's main cannot be brought up to the remote, Run all says why and names the commit the tools read |  | #169 | 13 | ~8.5 | the workspace has a git project "billing-service" with a JavaScript and a Python file and no architecture repo |
| A package whose findings are all gone at the latest scan is shown as fixed |  | #208 | 14 | ~10.4 | the workspace has a git project "billing-service" with a JavaScript and a Python file and no architecture repo |
| The planned roadmap item of a package already fixed on main is shown as already fixed, not started |  | #208 | 15 | ~11.4 | the workspace has a git project "billing-service" with a JavaScript and a Python file and no architecture repo |
| On a Linux engine, a missing OSV-Scanner offers Install |  | #196 | 8 | ~4.4 | the workspace has a git project "billing-service" with a JavaScript and a Python file and no architecture repo |
| Install downloads OSV-Scanner and the tool turns installed |  | #196 | 9 | ~4.7 | the workspace has a git project "billing-service" with a JavaScript and a Python file and no architecture repo |
| A failed download keeps the release link and shows the error |  | #196 | 9 | ~4.7 | the workspace has a git project "billing-service" with a JavaScript and a Python file and no architecture repo |

### `fronts/analyser/features/seeds.feature` → analyser/reports-and-analyses

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| Running a seed for the first time saves a result the owner can open |  | #360 | 10 | 8.9 | the workspace has a git project "billing-service" with a JavaScript and a Python file and no architecture repo |
| A seed with a recorded tool shows the tool is available |  | #360 | 7 | 7.4 | the workspace has a git project "billing-service" with a JavaScript and a Python file and no architecture repo |
| Making a seed a tool in simulation only previews the issue |  | #360 | 7 | 7.6 | the workspace has a git project "billing-service" with a JavaScript and a Python file and no architecture repo |

### `fronts/analyser/features/ways-of-working.feature` → analyser/reports-and-analyses

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| The interview shows the inferred profile, asks the open questions and opens the composed workflow in the Builder | @quarantine | #487 | 13 | ~10.0 | the demo project's folder is a git repository where one author commits straight to main › I open "Projects" in |
| Writing to the repository adds the proposed workflows, uncommitted, and nothing before the click | @quarantine | #487 | 12 | ~9.6 | the demo project's folder is a git repository where one author commits straight to main › I open "Projects" in |
| Cancelling once the price is shown runs nothing and writes nothing |  | #487 | 10 | 10.8 | the demo project's folder is a git repository where one author commits straight to main › I open "Projects" in |
| A project analyzed during the onboarding opens Ways of working on its profile, dated, with "Analyze again" |  | #733 | 16 | 9.4 | a local git repository with some code is ready to import › I open the project wizard |
| A project with no ways of working analysis opens on the first screen: intro, cost and Analyze |  | #733 | 7 | 6.6 | I open "Projects" in the sidebar › I open the project "demo-app" from the Projects screen |
| An analysis made in the drawer is shown again, dated, when the drawer is reopened after a reload |  | #733 | 14 | 15.0 | the demo project's folder is a git repository where one author commits straight to main › I open "Projects" in |
| A repository with no tests says no tests were found, and Ways of working shows the release style picked in the wizard |  | #844 | 18 | 11.2 | a local git repository is ready to import where 3 people commit under 5 git identities, the owner pushes strai |
| Pushes straight to main next to outside contributors' pull requests are not read as "Remote: pull requests", and the authors are counted as people |  | #844 | 17 | 10.6 | a local git repository is ready to import where 3 people commit under 5 git identities, the owner pushes strai |
| A repository where every change lands through a pull request and the tests run still reads pull requests and unit tests |  | #844 | 16 | 9.7 | a local git repository is ready to import where every change lands through a merged pull request and the tests |
| With the interface in Português (Brasil), the open questions of Ways of working and their options read in Portuguese |  | #847 | 10 | 10.4 | the demo project's folder is a git repository where one author commits straight to main › I open "Settings" in |

### `fronts/build/features/29-code-first-order.feature` → build/roadmap

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A code-first item shows Develop before Tests on its card |  | #29 | 5 | 4.9 | the roadmap plans the item "Code first item" on the workflow "Feature" with the test order "Code first" › I op |
| An E2E-first item still shows Tests before Develop on its card |  | #29 | 5 | 4.5 | the roadmap plans the item "E2E first item" on the workflow "Feature" with the test order "E2E first" › I open |
| The Assign dialog of a code-first project does not describe the Feature workflow as tests first |  | #29 | 9 | 7.9 | the demo project's Feature workflow is "Local merge · code first" › the backlog has the open issues "Code firs |

### `fronts/build/features/474-workflows-are-code.feature` → build/workflows

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| The Workflows screen says workflows, skills and seeds are code to install only when trusted |  | #474 | 4 | 4.4 | I open "Definitions" in the sidebar |
| Saving a workflow that is not bundled warns once that it is code, and confirming saves it |  | #474 | 10 | 7.7 | the workspace's workflows folder has a workflow "shared-retrospective.yaml" that is not bundled › I open "Buil |
| After confirming once, saving the same workflow again does not warn again |  | #474 | 12 | 7.9 | the workspace's workflows folder has a workflow "shared-retrospective.yaml" that is not bundled › I open "Buil |

### `fronts/build/features/artifacts.feature` → build/artifacts

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| The run's artifacts open on what it produced, its result summary first |  | #225 | 11 | 6.2 | a finished demo run "res00225" with a result summary, screenshots, tests, reports, process and internal files  |
| Show all adds the run's process files but never its internal files |  | #225 | 12 | 6.1 | a finished demo run "res00225" with a result summary, screenshots, tests, reports, process and internal files  |
| A category chip on the Artifacts screen keeps only that category |  | #225 | 11 | 5.9 | a finished demo run "res00225" with a result summary, screenshots, tests, reports, process and internal files  |
| A new element is counted apart, not as a screenshot error |  | #185 | 6 | 5.7 | a finished demo run "new00185" with a new-element screenshot and a failed screenshot › I open the demo run "ne |
| A new element shows its modified image alone |  | #185 | 7 | 5.8 | a finished demo run "new00185" with a new-element screenshot and a failed screenshot › I open the demo run "ne |
| A real screenshot failure is still listed as an error |  | #185 | 5 | 5.4 | a finished demo run "new00185" with a new-element screenshot and a failed screenshot › I open the demo run "ne |
| A form in an agent's report shows its text but no button that leaves the app |  | #466 | 8 | 6.8 | the demo run "res00225" has a report "audit-report.md" reading "The audit found no issue." with a form button  |
| A link to a local page in an agent's report keeps the app on its page |  | #466 #556 | 10 | 7.1 | the demo run "res00225" has a report "audit-report.md" reading "The audit found no issue." with a link "the fu |
| A document on the Artifacts screen keeps its Open action |  | #477 | 7 | 5.1 | a finished demo run "res00225" with a result summary, screenshots, tests, reports, process and internal files  |
| A file of unknown kind is only shown in its folder, never opened |  | #477 | 8 | 5.7 | the demo run "res00225" has an agent-written file "summary.cmd" reading "@echo off" › I open the Artifacts tab |

### `fronts/build/features/backlog-plan-roadmap-605.feature` → build/roadmap

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| Assigning issues with Run now adds them as a new last roadmap stage and starts that stage only |  | #605 #446 | 14 | 11.6 | the backlog has the open issues "Plan me: a dark theme" and "Plan me: export to PDF" › I open "Backlog" in the |
| Assigning issues without Run now plans a new last stage and starts nothing |  | #605 #446 | 13 | 9.7 | the backlog has the open issues "Plan me: a dark theme" and "Plan me: export to PDF" › I open "Backlog" in the |
| The Backlog shows no queue bar or Queue alert, and the Roadmap no "Move into the roadmap" |  | #605 #446 | 7 | 7.3 | I open "Backlog" in the sidebar › I open the Board as a list |

### `fronts/build/features/backlog.feature` → build/backlog

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| The Backlog Board renders as a kanban with the issues and their labels | @smoke | #222 #207 | 9 | 4.8 | I open "Backlog" in the sidebar › I open the Board as a kanban |
| The Roadmap renders its stages and items | @smoke | #222 #193 #194 | 5 | 5.6 | I open "Backlog" in the sidebar › I open the Roadmap |
| A refused roadmap start offers Retry and Skip, and the roadmap bar points to it |  | #196 | 7 | 6.6 | I open "Backlog" in the sidebar › I open the Roadmap |
| A running item's open row holds the run summary, and its progress ring has no native tooltip |  | #236 | 6 | ~5.7 | I open "Backlog" in the sidebar › I open the Roadmap |
| The card of who works at a running item's station stays inside a narrow window |  | #236 | 5 | ~5.2 | I open "Backlog" in the sidebar › I open the Roadmap |
| Resume on a paused roadmap asks to resume it, not to start it |  | #243 | 8 | 9.2 | I open "Backlog" in the sidebar › I open the Roadmap |
| Resume on a stage run on its own asks to resume that stage |  | #243 | 11 | 6.7 | the roadmap was paused while stage 5 ran on its own › I open "Backlog" in the sidebar |
| A stage run on its own that finished while paused no longer holds the roadmap |  | #237 | 10 | 7.4 | the roadmap was paused while stage 5 ran on its own › every item of stage 5 is done |
| Archiving two selected issues closes them as not planned and moves them to Archived |  | #238 | 14 | 5.9 | the backlog has the open issues "Old idea: a splash screen" and "Old idea: export the queue as CSV" › I open " |
| Restoring an archived issue brings it back to the Open view |  | #238 | 9 | 5.2 | the backlog has the archived issue "Old idea: a splash screen" › I open "Backlog" in the sidebar |
| The Board kanban shows no epic, the Epics view lists them with their members |  | #253 | 10 | 4.9 | I open "Backlog" in the sidebar › I open the Board as a kanban |
| The Board list and its count leave the epics out, and an epic cannot be picked for a workflow |  | #253 | 9 | 4.9 | I open "Backlog" in the sidebar › I open the Board as a list |
| An issue planned in the roadmap cannot be archived and says why | @quarantine | #238 | 5 | ~4.7 | I open "Backlog" in the sidebar › I open the Board as a list |
| A failed roadmap run shows no Queue alert, and the Backlog shows no queue bar |  | #445 | 6 | 7.0 | I open "Backlog" in the sidebar › I open the Roadmap |
| The Backlog's "Not pushed" alert no longer offers the project auto-push switch |  | #630 | 6 | 4.9 | I open "Backlog" in the sidebar › I open the Board as a kanban |
| A roadmap item saved with the old workflow software-development shows the workflow feature |  | #630 | 6 | 5.6 | the roadmap has a stage of 2 planned items › the roadmap item "Planned item 1001" runs the workflow "software- |

### `fronts/build/features/local-base-behind-805.feature` → build/roadmap

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| The Start panel says the base is behind, and going on from the local base starts the run |  | #805 | 11 | 9.0 | the demo project's local main is 2 commits behind origin › I open the Start panel |
| The Roadmap says the base is behind and stays planned, and updating the base runs it |  | #805 | 14 | 9.3 | the demo project's local main is 2 commits behind origin › the roadmap plans the item "Item on a base behind"  |
| The Start panel says a diverged base was not moved, points to the Backlog and offers no update |  | #805 | 8 | 7.8 | the demo project's local main is 1 commit ahead of and 2 commits behind origin › I open the Start panel |

### `fronts/build/features/local-preview-confirm.feature` → build/run

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| Run App asks before running a command the repository declares, showing its install, command and env |  | #481 | 12 | 6.0 | the demo project's repository declares a local preview with the install "npm ci", the command "npm run dev" an |
| Cancelling the Run App confirmation runs nothing and asks again next time |  | #481 | 13 | 6.9 | the demo project's repository declares a local preview with the install "npm ci", the command "npm run dev" an |

### `fronts/build/features/pipelines.feature` → build/workflows

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| The Pipelines tab lists the bundled release-then-refactors pipeline, which warns of its real model call and its cost |  | #378 | 6 | 3.8 | I open "Pipelines" in the sidebar |
| The Start panel offers the Analyze project workflow with its project, since and limit inputs |  | #378 | 5 | 3.9 | I choose the workflow "analyze-project" in the Start panel |
| The Workflows screen lists the reorganised Code & Build workflows and none of their old names |  | #631 | 9 | 4.5 | I open "Definitions" in the sidebar |
| The Pipelines tab chains a release into Analyze project and no longer offers Develop then retrospective |  | #631 | 5 | 3.3 | I open "Pipelines" in the sidebar |

### `fronts/build/features/product-owner-reorganize-160.feature` → build/product-owner

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| Three planned issues in three stages are merged into one item, shown before and after, and the roadmap goes back with Undo |  | #160 | 16 | ~9.1 | the roadmap's planned stages are three stages of one issue each: "Empty runs list has no hint", "Stop button k |
| Asked to group the issues, the Product Owner leaves the running item in its stage, and an earlier version brings the stages back |  | #160 | 17 | ~10.0 | the roadmap's planned stages are three stages of one issue each: "Empty runs list has no hint", "Stop button k |
| With nothing planned, the Product Owner says there is nothing to reorganize and offers no Apply |  | #160 | 8 | ~5.8 | the roadmap has nothing planned › I open "Backlog" in the sidebar |

### `fronts/build/features/product-owner.feature` → build/product-owner

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A suggested question locks the pills and Ask until the answer, the text field stays free |  | #234 | 11 | 4.6 | I open "Backlog" in the sidebar › I open the Product Owner |
| Asking a typed question shows it in view and locks Ask until the answer |  | #234 | 9 | 4.6 | I open "Backlog" in the sidebar › I open the Product Owner |
| A split proposal fits in the Product Owner's drawer in a <window> window |  | #242 | 10 | ~3.6 | I open "Backlog" in the sidebar › I open the Product Owner |
| Placing issues in an epic leaves the other proposals clickable |  | #609 | 11 | 5.4 | applying the Product Owner's proposals takes a while › I open "Backlog" in the sidebar |
| Splitting an issue leaves the epic proposals clickable |  | #609 | 11 | 5.5 | applying the Product Owner's proposals takes a while › I open "Backlog" in the sidebar |
| While the Product Owner answers, its earlier proposals cannot be applied |  | #609 | 9 | 5.5 | I open "Backlog" in the sidebar › I open the Product Owner |
| Every mockup of the spec is covered by an issue and the proposal can go to the roadmap |  | #670 | 7 | 4.5 | the demo project's repository has the item "Export runs as CSV" with a signed-off spec and these mockups › I o |
| A mockup in scope with no issue blocks the proposal |  | #670 | 7 | 4.6 | the demo project's repository has the item "Export runs as CSV" with a signed-off spec and these mockups › I o |
| Mockups of a later phase are listed as later phases and do not block the proposal |  | #670 | 8 | 4.7 | the demo project's repository has the item "Export runs as CSV" with a signed-off spec and these mockups › I o |
| A backend fork project's plan goes to the roadmap with the project's values, marked "do projeto" |  | #785 #806 #95 | 19 | 10.3 | the workspace has a backend fork project "ai-memory" whose backlog has the open issue "Expor as métricas do ca |
| The drawer offers three translated suggestions and "+ opções", with no toggle and no options before the answer |  | #785 | 12 | 5.6 | I open "Settings" in the sidebar › I open the "General" settings tab |
| A recommendation shows its decisions grouped, and Editar changes E2E tests before it goes on the roadmap, saving only that value |  | #785 #806 #95 | 25 | 11.6 | the workspace has a backend fork project "ai-memory" whose backlog has the open issue "Expor as métricas do ca |
| Three small unlabeled issues make one run with no size warning, and it goes to the roadmap |  | #162 | 18 | ~9.5 | the workspace has a second project "receitas" whose backlog has the open issue "Trocar o texto do botão Salvar |
| A run over the strategy's cap shows a Portuguese warning and still goes to the roadmap "mesmo assim" |  | #162 | 16 | ~8.9 | the workspace has a second project "receitas" whose backlog has the open issue "Reescrever a busca de receitas |
| Text left unsent in one project's question box is not in another project's box |  | #26 | 10 | 7.0 | the workspace has a second project "billing-service" whose backlog has the open issue "Refund a failed payment |
| A question asked in another project carries only that project's text |  | #26 | 14 | 8.2 | the workspace has a second project "billing-service" whose backlog has the open issue "Refund a failed payment |
| After a failed turn the question stays in the same project's box |  | #26 | 8 | 4.3 | the Product Owner's answers fail › I open "Backlog" in the sidebar |

### `fronts/build/features/project-workflows-729.feature` → build/workflows

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| The project's page shows only the project's workflows, as cards, its default one badged | @visual | #729 | 11 | 7.8 | the demo project has the workflows "feature" and "fix", with "feature" as its default › I open "Projects" in t |
| Adding a workflow picks it from the installed ones not on the project yet |  | #729 | 20 | 11.8 | the demo project has the workflows "feature" and "fix", with "feature" as its default › I open "Projects" in t |
| A project with no workflow says so and offers to add one |  | #729 | 8 | 6.6 | the demo project has no workflow › I open "Projects" in the sidebar |

### `fronts/build/features/projects.feature` → build/projects

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| Projects opens from the menu, and a project's page has the Summary, Runs, Code, Quality, Security, Reports and Settings tabs |  | #354 | 15 | ~9.5 | I open "Settings" in the sidebar › I open "Projects" in the sidebar |
| The Roadmap and Analytics › Performance link to the project's Conflict map instead of drawing one |  | #354 | 12 | 5.8 | I open the "Analytics" tab of Home › I open the "Performance" Analytics tab |
| In Português (Brasil) a project's page has the tabs Resumo, Execuções, Código, Qualidade, Relatórios and Configurações in this order, and no Refatoração |  | #730 | 13 | ~8.0 | I open "Settings" in the sidebar › I open the "General" settings tab |
| An onboarding closed on its third step resumes there with its picks from the card's Continue, and Finish marks it finished |  | #741 | 22 | 7.4 | a local git repository with some code is ready to import › I open "Projects" in the sidebar |
| New project with the repository of an unfinished onboarding resumes it on its third step with its picks |  | #741 | 17 | 6.5 | a local git repository with some code is ready to import › I open "Projects" in the sidebar |
| Edit on a project card opens the project's settings, not the project dialog |  | #741 | 5 | 4.4 | I open "Projects" in the sidebar › I choose Edit on the project "demo-app" in the Projects screen |
| Removing a project without the folder option keeps its folder on the disk |  | #742 | 7 | 4.0 | I open "Projects" in the sidebar › I choose Remove on the project "demo-app" in the Projects screen |
| Removing a project with "Also delete the folder" ticked deletes its folder |  | #742 | 7 | 3.5 | I open "Projects" in the sidebar › I choose Remove on the project "demo-app" in the Projects screen |

### `fronts/build/features/releases.feature` → build/releases

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| Drawing a cut line on the Roadmap shows "Release here" with its name between two stages | @smoke | #260 | 4 | 6.7 | I open the Roadmap › I draw a cut line "v1.0" after stage 1 |
| The Releases screen lists the shipped releases and the next release, with editable notes | @quarantine | #260 | 11 | ~8.6 | the project shipped the release "v0.9" with the issue "Export a run report as Markdown" › I open "Releases" in |
| A release run waits at the Ship gate offering Ship and Hold |  | #260 | 5 | 4.2 | I start a simulated run of the workflow "release.yaml" |
| The Ship gate of a release that needed a fix shows the release summary first |  | #290 | 6 | 4.3 | a simulated release run "v1.0" whose unit suite was red once is open |
| The release summary is one of the run's reports |  | #290 | 6 | 3.8 | a simulated release run "v1.0" whose unit suite was red once is open › a gate card waits for my approval |
| The Releases screen links a shipped release to its release summary |  | #290 | 5 | 5.4 | the project shipped the release "v0.9" whose release run wrote a release summary › I open "Releases" in the si |
| "Show on the map" on a release shows the city with what the release changed | @quarantine | #376 #556 | 10 | ~7.5 | the workspace has a git project "shop" tagged "1.1.0", "1.1.1" and "1.1.2" that shipped the release "1.1.2" wi |
| Filtering a release by issue counts only that issue's files |  | #376 | 8 | 6.6 | the workspace has a git project "shop" tagged "1.1.0", "1.1.1" and "1.1.2" that shipped the release "1.1.2" wi |
| Picking an earlier tag compares any two releases on the city |  | #376 | 8 | 6.9 | the workspace has a git project "shop" tagged "1.1.0", "1.1.1" and "1.1.2" that shipped the release "1.1.2" wi |
| The cut line dialog shows the last three releases, and Suggest version fills the name without closing it |  | #436 | 11 | 9.3 | the project shipped these releases: › I open "Backlog" in the sidebar |
| Suggest version on the Releases screen fills the version field, saying why |  | #436 | 5 | 5.6 | the project shipped these releases: › I open "Releases" in the sidebar |
| Saving a cut line shows "Set the cut line" with Undo and draws the line after its stage |  | #454 | 12 | 8.4 | I open "Backlog" in the sidebar › I open the Roadmap |
| A cut line refused because the roadmap changed elsewhere reopens the dialog with the name and the reason, and Cancel saves nothing |  | #454 | 16 | 8.8 | I open "Backlog" in the sidebar › I open the Roadmap |
| Promoting the last release candidate suggests its stable version and makes it the latest stable release |  | #489 | 8 | 7.0 | the project has the release candidates "v1.3.0-rc.1" and "v1.3.0-rc.2" since the stable release "1.2.0" › I op |
| Holding a release candidate marks it held, so the night train does not promote it |  | #489 | 6 | 5.9 | the project has the release candidates "v1.3.0-rc.1" and "v1.3.0-rc.2" since the stable release "1.2.0" › I op |
| Promoting a commit that no longer has a release candidate is refused with the reason |  | #489 | 8 | 5.9 | the project has the release candidates "v1.3.0-rc.1" and "v1.3.0-rc.2" since the stable release "1.2.0" › I op |
| Releasing the engine from the Start panel offers to ship the engine's tag, not the app's |  | #46 | 6 | 7.8 | the project's repository has the products "app" and "engine", both released at "1.0.0" › I start a simulated r |
| The Ship gate lists the merged issues with no changeset, and I can ship anyway |  | #46 | 8 | 7.0 | the project's repository has the products "app" and "engine", both released at "1.0.0" › the issue "#12" was m |
| A release of a product the repository does not declare stops before the suites, naming the products |  | #46 | 4 | 6.5 | the project's repository has the products "app" and "engine", both released at "1.0.0" › a simulated release r |

### `fronts/build/features/resumed-runs.feature` → build/runs-list

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A failed run whose resume succeeded shows "Resumed" with a link that opens the resumed run |  | #384 | 9 | 5.7 | the failed run "fal00384" was resumed as the run "rsm00384", which succeeded › I open "Runs" in the sidebar |
| A failed run whose resume is still running says so, with the link to the resumed run |  | #384 | 7 | 5.5 | the failed run "fal10384" was resumed as the run "rsm10384", which is still running › I open "Runs" in the sid |
| A roadmap item whose failed run was resumed shows the resumed run, the failed one in its history |  | #384 | 8 | 5.5 | the failed run "run00013" of the roadmap item "Run reports" was resumed as the run "rsm00013", which is still  |

### `fronts/build/features/roadmap-item-inputs.feature` → build/roadmap

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A roadmap item's developer effort set to High in Edit shows on its card |  | #286 | 11 | 9.2 | the roadmap has a stage of 2 planned items › the roadmap item "Planned item 1001" runs the workflow "ai-develo |
| A roadmap item left at the default developer effort shows no effort on its card |  | #286 | 8 | 7.7 | the roadmap has a stage of 2 planned items › the roadmap item "Planned item 1001" runs the workflow "ai-develo |
| Saving an item's Edit form keeps an issue appended to that item elsewhere |  | #287 | 13 | 8.6 | the roadmap has a stage of 2 planned items › the roadmap item "Planned item 1001" runs the workflow "ai-develo |
| An open Edit form says when the roadmap changed elsewhere, its values kept |  | #287 | 10 | 8.1 | the roadmap has a stage of 2 planned items › the roadmap item "Planned item 1001" runs the workflow "ai-develo |
| An edit whose stage was removed elsewhere is not saved, the screen says why and reloads |  | #287 | 13 | 8.5 | the roadmap has a stage of 2 planned items › the roadmap item "Planned item 1001" runs the workflow "ai-develo |
| A planned roadmap item with an input value its workflow does not accept shows a warning before it starts |  | #133 | 7 | ~5.7 | the roadmap has a stage of 2 planned items › the roadmap item "Planned item 1001" runs the workflow "feature"  |
| A planned roadmap item whose inputs its workflow accepts shows no input warning |  | #133 | 8 | ~5.9 | the roadmap has a stage of 2 planned items › the roadmap item "Planned item 1001" runs the workflow "feature"  |

### `fronts/build/features/roadmap-refactor-mode-130.feature` → build/roadmap

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A refactor item in a project set up with Remote shows that it opens a pull request, not "Merge local" |  | #130 | 10 | ~8.9 | the demo project's default workflow ends in the "remote" mode › the roadmap plans the item "Split the click ha |
| A refactor item in a project set up with Local still merges locally |  | #130 | 9 | ~7.4 | the demo project's default workflow ends in the "local" mode › the roadmap plans the item "Extract the price f |

### `fronts/build/features/roadmap-run-ending-792.feature` → build/roadmap

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| An item in Remote mode says it opens a PR and its pipeline ends in the PR |  | #792 | 11 | 7.5 | the demo project's default workflow ends in the "remote" mode › the roadmap plans the item "Item that opens a  |
| An item in Local mode on a project that defaults to PRs says it merges locally, explains why, and keeps Merge |  | #792 | 11 | 7.1 | the demo project's default workflow ends in the "remote" mode › the roadmap plans the item "Item that merges h |

### `fronts/build/features/roadmap-skip-next-804.feature` → build/roadmap

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| The Skip action names the next stage, and choosing to stay paused starts no run |  | #804 | 16 | 7.3 | the roadmap is paused by the item "Item that could not start", before the stage "After the skip" of the item " |
| Skipping when nothing would start asks nothing and works as before |  | #804 | 9 | 4.7 | the roadmap is paused by the item "Last item left", with nothing planned after it › I open "Backlog" in the si |

### `fronts/build/features/roadmap-stack-on-waiting-stage-807.feature` → build/roadmap

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A stage waiting for its merge shows the notice, and Stack starts the next stage from its branch |  | #807 | 10 | 6.2 | the roadmap's stage "Behind a PR" waits for the merge of the pull request #331 of "Item behind a PR", made in  |
| Move on starts the next stage from main, without the waiting stage's work |  | #807 | 9 | 5.8 | the roadmap's stage "Behind a PR" waits for the merge of the pull request #332 of "Item behind a PR", made in  |
| In Fork + PR mode the notice offers Move on but not Stack |  | #807 | 7 | 5.0 | the roadmap's stage "Behind a PR" waits for the merge of the pull request #333 of "Item behind a PR", made in  |

### `fronts/build/features/roadmap-test-stage-702.feature` → build/roadmap

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A built work item offers Start Test, and a click starts its Test run |  | #702 | 10 | 7.7 | the roadmap has the work item "Export to CSV" with 3 of 3 Progress steps done › I open "Backlog" in the sideba |
| A work item still in Build offers no Start Test, and nothing starts by itself |  | #702 | 9 | 8.5 | the roadmap has the work item "Export to CSV" with 3 of 3 Progress steps done › the roadmap has the work item  |
| The Test run of a built work item waits at the code owner's gate |  | #702 | 9 | 8.2 | the roadmap has the work item "Export to CSV" with 3 of 3 Progress steps done › I open "Backlog" in the sideba |

### `fronts/build/features/roadmap-waiting-merge-797.feature` → build/roadmap

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A run with an open PR waits for its merge, holds the next stage, and ends done once a person merges it |  | #797 | 24 | 9.0 | the roadmap is running the item "Item behind a PR", whose run finished with the pull request #321, before the  |
| A PR closed without merging fails the item, says so, and offers Retry and Skip |  | #797 | 13 | 5.8 | the roadmap is running the item "Item behind a PR", whose run finished with the pull request #322, before the  |
| A PR that cannot be read keeps the item waiting and says why |  | #797 | 12 | 5.6 | the roadmap is running the item "Item behind a PR", whose run finished with the pull request #323, before the  |

### `fronts/build/features/roadmap.feature` → build/roadmap

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A running roadmap item shows the run chip with a pulsing "Running" and opens its run |  | #266 | 8 | 5.4 | I open "Backlog" in the sidebar › I open the Roadmap |
| A failed run links to its run, a start that failed before any run offers Retry and Skip instead |  | #266 | 10 | 6.2 | I open "Backlog" in the sidebar › I open the Roadmap |
| Statuses read as words on the roadmap and in the run list, their ids kept aside |  | #266 | 7 | 7.0 | I open "Backlog" in the sidebar › I open the Roadmap |
| The green "+2 done" chip of a stage shows its done items without switching the roadmap to All |  | #267 | 12 | 7.2 | I open "Backlog" in the sidebar › I open the Roadmap |
| Expanding one stage's done items leaves the other stages folded |  | #267 | 9 | 5.8 | stage 3 of the roadmap also has an item done tonight › I open "Backlog" in the sidebar |
| The roadmap opens on the planned work of the last 24 hours |  | #268 | 10 | 5.6 | I open "Backlog" in the sidebar › I open the Roadmap |
| All shows the done and skipped items, Total reaches older work, Planned hides them again |  | #268 | 16 | 8.8 | the roadmap item "Dark scrollbars in the terminal dock" was skipped › I open "Backlog" in the sidebar |
| A long roadmap loads more items as I scroll, with a "Loading…" row |  | #268 | 8 | 82.9 | the roadmap has a stage of 200 planned items › I open "Backlog" in the sidebar |
| A running item shows a live timer in its Time line, within its estimate |  | #272 | 7 | 6.9 | I open "Backlog" in the sidebar › I open the Roadmap |
| A run far past its estimate shows its timer as over |  | #272 | 5 | 5.0 | the running demo run "run00016" started 400 minutes ago › I open "Backlog" in the sidebar |
| A run sent back from review to develop shows a fix round, same run, no progress drop |  | #272 | 11 | 8.6 | I open "Backlog" in the sidebar › I open the Roadmap |
| A roadmap item does not offer "Update the app after this" when no project is this app's repository |  | #279 | 9 | 6.7 | the roadmap has a stage of 2 planned items › I open "Settings" in the sidebar |
| A running roadmap shows a pulsing "Running" dot before its name, with Pause and Stop |  | #269 | 15 | 7.5 | the roadmap is running as a simulation › I open "Backlog" in the sidebar |
| Clear lives in the roadmap's ⋮ menu, which the keyboard opens and Escape closes | @quarantine | #269 | 15 | ~8.3 | I open "Backlog" in the sidebar › I open the Roadmap |
| The roadmap's filters sit on one filter row under the bar |  | #269 | 6 | 5.9 | I open "Backlog" in the sidebar › I open the Roadmap |
| With several alerts the roadmap's error shows first, the arrows go to the next one |  | #270 | 13 | 8.0 | I open "Backlog" in the sidebar › I open the Roadmap |
| The Board's "Not pushed" info alert opens the push dialog |  | #270 | 8 | 4.9 | I open "Backlog" in the sidebar › I open the Board as a kanban |
| A failed roadmap item asks the Oracle about its run, with the question prefilled |  | #271 | 8 | 7.0 | I open "Backlog" in the sidebar › I open the Roadmap |
| A running roadmap item does not offer to ask the Oracle about a failure |  | #271 | 5 | 5.2 | I open "Backlog" in the sidebar › I open the Roadmap |
| Removing a roadmap item can be undone from its toast |  | #281 | 9 | 7.0 | I open "Backlog" in the sidebar › I open the Roadmap |
| The roadmap's ⋮ menu restores an earlier version |  | #281 | 10 | 8.4 | I open "Backlog" in the sidebar › I open the Roadmap |
| A running item shows its issues, its cost and time meters, one status block and its pipeline | @quarantine | #282 | 9 | ~6.5 | I open "Backlog" in the sidebar › I open the Roadmap |
| Switching a planned item between Validated and Automatic adds and removes "Your check", saved at once | @quarantine | #282 | 14 | ~10.0 | I open "Backlog" in the sidebar › I open the Roadmap |
| A stage's actions live in its ⋮ menu, which the keyboard opens and Escape closes |  | #282 | 11 | 6.7 | I open "Backlog" in the sidebar › I open the Roadmap |
| Disabling a stage keeps it in place with a "Disabled" badge, and Enable brings it back |  | #284 | 13 | 8.7 | I open "Backlog" in the sidebar › I open the Roadmap |
| A disabled stage keeps its place, its number and its cards, also after a reload |  | #284 | 14 | 10.5 | I open "Backlog" in the sidebar › I open the Roadmap |
| No roadmap item shows an "Update the app after this" control, even with Self-healing on |  | #285 | 8 | 6.6 | the roadmap has a stage of 2 planned items › I open "Settings" in the sidebar |
| A shipped release shows as a "Release" block closed by a dashed line with its version |  | #291 | 7 | 7.1 | the project shipped the release "v0.9.1" with the done runs of stage 2 › I open "Backlog" in the sidebar |
| Choosing a release in the Releases filter shows only its stages, counted in the head |  | #291 | 9 | 9.9 | the project shipped the release "v0.9" with the done runs of stage 1 › the project shipped the release "v0.9.1 |
| Pausing a stage after the current step shows it paused, not failed, with no Retry or Skip on its items |  | #368 | 11 | 7.0 | the roadmap is running as a simulation › I open "Backlog" in the sidebar |
| Pause after this stage lets the waiting item of the stage start, then stops before the next stage | @quarantine | #391 | 19 | ~43.5 | the roadmap has two planned stages, items A and B in stage 1 and item C in stage 2, one run at a time › I open |
| Cancel pause takes the badge away and the roadmap goes on to the next stage |  | #391 | 14 | 73.8 | the roadmap has two planned stages, items A and B in stage 1 and item C in stage 2, one run at a time › I open |
| Pause now starts nothing new while the run in progress goes on, and Resume continues |  | #391 | 16 | 43.1 | the roadmap has two planned stages, items A and B in stage 1 and item C in stage 2, one run at a time › I open |
| Moving on past an item at a gate starts the next stage, the gate stays mine, and Approve ends the item done | @quarantine | #395 | 24 | ~13.5 | the roadmap has two planned stages, item A in Validated mode in stage 1 and item C in stage 2 › I open "Backlo |
| The Roadmap shows the base's known failures in one line, with a link to the details |  | #405 | 7 | 6.3 | the test "exports the monthly report" in "test/report.test.js" fails on the base of the demo project › I open  |
| A red test on the base puts a fix item, in Automatic mode, in a new stage before the current one |  | #405 | 7 | 5.1 | a base check after a merge finds the test "exports the monthly report" in "test/report.test.js" red › I open " |
| The roadmap bar sums up the planned cost and time of what is left, and what was spent |  | #421 | 7 | 5.2 | I open "Backlog" in the sidebar › I open the Roadmap |
| "By release" lists the planned work of each cut line, then what comes after the last one |  | #421 | 7 | 5.6 | I open "Backlog" in the sidebar › I open the Roadmap |
| Without cut lines the roadmap summary offers no "By release" toggle |  | #421 | 6 | 4.7 | the roadmap has no cut lines › I open "Backlog" in the sidebar |
| In Planned the Roadmap shows only the most recent release |  | #425 | 9 | 8.7 | the project shipped the release "v0.9" with the done runs of stage 1 › the project shipped the release "v0.9.1 |
| In All the Roadmap shows every release |  | #425 | 9 | 9.6 | the project shipped the release "v0.9" with the done runs of stage 1 › the project shipped the release "v0.9.1 |
| A release chosen in the Releases filter shows on its own, also in Planned |  | #425 | 10 | 9.2 | the project shipped the release "v0.9" with the done runs of stage 1 › the project shipped the release "v0.9.1 |
| Run later in Planned moves a stage past the next drawn stage, the hidden finished one keeping its order |  | #426 | 13 | 8.1 | the roadmap has a finished stage "Finished earlier" after stage 3 › I open "Backlog" in the sidebar |
| Run later on the lowest drawn stage, with finished stages after it, moves it to the end |  | #426 | 10 | 7.2 | the roadmap ends with 2 finished stages › I open "Backlog" in the sidebar |
| While a run is active, a refresh updates a row in place and keeps my scroll position |  | #491 | 11 | 22.6 | the roadmap has a stage of 40 planned items › I open "Backlog" in the sidebar |
| A planned release shows its card right after its dashed line, with the stages it closes and its estimate |  | #555 | 8 | 6.2 | I open "Backlog" in the sidebar › I open the Roadmap |
| Disabling the stage before a planned release leaves the release in place |  | #555 | 13 | 10.5 | I open "Backlog" in the sidebar › I open the Roadmap |
| Removing a planned release can be undone from its toast |  | #555 | 9 | 7.9 | I open "Backlog" in the sidebar › I open the Roadmap |
| The stage with a running item is Current, an earlier open stage shows "Next" |  | #552 | 8 | 5.8 | the roadmap has an open stage "Earlier work" before stage 2 › I open "Backlog" in the sidebar |
| With nothing running the first open stage is Current and no stage shows "Next" |  | #552 | 6 | 4.3 | the roadmap has two planned stages, items A and B in stage 1 and item C in stage 2, one run at a time › I open |
| A finished item that merged cleanly shows its Merge station as done |  | #614 | 5 | 5.7 | I open "Backlog" in the sidebar › I open the Roadmap |
| A running item's cost meter shows a new session cost of its run without reloading |  | #615 | 6 | 8.4 | I open "Backlog" in the sidebar › I open the Roadmap |
| On a long roadmap a stage's ⋮ menu opens at once in place, its entries grouped, "Remove from roadmap" last | @quarantine | #748 | 14 | ~7.9 | the roadmap ends with 200 planned stages of one item each › I open "Backlog" in the sidebar |
| Remove from roadmap asks first naming the stage and its items, then takes them off the roadmap, the issues kept |  | #748 | 16 | 9.1 | the backlog has the open issues "Tidy the settings page" and "Rename the export button" › the roadmap ends wit |
| Remove from roadmap is refused on a stage whose item runs, its reason in the tooltip only |  | #748 | 11 | 7.7 | I open "Backlog" in the sidebar › I open the Roadmap |
| A failed release is removed from the roadmap from its ⋮ menu, after a confirm, and Undo brings it back |  | #210 | 17 | ~9.7 | the roadmap's cut line "v0.10" became the release "1.0.0", whose release run failed › I open "Backlog" in the  |
| The run of a release removed from the roadmap stays listed in Runs |  | #210 | 10 | ~8.1 | the roadmap's cut line "v0.10" became the release "1.0.0", whose release run failed › I open "Backlog" in the  |
| A running release's ⋮ menu offers Stop and Open run, never Remove |  | #210 | 8 | ~6.2 | the roadmap's cut line "v0.10" became the release "1.0.0", whose release run is still running › I open "Backlo |
| A stage's ⋮ menu opened at the bottom of a short window shows whole inside it, its first entry visible |  | #131 | 10 | ~4.0 | the roadmap ends with 6 planned stages of one item each › I open "Backlog" in the sidebar |
| Clicking the "Disabled" badge of a disabled stage enables it, and Undo disables it again |  | #131 | 12 | ~9.0 | I open "Backlog" in the sidebar › I open the Roadmap |
| The "Disabled" badge is reached with Tab and enables the stage with Enter or Space |  | #131 | 15 | ~10.2 | I open "Backlog" in the sidebar › I open the Roadmap |
| A stage with a run offers "Open run" first in its ⋮ menu, which opens that run and closes the menu |  | #136 | 10 | ~7.2 | I open "Backlog" in the sidebar › I open the Roadmap |
| A stage whose items have no run offers no "Open run", its ⋮ menu starts with Disable |  | #136 | 6 | ~6.1 | I open "Backlog" in the sidebar › I open the Roadmap |
| Opened with the keyboard, a stage's ⋮ menu focuses "Open run" first and Escape gives the focus back to ⋮ |  | #136 | 10 | ~6.9 | I open "Backlog" in the sidebar › I open the Roadmap |
| The Roadmap's header shows the state, the numbers and the view in their bands, with no activity when nothing runs |  | #750 | 16 | 15.4 | I open "Backlog" in the sidebar › I open the Roadmap |
| A running roadmap shows a "Running" pill with Pause, Stop and ⋮; once paused, Resume, Stop and ⋮ |  | #750 | 10 | 10.3 | the roadmap is running as a simulation › I open "Backlog" in the sidebar |
| While the base check runs, the activity band names it with its start and commit, and "View terminal" opens its log |  | #750 | 12 | 93.9 | the base check is set to "Issue + fix item" › the demo project is a git repository on the base "main" whose su |
| A stage moved before the running stage waits for it, and only the running stage is Current |  | #697 | 15 | 10.0 | the roadmap is running as a simulation › the roadmap has an open stage "Earlier work" before stage 3 |
| A Security row's findings fold past 3 lines and expand and collapse with Show more / Show less |  | #187 | 16 | ~8.4 | the roadmap has a planned Security item "Upgrade the vulnerable npm dependencies" fixing these findings: › I o |
| A Security row with 3 finding lines or fewer shows them all and no Show more |  | #187 | 7 | ~5.9 | the roadmap has a planned Security item "Upgrade three npm packages" fixing these findings: › I open "Backlog" |

### `fronts/build/features/run-card.feature` → build/runs-list

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| An expanded run opens on what it produced, beside its commits |  | #289 | 16 | 5.6 | a finished demo run "res00225" with a result summary, screenshots, tests, reports, process and internal files  |
| A run with only process files says so, and Show all reveals them |  | #289 | 10 | 5.0 | the demo workspace gains a finished run "prc00289" that only has logs and a handoff note › I open "Runs" in th |
| Review changes opens the changes viewer on the run's commits |  | #289 | 7 | 4.9 | a finished demo run "res00225" with a result summary, screenshots, tests, reports, process and internal files  |
| An expanded run offers only Send to supervisor and Open run, and Open run shows its details |  | #409 | 9 | 5.2 | a finished demo run "res00225" with a result summary, screenshots, tests, reports, process and internal files  |
| Send to supervisor opens the Supervisor's drawer with the run attached |  | #409 | 9 | 5.1 | a finished demo run "res00225" with a result summary, screenshots, tests, reports, process and internal files  |

### `fronts/build/features/run-chat-orchestrator-795.feature` → build/run

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| The suite's orchestrator message shows it working while it runs, then its result, next to the agents' messages |  | #795 | 8 | 45.0 | I start a simulated run with the task "Add a /health endpoint" › I switch the run to its chat |
| The orchestrator's message expands to the tail of the step's log, with a link to the whole log |  | #795 | 9 | 45.1 | I start a simulated run with the task "Add a /health endpoint" › I switch the run to its chat |
| A failed suite's orchestrator message says it failed, with the number of failing tests |  | #795 | 4 | 4.3 | I start a simulated Feature run with the task "Add a /health endpoint" whose "Run suite (Unit)" fails once › I |

### `fronts/build/features/run-chat-uniform-201.feature` → build/run

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A Security run's chat shows the gate, the orchestrator's messages and my answer in the same mould |  | #201 | 9 | ~5.3 | a simulated Security run of the package "next" that only a major upgrade to "15.5.28" fixes is open › I open t |

### `fronts/build/features/run-dependency-guard-166.feature` → build/run

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A new direct dependency with clean checks stops at the "New dependency" gate, and approving it lets the run go on |  | #166 | 8 | ~3.3 | I open the Start panel › I pick "Validated" for "Validation" |
| A new dependency whose name is close to a popular package shows the warning on the gate card |  | #166 | 6 | ~2.7 | I open the Start panel › I pick "Validated" for "Validation" |
| A version bump of a dependency the project already has goes on with no gate |  | #166 | 6 | ~2.8 | I open the Start panel › I pick "Validated" for "Validation" |

### `fronts/build/features/run-pr-checks-wait-184.feature` → build/run-pull-requests

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| While its pull request has no check yet, the Merge station and the run's status say it waits for the PR's checks |  | #184 | 5 | ~4.2 | a simulated Feature run in "Remote (pull request)" mode is open whose pull request has no check registered yet |
| In a project whose CI does not run on pull requests, a Remote run goes straight from its pull request to the PR monitor |  | #184 | 10 | ~7.6 | the demo project's CI runs only on pushes to "main", not on pull requests › I open the Start panel |

### `fronts/build/features/run-pr-fix-811.feature` → build/run-pull-requests

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A simulated request for changes goes to the developer on the click, and the run returns to the monitor |  | #811 | 18 | 9.7 | the pull request #42 on the platform has changes requested by "maria", who has write access, on "src/health.js |
| A comment from someone without write access is shown as untrusted and cannot be sent |  | #811 | 17 | 9.0 | the pull request #42 on the platform has changes requested by "maria", who has write access, on "src/health.js |

### `fronts/build/features/run-pr-merge-810.feature` → build/run-pull-requests

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A simulated ready pull request merges from the card and the run ends |  | #810 | 15 | 10.1 | the pull request #42 on the platform is ready to merge › I open the Start panel |
| A merge the platform refuses shows its message and nothing reads as merged |  | #810 | 12 | 7.3 | the pull request #42 on the platform is ready to merge › merging the pull request #42 on the platform fails wi |
| A blocked pull request names what blocks it with no Merge, and closing it after confirming fails the run |  | #810 | 17 | 9.3 | the pull request #42 on the platform has the job "unit-tests" failed, changes requested by "maria", a conflict |

### `fronts/build/features/run-pr-monitor-809.feature` → shell/shell-and-home

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| The run waits in the PR monitor with no Approve, then ends successfully once the PR is merged |  | #809 | 16 | 9.6 | the pull request #42 on the platform is ready to merge › I open the Start panel |
| The PR monitor says what blocks the merge, and a PR closed without merging fails the run, saying so | @quarantine | #809 | 15 | ~8.7 | the pull request #42 on the platform has the job "unit-tests" failed, changes requested by "maria", a conflict |
| A read of the PR that fails keeps the last state and says when it was read |  | #809 | 14 | 9.2 | the pull request #42 on the platform is ready to merge › I open the Start panel |

### `fronts/build/features/run-tabs.feature` → build/run

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A live run opens on Details with the tab row first and the run's actions on it |  | #410 | 9 | 6.1 | I start a simulated run with the task "Add a /health endpoint" › an agent's turn of the run is under way |
| Switching between Chat and Details keeps the tab row in the same place |  | #410 | 11 | 7.9 | I start a simulated run with the task "Add a /health endpoint" › I note where the run's tab row is |
| The 3D tab opens the 3D view, and closing it returns to the tab it came from |  | #410 | 8 | 6.7 | I start a simulated run with the task "Add a /health endpoint" › I open the run's "Chat" tab |

### `fronts/build/features/run.feature` → build/run

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A simulated run starts and reaches a gate | @smoke | #222 #759 | 6 | 4.8 | I open the Start panel › I pick "Validated" for "Validation" |
| The gate card shows its summary and its buttons | @smoke | #222 #759 | 6 | 5.7 | I open the Start panel › I pick "Validated" for "Validation" |
| The Start panel offers the test options as pills |  | #203 | 6 | 4.8 | I open the Start panel › I pick "Run existing" for "Unit tests" |
| The run shows its test options as pills |  | #203 #216 | 7 | 5.1 | I open the Start panel › I pick "Run existing" for "Unit tests" |
| The Start panel of Feature offers the developer's effort next to the developer's model |  | #286 | 6 | 4.5 | I open the Start panel › I choose the workflow "feature" in the Start panel |
| The Start panel offers Rust as a project language |  | #340 | 5 | 4.6 | I open the Start panel › I choose the workflow "feature" in the Start panel |
| A run with a timed-out attempt marks its estimated cost |  | #233 | 9 | 4.3 | I open "Home" in the sidebar › I open the "Analytics" tab of Home |
| An old run's stopped attempt shows its cost as not recorded |  | #233 | 7 | 4.1 | I open "Home" in the sidebar › I open the "Analytics" tab of Home |
| A human gate opens the Oracle with the gate as context | @quarantine | #183 | 8 | ~6.1 | I start a simulated run with the task "Add a /health endpoint" › I click the gate's "Interact with Oracle" but |
| The gate's context chip can be removed from the Oracle's question box | @quarantine | #183 | 7 | ~5.8 | I start a simulated run with the task "Add a /health endpoint" › I click the gate's "Interact with Oracle" but |
| Asking the Oracle about a gate never answers the gate | @quarantine | #183 | 8 | ~6.1 | I start a simulated run with the task "Add a /health endpoint" › I click the gate's "Interact with Oracle" but |
| The chat of a run interrupted at a gate says where it stopped and offers Resume |  | #288 | 8 | 6.0 | the demo project has a run "int00288" interrupted at the gate "Developer check" › I open "Runs" in the sidebar |
| Resume in the chat of an interrupted run opens the resume dialog on the stopped step |  | #288 | 7 | 6.4 | the demo project has a run "int00288" interrupted at the gate "Developer check" › I open "Runs" in the sidebar |
| A simulated Feature run shows Warm Up right before Develop, run by the mapper |  | #301 | 9 | 6.2 | I choose the workflow "feature" in the Start panel › I pick "Validated" for "Validation" |
| When Warm Up fails, the run goes on to Develop | @quarantine | #301 | 8 | ~5.6 | the demo project has a finished AI Development run "wup00301" whose Warm Up failed › I open "Runs" in the side |
| The suite step's card shows the affected scope, why each test file ran, and the full run's log |  | #304 | 8 | 6.3 | the demo project has a finished AI Development run "sui00304" whose suite ran the affected tests, then the who |
| The run report shows the suite's scope and selection |  | #304 | 7 | 6.6 | the demo project has a finished AI Development run "sui00304" whose suite ran the affected tests, then the who |
| The agents table says which sessions resume warm, which start fresh from a note, and which are closed |  | #320 | 10 | 6.5 | the demo project has a run "wrm00320" stopped at the gate "Developer check" whose persistent "reviewer" last t |
| A persistent session idle for more than an hour resumes cold, with its context size |  | #320 | 6 | 6.4 | the demo project has a run "cld00320" stopped at the gate "Developer check" whose persistent "reviewer" last t |
| The gate card says what Continue re-reads, and that nothing resumes cold right after the turns | @quarantine | #320 | 5 | ~4.8 | I start a simulated run with the task "Add a /health endpoint" |
| A turn on a model Claude Code does not know shows its cost estimated from tokens, in the run list and on the Run screen |  | #369 | 15 | 8.2 | the demo project has a finished AI Development run "est00369" › its "developer" turn ran on "claude-haiku-5-5" |
| A turn on a model with no price shows its cost as unknown, never the CLI's number |  | #369 | 11 | 7.6 | the demo project has a finished AI Development run "unk00369" › its "developer" turn ran on "claude-haiku-5-5" |
| A run with a turn of unknown cost marks its total, in the run list and on the Run screen |  | #72 | 13 | 7.6 | the demo project has a finished real run "unk00072" › its "developer" turn ran on the known model "claude-opus |
| The run list, the Run screen and Usage give the same cost for a run with a turn of unknown cost |  | #72 | 12 | 7.2 | the demo project has a finished real run "one00072" › its "developer" turn ran on the known model "claude-opus |
| A Product Owner call is in Usage's month cost |  | #72 | 7 | 6.4 | I open "Usage" in the sidebar › I note the month cost of Claude Code in Usage |
| Pausing a run after the current turn lets the agent finish, then the run stops as Paused and offers Resume |  | #368 | 11 | 39.0 | I start a simulated run with the task "Add a /health endpoint" › an agent's turn of the run is under way |
| Cancelling a pause keeps the run going after the current turn |  | #368 | 9 | 26.4 | I start a simulated run with the task "Add a /health endpoint" › an agent's turn of the run is under way |
| The Start panel of Feature offers the suite policy, Ask by default |  | #396 | 6 | 4.9 | I open the Start panel › I choose the workflow "feature" in the Start panel |
| A run that reached the build without a green suite shows "Not tested green" |  | #396 | 8 | 5.4 | the demo project has a finished AI Development run "red00396" that reached the build with the suite red outsid |
| A run whose suite was green shows no "Not tested green" pill |  | #396 | 6 | 5.0 | the demo project has a finished AI Development run "sui00304" whose suite ran the affected tests, then the who |
| A run on a project with no tests says nothing was tested, never that the tests failed |  | #71 | 9 | 5.5 | the demo project has a finished AI Development run "not00071" whose suite was not run because the project has  |
| A run on a project with no test runner says it was not tested for lack of a test command |  | #81 | 7 | 5.0 | the demo project has a finished AI Development run "cmd00081" whose suite was not run because there is no test |
| A run whose gate the supervisor answered says so in its chat |  | #71 | 7 | 5.4 | the demo project has a finished AI Development run "sup00071" whose test gate the supervisor answered with "co |
| The Start panel of Feature goes on with a project with no tests by default, and can ask instead |  | #71 | 6 | 4.5 | I open the Start panel › I choose the workflow "feature" in the Start panel |
| An ended suite step's card offers "Live terminal" and "↗", and Live terminal shows its log read-only |  | #465 | 11 | 6.1 | the demo project has a finished AI Development run "sui00304" whose suite ran the affected tests, then the who |
| An agent step keeps its session's terminal buttons |  | #465 | 8 | 5.5 | the demo project has a finished AI Development run "sui00304" whose suite ran the affected tests, then the who |

### `fronts/build/features/simulated-run-cost-31.feature` → build/run

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A simulated run waiting at its gate shows no spend in its run chat |  | #31 | 8 | 5.2 | I open the Start panel › I pick "Validated" for "Validation" |
| A simulated roadmap run shows no spend on its card, adds nothing to Spent and shows no spend in its chat |  | #31 | 14 | 7.6 | the roadmap plans the item "Simulated item spends nothing" on the workflow "feature" in "local" mode › I open  |

### `fronts/build/features/supervisor-gates-124.feature` → ai/agents-and-oracle

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| The Supervisor leaves a Continue against the recommended Stop to me: the gate waits with its recommendation and reason |  | #124 | 8 | ~5.6 | the demo project has a Feature run "sgw00124" waiting at its test gate, where the Supervisor would answer "con |
| A gate the Supervisor answered with its recommended choice shows on the Run screen who answered, the answer and why |  | #124 | 8 | ~5.6 | the demo project has a finished Feature run "sga00124" whose test gate the Supervisor answered with the recomm |
| In Português (Brasil), the morning summary lists the gate the Supervisor crossed last night with its reason |  | #124 | 11 | ~7.5 | the Night watch ended 2 hours ago › the demo project has a real Feature run "sgn00124" from last night whose t |

### `fronts/build/features/workflow-runs.feature` → build/runs-list

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| Picking a workflow lists only its runs, with its run count |  | #310 | 8 | 5.1 | I open "Runs" in the sidebar › I filter the runs by the workflow "AI development local hero" |
| The workflow filter combines with the Failed chip, whose count follows it |  | #310 | 9 | 4.8 | I open "Runs" in the sidebar › I filter the runs by the workflow "AI development local hero" |
| The workflow filter stays while moving between tabs, and "All workflows" clears it |  | #310 | 11 | 6.2 | I open "Runs" in the sidebar › I filter the runs by the workflow "AI development local hero" |

### `fronts/build/features/workflows-import.feature` → build/workflows

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| Importing a workflow file warns that it is code, lists what it does, and adds it as a custom workflow |  | #488 | 8 | 6.0 | I open "Definitions" in the sidebar › I import the workflow file "shared-retro-notes.yaml" from the Workflows  |
| Cancelling the import warning writes nothing |  | #488 | 6 | 4.9 | I open "Definitions" in the sidebar › I import the workflow file "shared-retro-notes.yaml" from the Workflows  |
| A workflow the loader rejects is refused with the loader's reasons and nothing is written |  | #488 | 6 | 4.8 | I open "Definitions" in the sidebar › I import the workflow file "broken-workflow.yaml" from the Workflows scr |

### `fronts/build/features/workflows-repository.feature` → build/workflows

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A repository's own workflow is listed under its category, off until the owner accepts it |  | #485 | 7 | 7.0 | the project's repository declares its own workflow "repo-triage" in the "Intake" category › I open "Definition |
| A repository workflow waiting for acceptance is counted in the menu and highlighted until accepted |  | #794 | 12 | 8.8 | the project's repository declares its own workflow "repo-triage" in the "Intake" category › I open "Definition |
| A collapsed Workflows menu group shows the count on the group |  | #794 | 6 | 5.9 | the project's repository declares its own workflow "repo-triage" in the "Intake" category › I collapse the "Wo |
| The count follows the project chosen in the header |  | #794 | 9 | 8.5 | the workspace has a second project "billing-service" whose backlog has the open issue "Refund a failed payment |
| A malformed repository manifest is reported and the workspace's workflows are still listed |  | #485 | 5 | 6.4 | the project's repository has a malformed workflows manifest › I open "Definitions" in the sidebar |
| Each workflow category explains in one line what it is for |  | #485 | 6 | 5.0 | I open "Definitions" in the sidebar |
| The owner's edited workspace copy runs instead of the repository's copy of the same workflow |  | #554 | 6 | 8.8 | the workspace holds an edited copy of the workflow "issue" › the project's repository declares its own copy of |
| Without an edited workspace copy the repository's copy runs at its commit |  | #554 | 4 | 6.2 | the project's repository declares its own copy of the workflow "issue" › I open "Definitions" in the sidebar |
| A project that prefers the repository's workflows runs the repository's copy over the owner's edited one |  | #554 | 10 | 10.6 | the workspace holds an edited copy of the workflow "issue" › the project's repository declares its own copy of |

### `fronts/plan/features/arena.feature` → build/runs-list

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A cancelled Arena run's side column keeps its sections apart at the minimum window size in the <theme> theme |  | #311 | 9 | ~7.8 | the demo project has a cancelled AI Arena run "arn00311" whose reference document has a long name › I open "Ru |
| A cancelled Arena run's peer scores keep a visible bar beside each model at the minimum window size |  | #311 | 8 | 10.6 | the demo project has a cancelled AI Arena run "arb00311" whose reference document has a long name › I open "Ru |

### `fronts/plan/features/discovery.feature` → plan/discovery

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| An idea accepted in the Inbox shows in Triage and moves to Shape with "Move to…" |  | #257 | 9 | 5.4 | I accepted the idea "Export runs as CSV" in the Inbox › I open "Discovery" in the sidebar |
| Moving a card into a full Shape column asks to confirm and turns the column amber |  | #257 | 9 | 10.5 | the Discovery column "Shape" holds 5 cards and "One idea too many" waits in Triage › I move the Discovery card |
| A bug card runs in the fast lane and moves from Triage straight to Define |  | #257 | 8 | 5.0 | I accepted the idea "Crash when a run is stopped" in the Inbox › I open "Discovery" in the sidebar |
| A card shows its clarity score and its panel lists what is missing |  | #166 | 7 | 4.0 | the Discovery card "Export runs as CSV" waits in "Shape", scored 72% clear by "Product Owner" on "2026-10-01T0 |
| A card below the clarity bar is refused in Ready and can be moved anyway with a reason |  | #166 | 12 | 4.9 | the Discovery card "Share a run report" waits in "Define", 60% clear with about 2 h of work › I open "Discover |
| The board shows how many nights of agent work are ready, counting only clear cards |  | #166 | 8 | 5.1 | these Discovery cards wait in "Define": › I open "Discovery" in the sidebar |
| A clear Ready card is committed to the backlog and moves to the Committed list |  | #258 | 11 | 5.0 | the Discovery card "Export runs as CSV" waits in "Define", 90% clear with about 3 h of work › I open "Discover |
| A Ready card below the clarity bar cannot be committed and offers Grill me |  | #258 | 8 | 4.6 | the Discovery card "Share a run report" waits in "Define", scored 70% clear by "Product Owner" on "2026-10-01T |
| A backlog issue filed from a committed card shows its badge, which opens the card read-only |  | #258 | 10 | 5.4 | the Discovery card "Per-project budget" waits in "Define", 92% clear with about 2 h of work › I open "Discover |
| Moving a card into Shape asks to run its automation and, accepted, the card shows it Running |  | #259 | 8 | 5.0 | I accepted the idea "Export runs as CSV" in the Inbox › I open "Discovery" in the sidebar |
| With the Shape automation turned off, moving a card into Shape proposes nothing |  | #259 | 8 | 5.0 | I accepted the idea "Keyboard shortcuts" in the Inbox › I open "Discovery" in the sidebar |
| The column automation settings show the Shape automation and its mode |  | #259 | 5 | 3.6 | I open "Discovery" in the sidebar › I open the automation settings of the Discovery column "Shape" |
| "Write a document" on a card runs the writer and brings the document back to the card |  | #649 | 12 | 5.4 | the Discovery card "Export runs as CSV" waits in "Shape", 70% clear with about 3 h of work › I open "Discovery |

### `fronts/plan/features/docs.feature` → plan/documents

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A new item's intent is drafted, changed on a selected passage, reviewed and accepted | @smoke | #647 | 11 | 5.7 | I open "Documents" in the sidebar › I start a new item "Export runs as CSV" |
| The spec of an accepted intent is written and signed off, and the next steps wait for my click |  | #647 | 10 | 4.9 | the demo project's repository has the item "Export runs as CSV" with an accepted intent › I open "Documents" i |
| Undoing a change in the unreviewed queue brings the previous text back | @quarantine | #647 | 11 | ~6.1 | I open "Documents" in the sidebar › I start a new item "Keyboard shortcuts" |
| The Documents list shows each item's stages and status, next to the New item panel | @visual | #671 | 10 | 4.0 | the demo project's repository has the item "Export runs as CSV" with an accepted intent › I open "Documents" i |
| The editor shows the item's six stages, the contents, the toolbar and the writer panel | @visual | #671 | 12 | 4.8 | the demo project's repository has the item "Export runs as CSV" with an accepted intent › I open "Documents" i |
| After the review, the sign-off gate shows the front matter to come and the next steps | @visual | #671 | 13 | 4.8 | the demo project's repository has the item "Export runs as CSV" with an accepted intent › I open "Documents" i |
| A document's row shows its title and its stages on one line, with its status at the right |  | #696 | 5 | 4.4 | the demo project's repository has the item "Export runs as CSV" with an accepted intent › I open "Documents" i |
| A long title is cut with an ellipsis and its row stays on one line |  | #696 | 6 | 4.5 | the demo project's repository has the item "Export every run of the selected project as a CSV file with its st |
| The editor's toolbar ends with Send to review, right after Versions |  | #696 | 6 | 5.2 | the demo project's repository has the item "Export runs as CSV" with an accepted intent › I open "Documents" i |
| The Intents list opens an item's draft intent, and once accepted it reads "accepted" |  | #650 | 12 | 5.0 | the demo project's repository has the item "Export runs as CSV" with a draft intent › I open "Documents" in th |
| An item whose documents name its issue links to that issue instead of offering to create it |  | #12 | 5 | ~4.3 | the demo project's repository has the item "Export runs as CSV" with a signed-off spec filed as "#629 (phase 1 |
| An item with a signed-off spec, no plan and no issue still offers to write the plan and to create its issues |  | #12 | 5 | ~4.3 | the demo project's repository has the item "Export runs as CSV" with a signed-off spec and no issue › I open " |
| A built item whose test passed is shown as done, its stages complete, after the items in progress |  | #12 | 8 | ~4.9 | the demo project's repository has the item "Archive old runs" built and tested, its test passed › the demo pro |

### `fronts/plan/features/inbox.feature` → plan/inbox

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| Capturing an idea from the empty Inbox puts its card at the top of the list |  | #256 | 6 | 3.9 | I open "Inbox" in the sidebar › I capture the idea "Export runs as CSV" with the text "The owner wants a sprea |
| Accepting an opened card moves it out of the Inbox; Esc closes a card without a change |  | #256 | 10 | 4.4 | I captured the idea "Dark mode for the run log" in the Inbox › I open the Inbox card "Dark mode for the run lo |
| Discarding a card with a reason archives it and leaves the Inbox empty |  | #256 | 6 | 4.2 | I captured the idea "Rewrite the engine in Rust" in the Inbox › I open the Inbox card "Rewrite the engine in R |
| Importing a backlog document previews its items, then creates one card per item in the document's order |  | #322 | 9 | 4.0 | I open "Inbox" in the sidebar › I import into the Inbox the file "BACKLOG.md" with the content: |
| Cancelling the import preview leaves the Inbox unchanged |  | #322 | 7 | 3.8 | I open "Inbox" in the sidebar › I import into the Inbox the file "BACKLOG.md" with the content: |
| Importing an empty file says the document is empty and offers nothing to create |  | #322 | 6 | 3.8 | I open "Inbox" in the sidebar › I import into the Inbox the empty file "BACKLOG.md" |

### `fronts/plan/features/mockups.feature` → plan/mockups

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| A project without mockups shows the empty state with the kit's cost estimate |  | #625 | 5 | 3.7 | I open "Mockups" in the sidebar |
| A mockup created from a prompt shows as a card in the gallery |  | #625 | 4 | 3.9 | I open "Mockups" in the sidebar › I create the mockup "Orders dashboard" from the prompt "A table of the lates |
| Clicking an element of the canvas puts it in the designer chat as a selection chip |  | #625 | 7 | 7.1 | the project has the mockup "Orders dashboard" with a button "Export" › I open "Mockups" in the sidebar |
| The Kit tab lists the kit's tokens and components with a live preview |  | #835 | 6 | 4.6 | the project has a visual kit with the token "--color-primary" and the component "Button/primary" › I open "Moc |
| A kit component opens large, on another background and at another width |  | #191 | 7 | ~5.4 | the project has a visual kit with the token "--color-primary" and the component "Button/primary" › I open "Moc |
| The editor shows the screen in the Phone frame and keeps a new variant as the current one |  | #835 | 8 | 8.7 | the project has the mockup "Orders dashboard" with a button "Export" › I open "Mockups" in the sidebar |
| Comparing the two latest versions shows them side by side with the changed nodes highlighted |  | #835 | 8 | 9.3 | the project has the mockup "Orders dashboard" with a button "Export" › the mockup "Orders dashboard" has a new |
| Reviewing the screen shows its cost estimate first and the findings only after confirming |  | #836 | 8 | 8.1 | the project has the mockup "Orders dashboard" with a button "Export" › I open "Mockups" in the sidebar |
| Starting a development run from the editor opens the Start panel with the mockup's frozen version and starts no run |  | #836 | 7 | 7.6 | the project has the mockup "Orders dashboard" with a button "Export" › I open "Mockups" in the sidebar |
| Preparing issues from a version opens the commit dialog with the selected region cropped and files nothing before confirming |  | #836 | 9 | 8.3 | the project has the mockup "Orders dashboard" with a button "Export" › the mockup "Orders dashboard" is attach |
| Exporting the chosen mockups to the repository opens the Start panel on the export workflow and starts no run |  | #837 | 7 | 5.2 | the project has the mockup "Orders dashboard" with a button "Export" › the project has the mockup "Settings pa |
| The live link of a mockup is unavailable until the security review is done |  | #837 | 5 | 6.8 | the project has the mockup "Orders dashboard" with a button "Export" › I open "Mockups" in the sidebar |
| A project without Storybook keeps the static kit and the editor says so |  | #837 | 6 | 6.5 | the project has no Storybook › the project has the mockup "Orders dashboard" with a button "Export" |
| While the kit's components are being mapped the Mockups screen shows a loader, then the components without a reload |  | #189 | 10 | ~5.7 | the project's visual kit has the token "--color-primary" and its components are being mapped › I open "Mockups |
| A failed mapping of the components leaves the kit with its tokens only, a warning and Retry |  | #189 | 7 | ~4.9 | the project's visual kit has the token "--color-primary" and the mapping of its components failed › I open "Mo |
| A mockup the designer is drawing shows "Drawing…" in the gallery and a loader in its editor |  | #192 | 7 | ~7.4 | the designer is drawing the mockup "Orders dashboard" › I open "Mockups" in the sidebar |
| A mockup the designer failed to draw shows "Failed" in the gallery with "Try again" |  | #192 | 5 | ~4.3 | the designer failed to draw the mockup "Orders dashboard" › I open "Mockups" in the sidebar |
| New mockup proposes Claude Code with Fable 5.2, recommended for mockups, and its estimate names Fable |  | #194 | 6 | ~1.8 | I open "Mockups" in the sidebar › I open the New mockup dialog |
| A mockup created with Codex in simulation keeps Codex's model in its chat and for the next mockup |  | #194 | 13 | ~6.1 | I open "Mockups" in the sidebar › I open the New mockup dialog |
| A CLI that is not installed is offered disabled with the reason |  | #194 | 4 | ~1.3 | I open "Mockups" in the sidebar › I open the New mockup dialog |

### `fronts/plan/features/planning-workflows.feature` → build/workflows

| Scenario | Tags | Issues | Steps | Time (s) | Shared path |
|---|---|---|---:|---:|---|
| Plan & Design offers Documents, without the Write & Review and AI Arena screens |  | #648 | 4 | 3.6 | (launch only) |
| The Pipelines tab lists the Planning pipelines under their new names |  | #648 | 7 | 3.5 | I open "Pipelines" in the sidebar |
| A new item can be drafted by several writers |  | #648 | 5 | 3.3 | I open "Documents" in the sidebar › I open the New item panel |
