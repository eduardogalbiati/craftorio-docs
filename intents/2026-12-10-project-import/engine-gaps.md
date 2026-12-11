# What the screens promise and the engine does not do today

Part of the intent `intent.md`. Read against `eduardogalbiati/craftorio` at `746fa6953` (2026-12-10 23:47); paths are from the repository root, lines at that commit. The first version was read at `f7fd61ff5`; since then #579, #584, #571, #573, #581 and #596 closed, and each row they touched was checked in the code, not only in the issue. "Issue" is the issue that covers the gap (**closed** when the code now does it); **none** means no issue was found (the issues listed at the end were read with `gh issue view`, and the open issues were searched by keyword). "Until then" is what the screen shows while the gap is open, so that it never promises what does not happen.

Rule for every "until then": a screen shows a choice only if the engine does what it says, or says plainly that it is not done yet. The "until then" column is a proposal of this document, except 3.4 and 3.5 (the menu study's order, `~/menu-study/ordem.md`) and the rows that follow the rule of the epic #594 (owner, 2026-12-10): **the back end comes first and works with no screen** (its channel, the command line, the import's test repositories); the screens are built after, each with its approved mockup, and only connect to it.

## 1. Reading the project (the facts of `rules.md` and of `regras.json` v2)

| # | The screen promises | Today | Issue | Until then |
|---|---|---|---|---|
| 1.1 | A test branch (`develop` or any name) is recognised by what it does, and is the base of the work | **done**: `branchRoles` reads the merges of every branch, `packages/engine/domains/releases/branch-roles.js` l. 195-224 (more than two fixed branches: asked, l. 219-221); the base becomes the run default, `project-run-defaults.js` l. 306-315 | #581 **closed** | as designed; with three fixed branches the person picks (1.15) |
| 1.2 | Squash merges are pull requests; a team is never read as alone | **done**: `squashesOf` and `landingOf`, `packages/engine/service/areas/workflow-interview.js` l. 134-166 (a doubt is asked, l. 152) | #581 **closed** | as designed |
| 1.3 | Robots do not count as people; one person with two names counts once | **done**: `ROBOT`, same file l. 108-109; `peopleOf` l. 91 | #581 **closed** | as designed |
| 1.4 | "Vai direto para os clientes" is recognised from any deploy, with the file as the reason | **done**: `PUBLISH_LINES`, `packages/engine/domains/releases/release-analysis.js` l. 56-68 (package, image, copy to a server, deploy step, production environment) | #581 **closed** | as designed |
| 1.5 | The test branch updates a test environment (`testeAr`) | `deployBranches` lists the branches the CI deploys from (`release-analysis.js` l. 149-165), used only to tell production apart (`branch-roles.js` l. 151-155); nothing says "test environment" | **none** (#599 reads the CI in the background, without this fact) | the option "Sim, atualiza a partir da `{teste}`" is shown, never pre-marked |
| 1.6 | "Poucos testes" (fewer than 10 test files) | `hasTestFiles`, `packages/engine/engine/test-paths.js` l. 79, yes/no only | #578, #575 | "tem testes" is said only with a number; with none read, the rules for "no tests" apply |
| 1.7 | The test command of every part of the project | `detectTestCommand`, `packages/engine/engine/suite-step.js` l. 148, the first one at the root | #575 | "Foi isto que entendi" says which part has no command |
| 1.8 | The project's language, not JavaScript by default; server pages are screens | `language` enum `workflows/feature.yaml` l. 235-240; `UI_FILE`, `packages/shared/ui-files.js` l. 15 | #577, #576 | the language read is named; an unknown one is said as unknown |
| 1.9 | The project's own main branch and platform everywhere | **done**: `projectBaseBranch` and the platform from `origin`, `packages/engine/domains/project/project-inputs.js` l. 68-91; with no branch known the person is told | #579 **closed** | as designed |
| 1.10 | A Bitbucket (or other server) project: its CI, a team on it | `ciKindOf`, `packages/engine/engine/ci-triggers.js` l. 205, GitHub and GitLab only | **none** | the rule of `regras.json`: alone, team cards hidden, with its reason |
| 1.11 | Permission to push, also for a folder; "Fork" shown only without it | `readPush` is skipped for a folder, `packages/engine/service/areas/project-onboarding.js` l. 574 and 876; an `upstream` remote is now a fork, `workflow-interview.js` l. 150 | #581 **closed** for `upstream`; **none** for a folder | with the permission unknown, Fork is not offered; the reason says it could not be read |
| 1.12 | Sensitive folders found by name (payments, login, migrations, infrastructure) | not read | #599 (the reading); the stop is 2.4 | "Onde a IA não mexe" is not shown; "Tudo certo?" says nothing was found |
| 1.13 | README, CONTRIBUTING, useful `.md`, AI instruction files, read and never obeyed | only `CLAUDE.md` / `AGENTS.md`, composed into runs: `packages/engine/engine/project-instructions.js` l. 20 | #582 | no "para que serve" line; only whether `AGENTS.md` / `CLAUDE.md` exist |
| 1.14 | CODEOWNERS, Docker, `.env`, where the tasks live | not read | #582 (CODEOWNERS); **none** for the rest | not shown |
| 1.15 | More than two fixed branches: the person says which is which | the list exists (`branch-roles.js` l. 219-221); the two roles are not project settings | #588 (two branches as settings), #607 (changed in place) | 2.16 |
| 1.16 | A preview per pull request (`previa`) | `vercel.json`, `netlify.toml`, `render.yaml` and deploys on `pull_request` are not read | **none** | "Sim, um para cada pull request" is shown, never pre-marked |
| 1.17 | `release/` branches in the history (Git Flow) | not read as a fact (`branch-roles.js` reads them as topics) | **none** | "Como a `{teste}` chega à `{main}`" recommends "Direto" (2.17) |
| 1.18 | A deploy of the main branch is told apart from how versions are cut | `detectedFlow` returns one value and a deploy on `main` wins over a schedule and tags: `release-analysis.js` l. 261-264 | #605 (measured: "Quando vocês publicam?" 100 right before #581, 74 after) | "Quando vocês publicam?" is not pre-marked when the CI deploys `main` and tags exist |
| 1.19 | A project that is not online (library, package, store app) is recognised | not read | #595, #607 (the question); **none** for the reading | the person says it ("Como as pessoas recebem uma versão nova?" is offered from a link) |

## 2. What the answers turn into

| # | The screen promises | Today | Issue | Until then |
|---|---|---|---|---|
| 2.1 | "Quando fica pronta" (push or not), one choice for the project | **done**: `push_after_merge` default `"no"`, `workflows/feature.yaml` l. 265-275, read by every workflow that pushes (`packages/shared/run-inputs.js` l. 51 `PROJECT_WIDE`); the end says it stayed local (`packages/engine/domains/workspace/notifications.js` l. 93-102) | #573 **closed** | as designed; its recommendation by the branch where the change lands is 2.18 |
| 2.2 | No tests: the AI asks before merging | **done**: `no_tests` default `ask`, `feature.yaml` l. 533-536; chore and security too | #573 **closed** | as designed |
| 2.3 | "A IA pode fazer o merge sozinha?": "ver antes" / "me chama na dúvida" / "sempre" | Local: Feature merges with no approval (only `validation: validated`, `feature.yaml` l. 312-322, which stops after the developer; `approve_before_merge` exists in `workflows/fix.yaml` l. 165 only); Remote: `auto_merge` on or off, `packages/engine/domains/project/project-manifest.js` l. 388, 438-444; nothing is "na dúvida" | #595 (the setting); **none** for the engine | in Local, "Não, quero ver antes" is said as "a IA para antes dos testes, para você olhar"; "na dúvida" is not offered |
| 2.4 | "Onde a IA não mexe sem falar com vocês": it stops and asks | only `protect_files`, which refuses an edit: `packages/engine/engine/run/sessions.js` l. 100, 260-278 | #595 (saved as a setting); **none** for the stop | a folder added is saved and said as "guardado, a IA ainda não para ali" |
| 2.5 | Two fixed branches: a version is the test branch going up to `main` | `workflows/release.yaml` has one `base_branch` (l. 132-136); Ship pushes and tags that base (`ship: &ship` l. 861; `shipRelease`, `packages/engine/domains/releases/releases.js` l. 363) | #588 | the path of the version is shown, made by hand; no promise that the AI takes it to `main` |
| 2.6 | Git Flow: `release/x.y.z` from the test branch, into `main`, back to the test branch | the branch is `release-fix-<run id>` (`release.yaml` l. 379, 395); no pull request into `main`, no return | **none** (#588 leaves it to a later issue) | as 2.5 |
| 2.7 | An urgent fix starts from production and comes back to the test branch | `hotfix` "guides the agents only", `workflows/fix.yaml` l. 158-163; the copy starts from `base_branch`, l. 260-262 | #588 | 2.20 |
| 2.8 | Test version before the final (`-rc.N`) | composed workflow only: `packages/engine/domains/workflow/workflow-compose.js` l. 46, 429; candidates in `releases.js` l. 20-21 | **none** | the switch is off unless the project has `-rc.N` tags |
| 2.9 | "Toda semana" / "data fixa": the version goes out on the day | `train` is a label (`workflow-compose.js` l. 428); nothing starts on the day | #269 (the train's schedule, open); **none** for the start | the day is shown; the version is prepared on that day for the person's click |
| 2.10 | "Milestone": the version goes out when the last task closes | `milestone` is a style (`workflow-compose.js` l. 426); nothing starts it | **none** | as 2.9 |
| 2.11 | A folder that lives on GitHub: the work reaches GitHub | a folder is the clone's `source` (`packages/engine/domains/project/projects.js` l. 28, 230-234); runs push to the folder | **none** | cloning from the platform is recommended; "Usar só esta pasta" says nothing goes to the platform |
| 2.12 | Tests before or after the code | exists: `test_order`, `feature.yaml` l. 324-332 | #323 | the rule of `regras.json` |
| 2.13 | Leave and come back; "Falta configurar" | exists: `fronts/build/views/projects/project-wizard-resume.js` | #599, #606 keep it in the new import | as designed |
| 2.14 | "Como funciona" in the project's settings, same cards | the settings show workflow parameters | #608 | the import's answers are saved; today's settings stay |
| 2.15 | The four questions, full screen, with the recommendation and its reason | a dialog wizard (`fronts/build/views/projects/project-wizard*.js`); the rules are not in the code | #595 (rules as data), #606, #607 | today's import; the rules work first from the command line (#594) |
| 2.16 | The test branch changed in place from the branch list; production in "Tudo certo?" | `base_branch` is a project run default (`project-run-defaults.js` l. 77, 315); production is read (`workflow-interview.js` l. 240) but is no setting | #588, #607 | the base is changed in the settings as today; production is shown, not chosen |
| 2.17 | "Como a `{teste}` chega à `{main}`": "Direto", or Git Flow only with `release/` in history | as 2.5 and 2.6 | #588 (direct); **none** (Git Flow) | as 2.5 |
| 2.18 | "Quando fica pronta" recommended by the branch where the change lands (`{cai}`) | one switch, no recommendation (2.1) | #595 | off, with its reason, as #573 left it |
| 2.19 | No tests and the person chooses "a IA faz o merge sozinha": the Oracle says once what it means; runs do not ask again; later, `main` going to the clients still with no tests is warned once | `no_tests: continue` exists (`feature.yaml` l. 533-536); the sentence and the later warning do not | #595, #607 (decision of the owner, newer than `regras.json` v2) | the choice is allowed; the sentence is written by the screen; no later warning is promised |
| 2.20 | "Está quebrado para os clientes agora?" when a fix is created | does not exist (2.7) | #588 | not asked; the urgent fix is said as how the team works |
| 2.21 | "Como as pessoas recebem uma versão nova?" in place of the test environment, for a project not online | does not exist | #595, #607 | the test environment question, with "Não" |

## 3. After "Ativar projeto": the analyses and "O que importa"

| # | The screen promises | Today | Issue | Until then |
|---|---|---|---|---|
| 3.1 | Security, quality and the map in the background | the import's jobs are `clone`, `facts`, `profile`, `projectMap` (`project-onboarding.js` l. 98); security runs from its tab | #600 | the card names only what runs |
| 3.2 | The readings run while the person answers; active only at the end | the jobs run during the wizard; the project is ready right after the import | #599 | the wait names only the jobs that run |
| 3.3 | "Terminei de ler o {projeto}. Achei três coisas…" with "Ver agora" | a toast, only for who left before the end | #600 | the bell keeps it |
| 3.4 | Boxes with a grade A-E and its word: Segurança, Qualidade, Testes, Atividade (`~/menu-study/notas-das-caixas.md`) | no grade anywhere | #597 (back end, four boxes); **none** for the screen | the three most serious findings, with their titles |
| 3.5 | "Priorizar no Roadmap": puts it first, nothing starts by itself (in place of "Arrumar agora") | "Create issue and prioritize" adds a planned roadmap item: `fronts/analyser/views/project/project-security-view.js` l. 432, `project-health.js` l. 107; "first" not verified | **none** | today's button, said as it is |
| 3.6 | A first run does not fail for a usage limit that resets | **done**: `recoverTurn` waits with no account registered, `packages/engine/engine/run/accounts.js` l. 125-130 | #584 **closed** | as designed |
| 3.7 | Atividade: the team's flow, never per person | does not exist | #583, #597 | "Ainda não sei" |
| 3.8 | Testes: partial from the code, whole after a probe | does not exist | #454, #597 | "Ainda não sei" |
| 3.9 | "Ainda não sei" with what is missing; three quiet suggestions | does not exist | #597 | not shown |
| 3.10 | The Sonda box and the Oracle's two sentences above the boxes | does not exist | **none** (#597 has four boxes and no model) | no Sonda box; no sentences |

## 4. The Oracle in the import

| # | The screen promises | Today | Issue | Until then |
|---|---|---|---|---|
| 4.1 | Short answers beside a question, the screen's data only, no tools | the Oracle talks through a CLI session with tools (`packages/engine/domains/oracle/oracle.js`) | #602 | ready questions work with no model; typing says it needs an AI |
| 4.2 | The figure "Só o visor", named "Oráculo" | blue and gold robot with an eye on its chest, `packages/ui-kit/robots.js` l. 238-242 | **none** | today's figure |
| 4.3 | From the second import, the introduction in one sentence | does not exist | **none** | the whole introduction |
| 4.4 | Each question to the Oracle recorded (no project name, no repository text) | does not exist | #602 records cost and time only; **none** for the rest | nothing recorded |

## 5. The probe ("Sonda", `~/menu-study/sonda.md`)

| # | The screen promises | Today | Issue | Until then |
|---|---|---|---|---|
| 5.1 | After "Ativar projeto", a modal of the Oracle: "Rodar agora" / "Deixar para depois", the test pull request unchecked, once per project | does not exist | **none** (#598 is the back end) | no offer; the probe runs from the command line (#594) |
| 5.2 | An ordinary run of a bundled workflow, in a throwaway worktree, never merges, never changes the project | no `workflows/probe.yaml` | #598 | not offered |
| 5.3 | Install, build, the project's checks, tests as they are, a harmless change through the steps | the parts exist; sonda.md's list was checked, every file is there: `packages/engine/domains/project/base-health.js`, `domains/local/local-preview.js`, `engine/suite-step.js` with `suite-counts.js`, `suite-flaky.js`, `suite-stall.js`, `suite-slot.js`, `engine/check-tools.js`, `domains/evidence/coverage-summary.js`, `engine/run/checkout.js`, `domains/oracle/oracle-check.js`, `engine/simulation.js`, `engine/push-access.js`, `engine/probes.js` | #598 | as 5.2 |
| 5.4 | One break on purpose: did a test notice? | does not exist | #598 | as 5.2 |
| 5.5 | A pull request opened and closed only if checked | `engine/probes.js` reads a pull request's CI; opening and closing for a probe does not exist | #598 | as 5.2 |
| 5.6 | Code watches each step; the Oracle only when stuck, at most 3 tries | does not exist for a probe | #598 | as 5.2 |
| 5.7 | A guard: tests pointing to a database that does not look like a test one stop and ask | does not exist | #598 | as 5.2 |
| 5.8 | The report at the end of the run, also in Entender › Sonda | does not exist | #598 (report as data); **none** (screen) | not shown |
| 5.9 | "Você disse / Eu vi": a fact adjusted with undo; a decision never changed by itself ("Usar o que vi" / "Manter o meu") | does not exist | #601 | not shown |
| 5.10 | "Como funciona": "conferido pela sonda" with the date, "ainda não", "a sonda não vê isto" | does not exist | #601, #608 | no line about checking |

## 6. The bar, the live runs and the Oracle (`~/menu-study/rodando.md`, `~/menu-study/um-balao-so.md`)

| # | The screen promises | Today | Issue | Until then |
|---|---|---|---|---|
| 6.1 | The bar: Home first, the areas; at the foot runs, Oráculo, Terminais, Avisos, Configurações | the sidebar's groups, `packages/ui-kit/nav-groups.js` l. 9-16 | #478 (menu, parked); **none** for this bar | today's menu |
| 6.2 | One summary of live, waiting and failed runs, with each pull request's state | **done** (back end): `packages/engine/service/runs-overview.js`, channel `runs:overview` (`service/channels/runs.js` l. 175), states in `domains/run/run-pr.js` l. 121; no screen reads it | #596 **closed** | today's run list at the foot of the menu (`packages/ui-kit/run-meta.js` l. 130-167) |
| 6.3 | The runs icon: ring, yellow balloon, red triangle, a number; a panel over the screen; a short answer for up to three options | does not exist | **none** | as 6.2 |
| 6.4 | The pull request's badge everywhere a run appears, with the seven states | `prBadgeHtml`, `packages/ui-kit/run-badges.js` l. 31, other states (l. 11); used in run lists (`run-list.js` l. 268) and the Backlog (`fronts/build/views/backlog/backlog.js` l. 823); Roadmap, Home and Pull requests not checked | **none** for the screens | today's badge |
| 6.5 | The Oracle: a quick panel, and a screen with history ("Tudo", "Precisa de você", "O que eu fiz") | a dock on Home and a drawer from the header, `fronts/ai/views/oracle/oracle.js` l. 2-8; no history screen | **none**; #585 wakes it on a failed run | today's dock and drawer |
| 6.6 | One Oracle balloon at a time in the whole app | not built | #591 (a task) | one balloon per screen at most |
| 6.7 | The first opening of the day on Home, then where the person was | a start view only for a simulated copy, `packages/ui-kit/app.js` l. 172; remembering where the person was: not found | **none** | as today |

## 7. The question component, the layout and the words

| # | The screen promises | Today | Issue | Until then |
|---|---|---|---|---|
| 7.1 | The question as one component of the UI kit | not in `packages/ui-kit/` | #591 | the import's screens wait for it (#606 needs it) |
| 7.2 | The layout measured before a person sees it | `skills/mockup-design/SKILL.md` (52 lines) has no layout rule; no measuring step in `workflows/mockup-generate.yaml`; the tool exists only beside the mockup (`~/import-mockup/tools/mede-layout.js`, rules in `~/import-mockup/layout.md`) | #590 | the mockups are measured with that tool, by hand |
| 7.3 | "merge" in Portuguese | `packages/shared/i18n/pt-BR.json`: 111 lines with "mescl"; #573's own new notice says "Mesclado em {base}" (l. 5045) | #593 | the import's texts say "merge" |
| 7.4 | The designer uses the person's own skills | not relevant to the import | #592 (related only) | |

## Issues read and what they cover here

- **Closed today, verified in the code**: #579 (1.9), #584 (3.6), #571 (the whole suite by default, `feature.yaml` l. 496), #573 (2.1, 2.2), #581 (1.1 to 1.4, 1.11 for `upstream`), #596 (6.2, back end only).
- **Epics**: #574 (projects unlike Craftorio; open: #575 to #578, #582, #588, #605); #594 (the new import; back end first): #595 rules, #597 grades, #598 probe, #599 readings ahead, #600 deep analysis, #601 said and seen, #602 Oracle beside a question, then the screens #606, #607, #608.
- **Others**: #583 activity, #454 tests tab, #323 tests first, #269 the train's schedule, #585 and #586 the Oracle on stopped runs, #589, #590 to #593, #478 (menu, parked).
- **#589 where it matters**: the roadmap holds an item that names the same files as a running one; the catalogs (`packages/shared/i18n/*.json`) held #584 and #588 while #573 ran. Nearly every #594 issue names `packages/shared/`, so they will wait for each other until #589 or the card's "Run anyway" (`allowSharedFiles`, `packages/engine/domains/roadmap/roadmap-schedule.js` l. 205).
- **No issue yet**: 1.5, 1.10, 1.11 (folder), 1.14 (part), 1.16, 1.17, 1.19 (reading), 2.3 and 2.4 (the engine), 2.6, 2.8, 2.9 (the start), 2.10, 2.11, 2.17 (Git Flow), 3.4 (screen), 3.5, 3.10, 4.2, 4.3, 4.4 (part), 5.1, 5.8 (screen), 6.1, 6.3 to 6.5, 6.7. The biggest: the screens of the panel, the probe and the live runs (the back ends have issues, the screens do not), full Git Flow (2.6, 2.17), and reading a test environment or a preview (1.5, 1.16).
- **Not verified**: whether "Create issue and prioritize" puts the item first (3.5); the badge on the Roadmap, Home and Pull requests (6.4).
