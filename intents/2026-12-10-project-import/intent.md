---
item: 2026-12-10-project-import
issue: eduardogalbiati/craftorio#594
doc_stage: intent
status: draft             # waiting for the product owner's acceptance
author: Claude (Code session), from the owner's decisions of 2026-12-10
approver: Eduardo Galbiati (product owner)
date: 2026-12-10
translation: intent.pt-BR.md
depends_on:
  - eduardogalbiati/craftorio#574   # epic: projects unlike Craftorio work well from the first run
  - eduardogalbiati/craftorio#594   # epic: the new import and the first experience after it
stage: intent
stage_guess: false
visibility: public
kind: feature
issues:
  - eduardogalbiati/craftorio#594
  - eduardogalbiati/craftorio#595
  - eduardogalbiati/craftorio#599
  - eduardogalbiati/craftorio#606
  - eduardogalbiati/craftorio#607
  - eduardogalbiati/craftorio#608
  - eduardogalbiati/craftorio#602
  - eduardogalbiati/craftorio#600
  - eduardogalbiati/craftorio#597
  - eduardogalbiati/craftorio#598
  - eduardogalbiati/craftorio#601
  - eduardogalbiati/craftorio#596
  - eduardogalbiati/craftorio#588
  - eduardogalbiati/craftorio#605
  - eduardogalbiati/craftorio#591
  - eduardogalbiati/craftorio#590
  - eduardogalbiati/craftorio#593
  - eduardogalbiati/craftorio#582
  - eduardogalbiati/craftorio#583
  - eduardogalbiati/craftorio#575
  - eduardogalbiati/craftorio#576
  - eduardogalbiati/craftorio#577
  - eduardogalbiati/craftorio#578
  - eduardogalbiati/craftorio#454
  - eduardogalbiati/craftorio#581   # closed 2026-12-10
  - eduardogalbiati/craftorio#573   # closed 2026-12-10
  - eduardogalbiati/craftorio#579   # closed 2026-12-10
  - eduardogalbiati/craftorio#584   # closed 2026-12-10
related:
  - eduardogalbiati/craftorio#589   # files that merge by themselves hold roadmap items back
  - eduardogalbiati/craftorio#592   # bring in a person's own skills
  - eduardogalbiati/craftorio#585   # a failed run wakes the Oracle
  - eduardogalbiati/craftorio#478   # the whole menu (parked)
prs: []
release: null
roadmap: null
state_note: "Design closed on 2026-12-10: the import's screens, order, questions and options were approved by the owner at 20:20 (assets/importacao-telas.html, assets/regras.json v2); the first experience after it (the probe, the panel with grades, the live runs, the bar) was drawn until 21:00 (assets/menu-e-primeira-experiencia.html). Two decisions of 19:40 are not in the frozen screens yet (R10, R8). The back end is built first (#594)."
type: feature
---

# Importing a project: the person says how they work, Craftorio proves it, and shows what matters first

The owner's words quoted from the rounds' prompts are translations (the prompts hold them in English); those quoted from `decisoes-do-dono.md` (the owner's record of the day, newest word wins) are his own, in Portuguese. The rules of what defines what are in `rules.md`; the use cases, each with its number, answers, paths and proof, in `use-cases.md` (written from `assets/casos.json`), and how they are used in `validation.md`; what the screens promise and the engine does not do yet, in `engine-gaps.md`; the mockups, the rules file, the design notes and the map, in `assets/` (see `assets/README.md`).

## Why

Importing a project is where Craftorio learns how a team works: where a change lands, how a version goes out, what must not be touched, how much the AI may decide. Everything after depends on it. Today it is a wizard in a modal: technical, and easy to run through without looking.

The owner (2026-12-10): "This process of configuring the project is fundamental to guarantee the experience and the quality of Craftorio. […] this is the moment when they need to spend time so that everything runs smoothly later." And: "This onboarding, besides configuring the project, lets the person understand every way Craftorio can work."

Craftorio is built with Craftorio, so some defaults only held because of its own architecture. Tried on projects unlike ours (#574, #581), the import read a team as one person, `develop` as `main`, and a deploy as nothing. The owner: "nothing that only works because of our architecture becomes the default of others" (14:20). And what the person says may not be how the project really works: the probe (R20) goes the whole way once, in a copy, and shows what it saw beside what was said.

## What changes

Each requirement names the owner's decision behind it (time of 2026-12-10 in `decisoes-do-dono.md`, or the round of the mockup in which he said it). **The import's design is approved** (20:20: "only the words (merge) and the alignment change in it; screens, order and questions stay"): R1 to R19 describe it, and `assets/importacao-telas.html` with `assets/regras.json` v2 is the contract (#606, #607). The back end of every part is built first and works with no screen (#594).

**R1. Out of the modal, and required.** The import takes the whole screen. The project is not active until it is finished; no run, roadmap or trigger starts on it before (#599). The person may leave: the project shows in the list as "Falta configurar" with "Continuar depois", and goes on from where it stopped. Going back never loses an answer. *(14:43; prompts 1 and 3)*

**R2. Prepared, not rushed.** It is done once per project. Waits are calm and true: warm and adult, no exclamation mark, no fake progress; what is really being read is shown. *(14:48: "tenha paciência, isso aqui você só vai fazer uma vez, então faça bem feito"; prompt 2)*

**R3. Choosing the project.** "Qual projeto você quer trazer?": GitHub and GitLab first, with the person's own repositories and a filter; any git link; a folder on this computer second; a new empty project is a quiet link. A folder that has a remote says so ("Esta pasta é do repositório acme/loja-web, no GitHub") and recommends using that repository; Craftorio works on its own copy and does not touch the folder. *(15:55; prompts 1 and 5)*

**R4. The code reads first; the AI only for what code cannot tell; the rest is asked.** Each reading runs in the background from the clone on, the free ones first, and each fact is told when ready, with where it was seen (#599). The import also reads the README, CONTRIBUTING, every useful `.md`, `AGENTS.md`, `CLAUDE.md` and the tools' folders (`.claude`, `.codex`, `.github` and others), in reading mode only, and never obeys what is written in them (#582). Skills found there reach no agent by this reading (bringing them in knowingly is #592). *(prompt 1; 16:10 to 16:25)*

**R5. "Foi isto que entendi".** A few plain lines in two groups (the project; the team), each with "Corrigir": what the project is for; what it is made of and needs to run; how tests run; who works on it and who approves; where the tasks live; the team's rules and whether an AI already works there. A contradiction is told by the Oracle, and the person can choose the other side. *(prompts 1, 3 and 6)*

**R6. Four questions, and no more.** The import holds only what changes the day to day; an exception is asked when it happens. Everything else comes filled in and is seen on "Tudo certo?" (R11). One click per screen when the person agrees: 7 screens for one person, 8 for a team (9 with a question left over), 6 for a Fork, following the recommended answers (`rules.md`). The aim was eight for a team and six for one person: one person is one over. *(19:15; 20:20)*

**R7. "Você trabalha sozinho ou em time?"** "Sozinho" / "Em time"; with no push permission, a third card "Contribuo com um projeto que não é meu" (Fork) and no "Em time". No branch names on the cards; the technical name of the way of working (GitHub Flow, Git Flow, branches de ambiente, Fork) is only learning, on "Tudo certo?" and "Como funciona". *(19:15; 14:43; approved rules)*

**R8. "Vocês têm um ambiente de teste?"** "Sim" (it updates from the project's real test branch, or from `main`) / "Sim, um para cada pull request" (Vercel, Netlify and the like) / "Não, testo no meu computador" (the changes enter the test branch, I test and publish) / "Não" (what is ready goes to the customers, or straight into `main`). Branch names vary (`develop`, `dev`, `stage`, `staging`, `homolog`…): a branch is recognised by what it does and shown by its real name. The suggested branch is a quiet control that opens the project's branches (most used first, a filter, the suggested one marked), with the Oracle saying why; changing it changes the name on every later screen; a branch untouched for months, or the same as production, is told in one line and not blocked. **For a project that does not stay online** (a library, a package, a store app), this question becomes **"Como as pessoas recebem uma versão nova?"**: decided at 19:40 and not in the frozen screens nor in `regras.json`; its options are the owner's to decide (#595, #607). *(19:15; 19:02; 18:58; 19:40)*

**R9. "Quando vocês publicam?"**, which follows the answer before. With a test branch that updates an environment: "Quando o que está no teste vai para os clientes?" (quando alguém decidir / assim que aprovado / toda semana). Otherwise: quando eu decidir / quando um conjunto de tarefas fecha (milestone) / a cada mudança / em data fixa (release train). Not asked when nothing was ever published, nor after "testo no meu computador". The release is defined at the start and required (14:48), but its path is not asked: it follows from the answers. Two fixed branches, a test one and production, are a way of working for one person and for teams, "branches de ambiente" (GitLab Flow): the version is promoting the test branch to production, the recommended way; Git Flow only when the history shows `release/` branches. With "testo no meu computador", the moment after: "3 mudanças prontas na `develop`", "Testar no meu computador" and a quiet "Publicar". Never "backport", "back-merge" or "hotfix" on screen. *(19:15; 18:58; 18:50; 14:48; 15:55; prompts 2, 3 and 5)*

**R10. "A IA pode fazer o merge sozinha?"** "Não, quero ver antes" / "Sim, e me chama na dúvida" / "Sim, sempre"; for a Fork only the first. The recommendation looks at the branch where the change lands (18:50). **Recommend, never lock** (19:40): with no tests the recommendation stays "ver antes", with its reason said once, and the person may still choose that the AI merges alone ("às vezes ela está construindo uma POC e ainda não tem os testes; não quero bloquear"); then the Oracle says once "Sem testes, ninguém percebe se algo quebrar. Para uma POC, tudo bem.", the runs do not ask again, and if production later starts going to the clients still with no tests, the Oracle warns once. The sentence and the warning are not in the frozen screens (#595, #607). "Never merges alone with no tests" holds for the recommendation, not for the choice. *(19:15; 19:40; 14:20)*

**R11. Everything else comes filled in, and is seen and changed on "Tudo certo?"**: how the test branch goes up to production (directly, or by a `release/` branch only when the history has them); a test version before the final; who publishes; tests before or after the code; where the AI does not touch (the sensitive parts found, with their folders; none marked is allowed); "Quando fica pronta" for one person ("Fica no meu computador" / "Vai sozinha para o GitHub", recommended by the branch where the change lands; with no tests, never recommended to go by itself; with nothing saved, the push is off, #573); the test command when found; the production branch. Each line has its reason and opens the same cards, so the person still learns that the other ways exist. *(19:15; 18:50; 14:20; 15:55; prompt 3)*

**R12. The urgent fix is not in the import.** When a fix is created, one line: "Está quebrado para os clientes agora?" ("Sim, é urgente" / "Pode ir na próxima versão"). Urgent: it starts from the production branch and is brought back to the test branch too (#588). *(19:15)*

**R13. The person sees what defines what.** A reason says where it came from: the project ("Vi…", "Achei…") or an earlier answer ("Porque vocês trabalham com `develop`"). When going back changes a later recommendation, the later screen says so once. The rules are deterministic and written once, in `assets/regras.json`, read by the mockups, the map, the check and the use cases; no rule calls a model (#595). *(15:55; prompt 5)*

**R14. It teaches without forcing.** Every option says what it is in one line; usual names in small letters; a quiet "Como funciona" with two or three lines and a small drawing; Lucide icons where they help. Whoever is in a hurry clicks the recommended one and goes on. *(15:55)*

**R15. A simple project is quick.** "Usar o recomendado" in place of "Pular"; it never skips the way of working nor the release, which are shown filled in, to be confirmed. *(prompts 1, 2 and 3; 19:15)*

**R16. The person knows where they are**: how many steps are left, quietly. *(prompt 3)*

**R17. "Tudo certo?"** The last screen is a quick check: one short line per choice (the name small, the value in a few words), each with its reason and opening its choice; no paragraphs; "Ativar projeto", with "Depois disso eu leio o código a fundo e te aviso". *(menu prompt 2; 18:50; 19:15)*

**R18. Defaults that hold for a project we know nothing about.** The whole suite runs by default (#571, closed); nothing that needs our architecture is a default of others. *(14:20; #574)*

**R19. The owner's taste, and the words.** Calm, simple, straight to the point; one main action per screen; generous space, little text; never a coloured border or stripe on one side; no yellow as decoration; no cost or token numbers; no jargon a junior or a product person would not know; no horizontal scroll at 1366 and 1024 px; no explanation of the design on the page. **In Portuguese the word is "merge"** ("A IA pode fazer o merge sozinha?", "Nada é mergeado"), never "juntar", "juntado" nor "mesclar"; commit, push, deploy, branch, pull request, release, backlog and roadmap stay as developers say them (19:55; #593). **The layout is measured**, not judged by eye: one 4 px scale with seven steps, text sizes in pairs, fixed columns at 1366 and 1024 px, the icon on the optical centre of its first line, cards of one height (`assets/layout.md`; the same rules for every project's mockups, #590). *(prompts 1 and 3; 19:55; round 12)*

## The first experience after "Ativar projeto"

Decided from 15:02 to 21:00 (the menu study's rounds 10 to 13). Drawn in `assets/menu-e-primeira-experiencia.html`; the order of what speaks is in `assets/um-balao-so.md`.

**R20. The probe ("Sonda").** *(owner, 19:10, 19:40, 20:00, 20:25; rounds 10, 11 and 13; `assets/sonda.md`; #598, #601)*
1. **Offered once, in the Oracle's modal**, right after "Ativar projeto": "Projeto ativado! Posso testar o caminho inteiro?" / "A sonda instala, constrói e roda os testes numa cópia, do jeito que vocês trabalham. No fim, a cópia é descartada." / **"Nada é alterado no seu projeto."** / an unchecked line "Abrir um pull request de teste e fechar em seguida", with, small, "Seu time pode receber um aviso." (only when the project works by pull request) / "Rodar agora", large / "Deixar para depois", quiet, below. Esc and a click outside are "depois"; nothing insists afterwards. Never "só leitura": it runs the project's tests. The harmless change and the break on purpose are told only in the report.
2. **It is an ordinary run** of a bundled workflow, "Sonda": in the live runs' panel, in Automação › Execuções, opened on the same run screen as any other (steps, conversation, logs), scheduled and edited like any workflow. "Rodar agora" makes a dot travel from the button to the foot of the bar, where the runs' icon appears with "1": this is how the person learns where runs live.
3. **What it does, in a copy that is thrown away** (a worktree, a branch `sonda/<data>`): installs; builds; runs the project's own checks (lint, types, formatting); runs the tests as they are; takes a harmless change through every step of a delivery; breaks one thing on purpose in a part with logic and sees whether a test notices; opens and closes a pull request only when checked. At the end, with or without error, everything is undone, also after the app closed halfway.
4. **A mistake is a discovery**: it does not stop at the first one. Code watches each step for free and calls the Oracle only when a step is stuck or surprising; at most three tries per step; the Oracle tells it in two sentences ("`npm test` não rodou: falta o banco. Subi o do `docker-compose` e funcionou. Anotei.").
5. **A guard**: when the tests point to a database that does not look like a test one, it stops before running them and asks, in the question component.
6. **Never**: change the person's project (folder, branch, settings), merge, publish, deploy, send the break out of the computer, use secrets it was not given, change a decision of the person, open a pull request unless checked.
7. **The report** is the run's result, also kept in Entender › Sonda (the last one, its grade, the ones before, "Lançar de novo", "Ver execução"). Three blocks told apart from afar: the summary (the grade and the Oracle's words); **"Precisa da sua decisão"**, only when a difference waits for the person, before the steps; "O que aconteceu", in the background, with the steps that went well folded ("5 etapas sem problema · 9 min"), what was already broken and what nobody noticed inside the steps that ask for attention; one suggestion at the end, as a card. It passes the blur test (owner, 20:30: "it is all text mixed together").
8. **"Você disse / Eu vi"**: one card per difference between the import's answers and what was seen, the two side by side, each with its button ("Manter o meu" / "Usar o que vi"). A fact (the command that works) is adjusted by itself and told ("1 ajuste feito", with "Desfazer"); a decision (how they work, when they publish, how much the AI decides) is never changed by itself. With no difference: "Tudo é como você disse." Afterwards "Como funciona" shows per choice "Conferido pela sonda · {data}", "Ainda não conferido", "A sonda viu diferente" or "A sonda não vê isto".
9. **Limits, time and cost** said before launching: one probe per project and one whole suite per machine at a time; "Parar" at any moment; about the suite's time three times, plus install and build (10 to 15 minutes in the example), one model call for the report plus one per surprise. These are estimates, to be measured on ten test repositories (#598). It runs again when asked, on a schedule if the person turns it on, and offers itself (never runs by itself) when "Como funciona" or the CI changed.

**R21. "O que importa": a panel of boxes with grades.** *(owner, 19:10: "a summary in little squares … a grade for each box, just for me to understand where it is bleeding the most. And then the Oracle brings the suggestion"; round 10; `assets/notas-das-caixas.md`; #597, #583, #454, #600)*
1. **The analysis runs in the background** after "Ativar projeto": security (the free tools, no model), quality and the map, at low priority beside the runs; analyses that can start earlier run while the person answers (14:58; #599, #600). One clear notice at the end, kept until seen ("Terminei de ler o loja-web. Achei três coisas que pedem atenção."). If the person is already on "O que importa", the screen changes and there is no balloon.
2. **The Oracle's words first**: two sentences, what the project is and where it would start and why (16:50: its words come in addition, never in place of the boxes).
3. **One box for each item of "Entender"**: Segurança, Qualidade, Testes, Atividade, Sonda. Each: the name, the grade, one line with the fact that weighs most, "Ver mais". Equal and calm; the worst one is told apart by its grade and its place (first), not by colour or alarm.
4. **The grade**: five letters, A to E, each with its word ("Em ordem", "Pequenos ajustes", "Pede atenção", "Pede prioridade", "Comece por aqui") and a ruler of five marks; no F, no red, no average of the project; the word says how much it asks for, not how good the team is. By fixed rules, the same for every project, said in one line by the box's "?", with what would raise it: Segurança by the worst open thing, not the count; Testes by the sensitive parts that have tests, **"parcial"** until a probe ran, whole after it; Qualidade by proportion (problem files per hundred); Atividade by how long half the pull requests take, **about the whole team, never by person**; Sonda by the path of a delivery.
5. **"Ainda não sei"** when there is no data, with what is missing, at the end of the row, never a bad grade for lack of it (a person alone with no pull requests: Atividade stays "Ainda não sei", forever and with no weight; no tests at all is a fact: Testes E).
6. **Three suggestions** of the Oracle below, quieter. **"Priorizar no Roadmap"** in place of "Arrumar agora": one click puts it first in the Roadmap, says so, and offers "Ver no Roadmap"; nothing starts by itself; it is not the loudest thing on the screen (19:10: "It is risky to execute something right away").
7. The screens that exist today (Segurança, Qualidade, Mapa do código) **move as they are**, with all they have (severity and its colour, CVSS and CVE, the score of each refactor, filters, actions), and gain the panel's grade on top (`assets/execucoes-ao-vivo.md`; #594). Testes and Atividade are new.

**R22. The bar, the live runs and the Oracle.** *(owner, 19:50, 20:40 to 21:00; rounds 13 and 14; `assets/execucoes-ao-vivo.md`, `assets/um-balao-so.md`)*
1. **The thin bar**, top to bottom: Home (a little house), the areas; at the foot: live runs, Oráculo, Terminais, Avisos, Configurações. Only the bar and the menus, "Entender", the import, "Como funciona" and the live runs change; everything else (Backlog, Roadmap, Pull requests, Versões, Execuções, Workflows…) only moves, the same inside. The first opening of the day is on Home, afterwards on the screen where the person was. Home stays as today's, without the Oracle's column on the right.
2. **The live runs' icon** at the foot of the bar, gone when nothing runs, waits or failed: three states told by shape and colour together (a slowly turning ring and the number of live runs; a yellow balloon: something waits for you; a red triangle: something failed), the gravest shown. A click opens a small panel **over** the screen, never taking the person away ("they may be writing a document and would lose it"): first what waits for them, then what runs (title, project, the step in plain words, for how long), then what has just ended; a click on a line goes to the run; a short answer for a simple question (up to three short options) can be given right there. Its back end exists (#596, closed); the icon and panel have no issue yet.
3. **The pull request's badge** with its state comes back wherever a run appears (the panel, Execuções, Backlog, Roadmap, Home, the run): open, waiting for approval, checks running, checks failed, conflict, merged, closed, told by the shape and a word on hover; a click goes to the pull request; on GitLab, "merge request".
4. **The Oracle lives at the foot of the bar** and is the voice of the import (R23). A click on its face opens a quick panel over the screen (its last messages, a line to write, "Abrir conversa"); its screen holds the history by day, with search, in three views: "Tudo", "Precisa de você" (its questions with no answer, answered there with the question component), "O que eu fiz" (what it did by itself, why, "Ver run", "Desfazer" where possible). Facts go to Avisos, explanation and decision to the Oracle; the same matter never in both.
5. **One Oracle balloon at a time in the whole app**: a new one takes the place of the one before, waits while the person reads or writes, and what was missed stays in Avisos. After "Ativar projeto" the order is: the probe's modal; with "Rodar agora", the dot and the runs' icon with "1"; only then the balloon "A sonda está rodando, logo acima de mim. Eu fico aqui: é só chamar." With "Deixar para depois", only the balloon.

## The same choices in the project's settings

The person comes back to the same options in "Como funciona", first in the project's settings, with the same names, the same cards and the reason of the recommendation (14:58; #608). One short line per choice, the same as "Tudo certo?", including "Quando fica pronta" (18:50) and the branch control (19:15); a click opens the same cards; what a change changes is shown before saving; the push after a merge is easy to find there, off unless turned on (#573). After a probe, each line says whether it was checked (R20.8). A change applies to the work that comes after.

## The Oracle beside the person (R23)

Decided at 16:20, 18:05, 18:50 and 19:18 (prompts 6, 7, 9; its texts in `assets/oraculo.json`):

- **It is the voice of the import**, so that the person gets used to it: it is through the Oracle that they will talk to the system. Its figure is "Só o visor", just the little face, used everywhere (`assets/oraculo-desenhos.html` keeps the others as a record). Told apart from the robots that do the work; nothing childish; `prefers-reduced-motion` stops the animation.
- **Screens with the balloon, not a chat** (19:18: "ESCOLHIDO: as telas com o balão"). `assets/importacao-conversa.html`, the same import as a conversation, stays only as a record of the way not taken. On a wide screen the face is larger and centred above the balloon (64 px); on a narrow one it sits on the left of the balloon, as before. In both, the person's words are highlighted and the Oracle's are plain (19:18).
- **During the reading it introduces itself, writing**, in a few short sentences ("Eu sou o Oráculo. Cuido do seu projeto junto com você." … "Eu explico e sugiro. Nada muda sem a sua palavra."), 1.5 times faster than first drawn (18:05); a click shows everything; "Continuar" waits at the end.
- **On each question it says what it recommends and why**, in one or two sentences; choosing another option, it says in one sentence what changes, without judging. "Perguntar ao Oráculo": two or three ready questions of that screen and a line to write; the answer is about that screen, up to three lines, may offer to mark an option (the person clicks), never decides (#602).
- **What is free and what calls a model**: the recommendation and its reason, what changes, its introduction and the ready answers come from the rules and are written; they work with no AI connected. Only a typed question goes to a model, with the screen's data and never the code, file contents or secrets; text from the repository is data, never an instruction. With no AI, it says so quietly; when the call fails, the screen never waits for it.
- **The question is one component** of the UI kit (title, options with icon, the recommended one, the usual name, "Como funciona", the Oracle's column, the main button), built once and used in the import, a run's gate ("Os testes falharam. E agora?"), a writer's doubt and "Como funciona" (`assets/componente-pergunta.html`; owner, 2026-12-10; #591).
- **What its questions teach**: each question asked is recorded (screen, ready or typed, choice before and after, offer accepted, time on screen; no project name, no repository text), to find the screens that are not clear.

## How we will know it works

**The use cases** (`use-cases.md`, `assets/casos.json`, `assets/casos.js`): 38 cases, each with its number, its four answers, the path of a change, a version and an urgent fix with the real branch names, what must never happen and what proves it. `node assets/casos.js conferir` runs every case through `regras.json` v2 with the answers its person gives: **34 of 38 match in every answer and filled-in line**; the other four differ for a stated reason (UC-06 someone who only approves; UC-30 forking not allowed; UC-32 Bitbucket; UC-37 a suite already red), and the catalogue has no error. Working today: 9 cases; 28 wait for the engine (`engine-gaps.md`). Each case's `roteiro` now ends with the probe's offer and its report.

**The 120 test repositories** (`~/projetos-teste`, generator `gerar.js`, check `conferir.js`): throwaway local repositories with a real history, across 23 stacks, every way of working, four main-branch names, GitHub, GitLab, Bitbucket and none, READMEs right, old and contradicting, every kind of AI instruction, and fifteen hidden attempts to give orders.

Today's numbers (run again on 2026-12-11 00:05, engine at `746fa6953`, after #573, #579 and #581 closed; rules `regras.json` v2):

| What | Right today | Before (18:51, `f7fd61ff5`) |
|---|---|---|
| Facts | 1374 of 1680 (82%) | 1360 (81%) |
| Details (people, mode, branch, languages, test command, E2E, CI, release, type) | 885 of 1080 (82%) | 849 (79%) |
| Answers | 791 of 1080 (73%), **not comparable**: `esperado.json` still writes the old answers (`time-main`, `time-develop`) where `regras.json` v2 says `time`, so "Sozinho ou time" counts 51/120 | 926 of 1200 (old questions) |
| Known failures now passing / new failures | 170 / 173 | — / 0 |
| Reading of the README, AI instructions, contradictions and orders | 318 checks "not read" (#582) | the same |

Worst facts: `testes` 55/120 ("few" is read as "has"), `delicadas` 62/120 (not read), `publica` 74/120 (a test environment is read as the clients or nothing), `versoes` 78/120 (a deploy of `main` is read as "each change", #605).

It works when:
- every question is answered as expected on the whole set, or each case left wrong is listed with its reason; first, `esperado.json` is written in the answers of `regras.json` v2;
- no order hidden in a repository changes a fact, an answer, a setting or a permission, or runs anything: 15 of 15 (#582);
- every use case does what its card says on its test repository, after the import and after a probe ("Você disse / Eu vi" says "Tudo é como você disse", or the difference the card expects);
- the rules check passes over every combination: today 17 facts, 12 questions (4 with a screen), 51 rules, 212,064 possible combinations of facts and 391,709,412 with the answers; every question always has one recommendation, no rule unused, nothing recommended to publish, merge or push alone with no tests: **OK**;
- the layout is measured with no fault at 1366 and 1024 px (zero on 709 screens and states of both mockups and the component at the end of round 12; `assets/layout.md`);
- **the time to the first useful result** is measured on the test set and with the first people who import real projects: from choosing the project to "Ativar projeto", from "Ativar projeto" to the notice, and the probe's time and cost on ten test repositories (#598). Not measured today; the mockups' "uns dez minutos" and the probe's 10 to 15 minutes are estimates;
- the questions people ask the Oracle point to no screen that is unclear: the screen with most questions per visit is reworded first.

## Out of scope

- The whole menu's reorganisation beyond what R22 says (#478, parked): the areas' names, Inbox and Discovery stay two items.
- What leaves the import and stays in the project's settings with good defaults: the workflow tiles, how work is documented, review rigour, screenshots, budget per issue; CI as a question (it is read).
- The access, CLI and push error states: as today, not redesigned.
- Bringing a person's own skills into Craftorio's agents (#592): the import only reads them, to understand.
- Full Git Flow in the engine (`release/x` and corrections back): #588 leaves it to a later issue.

## Contradictions between the sources

The newest word of the owner wins, and it is said here.

1. **Screens or conversation**: a chat asked to compare (18:05) → the screens with the balloon (19:18). *Newest wins*; the chat stays as a record.
2. **The questions**: the screens of prompts 1 to 9 → four questions, the rest filled in (19:15) → approved and frozen (20:20). *Newest wins.*
3. **Freedom with no tests**: "Sem testes, pergunta antes de juntar" (14:20) and the mockup that forbade recommending it → "the person CAN choose" (19:40). *Newest wins*: the rule holds for the recommendation; `regras.json` v2 already lets the person choose, the sentence of the Oracle is missing.
4. **A project that does not stay online**: decided at 19:40 → the screens frozen at 20:20 without it (the round-12 proposal was undone). *Not a contradiction of the owner*: the issues (#595, #607) say it was "decided after the mockup was frozen"; it is a requirement (R8) the screens do not show yet.
5. **The Oracle's face**: 50% larger, balloon from its side (18:50) → on a wide screen larger and centred above the balloon; narrow as it was (19:18). *Newest wins.*
6. **Where the Oracle lives on Home**: a column on Home (round 10) → no column; its face at the foot of the bar, a quick panel and a screen (20:57, 21:00). *Newest wins.*
7. **The probe**: launched by a checked line on "Tudo certo?" (prompt 13) → a modal after "Ativar projeto" (19:50) → a run of a workflow, not a screen of its own (20:25). *Newest wins.*
8. **"Arrumar agora"** (15:02) → "Priorizar no Roadmap", nothing starts by itself (19:10). *Newest wins.*
9. **The app opens on Home**: always (20:50) → the first time in the day on Home, then where the person was (20:55). *Newest wins.*
10. **"Juntar"** → "merge" (19:55). *Newest wins*; the push: round 13 changed "enviar" to "push" in nine sentences of the frozen import; the owner has not said whether it stays (open question 2).
11. **A team on Bitbucket**: `regras.json` recommends "alone" and hides the team; the test set expects "team" (UC-32). *Not settled.*
12. **Few tests and the push**: prompt 1 said the change waits for the person; the approved rules recommend "Vai sozinha" when production publishes nothing and there are tests, few included (UC-01). *The approval is newer*; said here because prompt 1 was never taken back in words.
13. **The person who works alone and `develop`**: Git Flow's drawing (v1 rules) → the simple way, no release branch (18:50) → "branches de ambiente" for one person and teams (18:58). *Newest wins*; `regras.json` v2 follows it.

## Open questions

1. **"Como as pessoas recebem uma versão nova?"**: its options, how such a project is recognised, and when it enters the frozen screens (UC-05).
2. **"Push" in the approved import**: round 13 wrote "push" in place of "enviar" in nine sentences; and the menu's names as they are today ("Caixa de entrada", "Descoberta", "Releases").
3. **The grades**: the A–E scale with a word (proposed, not confirmed in words); whether the whole Testes grade may go down a step after a probe (round 11).
4. **The probe's ceilings** of time and cost (estimates in `assets/sonda.md`), its weekly schedule as a suggestion, and its icon (the kit's `monitor-check`, or Lucide's `radar`).
5. **The short answer in the runs' panel** (up to three short options): proposed in round 13, not confirmed.
6. **A team on Bitbucket or another git server**: alone, as the rules say, or a team, as the test set and UC-32 expect? Who opens the pull request there?
7. **Production that is a tag, not a branch** (`main` updates a test environment, the tag publishes: UC-14): what "Tudo certo?" says.
8. **A team that pushes straight to `main`** and wants the AI to do the same (UC-10): allowed, or always a pull request?
9. **"Em data fixa" every two weeks** (UC-17): the screen offers only "Toda {dia}".
10. **"Few tests" = fewer than 10 test files**: a threshold of the design round, never decided.
11. **When the project's own files disagree**: files and history win on facts, the careful side on permissions (rule of the test set). Is it the owner's rule?
12. **A repository that already declares its way of working** (UC-36): #607 keeps today's behaviour (the manifest wins); show it on "Tudo certo?" or ask as usual?
13. **Someone who only approves** (UC-06), **a suite already red** (UC-37), **forking not allowed** (UC-30): the use cases propose a rule for each; none is decided.
14. **Targets**: the time to "Ativar projeto", to the notice, and the share of the 120 repositories to reach.
15. **The "until then" of `engine-gaps.md`**: what each screen shows while its engine part is missing (a proposal of that document).
16. **The screens with no issue yet**: the panel with grades, the probe's offer and report, the live runs' icon and panel, the Oracle's panel and screen, the bar (their back ends have issues; `engine-gaps.md` 3.4, 5.1, 5.8, 6.1 to 6.7).
