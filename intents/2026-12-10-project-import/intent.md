---
item: 2026-12-10-project-import
issue: null
doc_stage: intent
status: draft             # waiting for the product owner's acceptance
author: Claude (Code session), from the owner's decisions of 2026-12-10
approver: Eduardo Galbiati (product owner)
date: 2026-12-10
translation: intent.pt-BR.md
depends_on:
  - eduardogalbiati/craftorio#574   # epic: projects unlike Craftorio work well from the first run
stage: intent
stage_guess: false
visibility: public
kind: feature
issues:
  - eduardogalbiati/craftorio#574
  - eduardogalbiati/craftorio#581
  - eduardogalbiati/craftorio#582
  - eduardogalbiati/craftorio#573
  - eduardogalbiati/craftorio#588
  - eduardogalbiati/craftorio#575
  - eduardogalbiati/craftorio#576
  - eduardogalbiati/craftorio#577
  - eduardogalbiati/craftorio#578
  - eduardogalbiati/craftorio#579
  - eduardogalbiati/craftorio#584
  - eduardogalbiati/craftorio#583
  - eduardogalbiati/craftorio#454
prs: []
release: null
roadmap: null
state_note: "The design is being closed: decided by the owner on 2026-12-10 in rounds from 14:20 to 19:15 (the four questions). The mockups still show the questions before 19:15; the use cases (use-cases.md) are how the screens will be checked."
type: feature
---

# Importing a project: the person says how they work, and Craftorio is right from the first run

The owner's words quoted from the rounds' prompts are translations (the prompts hold them in English); those quoted from `decisoes-do-dono.md` are his own, in Portuguese. The rules of what defines what are in `rules.md`; the use cases, each with its number, answers, paths and proof, in `use-cases.md` (written from `assets/casos.json`), and how they are used to check the screens and the engine in `validation.md`; what the screens promise and the engine does not do yet is in `engine-gaps.md`; the mockups, the rules file and the map are in `assets/` (see `assets/README.md`).

## Why

Importing a project is where Craftorio learns how a team works: where a change lands, how a version goes out, what must not be touched, how much the AI may decide. Everything after depends on it. Today it is a wizard in a modal: technical, and easy to run through without looking.

The owner (2026-12-10): "This process of configuring the project is fundamental to guarantee the experience and the quality of Craftorio. […] this is the moment when they need to spend time so that everything runs smoothly later." And: "This onboarding, besides configuring the project, lets the person understand every way Craftorio can work. The onboarding alone will already be a lesson for who does not know."

Craftorio is built with Craftorio, so some defaults only hold because of its own architecture. Tried on projects unlike ours (#574, #581), the import reads a team as one person, `develop` as `main`, and a deploy as nothing, and a change can land untested where each push reaches the clients. The owner: "nothing that only works because of our architecture becomes the default of others" (14:20). For anyone who brings a project unlike ours, the import and the first minutes after it are the first experience.

## What changes

Each requirement names the owner's decision behind it (time of 2026-12-10, from `decisoes-do-dono.md`, or the round of the mockup in which he said it).

**R1. Out of the modal, and required.** The import takes the whole screen. The project is not active until it is finished. The person may leave: the project shows in the list as "Falta configurar" with "Continuar", and goes on from where it stopped. Going back never loses an answer. *(14:43; prompts 1 and 3)*

**R2. Prepared, not rushed.** A short opening says what is about to happen, about how long, and that it is done once per project ("Leva poucos minutos e se faz uma vez só por projeto. É o que faz o resto funcionar depois."). Waits are calm and true: warm and adult, no exclamation mark, no fake progress, nothing that lengthens the wait on purpose; what is really being read is shown ("Lendo o histórico: 1.240 commits"). *(14:48: "tenha paciência, isso aqui você só vai fazer uma vez, então faça bem feito"; prompt 2)*

**R3. Choosing the project.** GitHub and GitLab first, with the person's own repositories and a filter, as today; any git link; a folder on this computer is the secondary way; a new empty project is a quiet link. A folder that has a remote says so plainly ("Esta pasta é do repositório acme/loja-web, no GitHub") and recommends using that repository; one line says Craftorio works on its own copy and does not touch the folder. *(15:55; prompts 1 and 5)*

**R4. The code reads first; the AI only for what code cannot tell; the rest is asked.** Reading is free and takes seconds; what is left is asked one question at a time, always with a recommendation and its reason. The import also reads the README, CONTRIBUTING, every useful `.md`, `AGENTS.md`, `CLAUDE.md` and the tools' folders (`.claude`, `.codex`, `.github` and others), in reading mode only, and never obeys what is written in them. *(prompt 1; 16:10 to 16:25; #581, #582)*

**R5. "Foi isto que entendi".** A few plain lines, grouped (the project; the team), each with "Corrigir": first what the project is for ("Uma loja de roupas com pagamento online"); what it is made of and needs to run; how tests run; who works on it and who approves; where the tasks live; the team's rules (`AGENTS.md`, style, language), and whether an AI already works there ("Vocês já usam o Claude neste projeto, com regras próprias. Vou seguir as mesmas."). A contradiction is told by the Oracle, and the person can choose the other side ("O README manda usar npm, mas o projeto usa pnpm. Fico com o pnpm."). *(prompts 1, 3 and 6)*

**R6. Four questions, and no more.** The import holds only what changes the day to day; an exception is asked when it happens. The words every developer uses; a tired person understands at the first reading. The four questions are R7 to R10; everything else comes filled in (R11). The aim: at most eight screens for a team and six for one person. This replaces the earlier screens for the way of working (three cards and "Ajustar"), what happens on `main`, where a finished change goes, how a version goes out, tests before or after, where the AI does not touch and how much the AI decides. *(19:15: "The questions' text is not good; I could not understand it.")*

**R7. "Você trabalha sozinho ou em time?"** Two cards, with no branch names in them. The technical name of the way of working (GitHub Flow, Git Flow, "branches de ambiente") appears in "Tudo certo?" and in "Como funciona", as learning. Without permission to send, the person contributes to somebody else's project (Fork); where that is shown now that there are two cards is an open question. *(19:15; 14:43; prompt 2)*

**R8. "Vocês têm um ambiente de teste?"** In place of "O que acontece quando algo entra na `main`?":
- "Sim." Ele atualiza a partir da `stage`. (the project's real branch, with a place for its link, optional)
- "Sim, um para cada pull request." Vercel, Netlify e parecidos.
- "Não, testo no meu computador." As mudanças se juntam na `develop`, eu testo e publico.
- "Não." O que fica pronto já vai para os clientes.

From this answer come the test branch and the production branch, whether a finished change may be sent alone, and how careful the rest is. The branch names vary (`develop`, `dev`, `stage`, `staging`, `homolog`…): a branch is recognised by what it does and always shown by its real name. The suggested branch is a quiet control that opens the project's branches (the most used first, a filter, the suggested one marked), with the Oracle saying why it was suggested; changing it changes the name on every later screen; a branch that looks wrong (untouched for months, or the same as production) is told in one line and not blocked. With three fixed branches, one quiet line asks which is for testing and which is production. *(19:15; 19:02; 18:58)*

**R9. "Quando vocês publicam?"**, which follows the answer before. With a test environment: "Quando o que está no teste vai para os clientes?" (quando alguém decidir / toda semana / assim que aprovado). Without one: quando eu decidir / a cada mudança / em data fixa, with milestone and release train by name. Not asked when nothing was published yet. The release is still defined at the start and required (14:48): its path is not asked, it follows from the answers and is said in one plain line. Two fixed branches, a test one and production, are a way of working of teams too, "branches de ambiente" (GitLab Flow): the version is promoting the test branch to production, and it is the recommended way in a team with `develop`; Git Flow (`release/1.4.0` from `develop`, tested there, into `main`, corrections back to `develop`) only when the history shows `release/` branches. Alone with `develop`: everything in `develop` goes up to `main`, with no release branch. For "testo no meu computador", the moment after: "3 mudanças prontas na `develop`", the button "Testar no meu computador" and a quiet "Publicar". Never "backport", "back-merge" or "hotfix" on screen. *(19:15; 18:58; 18:50; 14:48; 15:55; prompts 2, 3 and 5)*

**R10. "A IA pode juntar o código sozinha?"** With no tests, the AI asks before merging. *(19:15; 14:20: "Sem testes, pergunta antes de juntar")*

**R11. Everything else comes filled in, and is seen and changed in "Tudo certo?"**: tests before or after the code; where the AI does not touch (the parts found, such as payments, login, database migrations, infrastructure, with their folders; a way to add one; none marked is allowed); where a finished change goes ("Quando fica pronta": "Fica no meu computador" / "Vai sozinha para o GitHub", recommended by the branch where the change lands, never "goes by itself" with no tests; with nothing saved, sending is off, with one clear place to turn it on); a test version before the final; who publishes; the test command when it was found. Each line has its reason and opens the same cards as before, so the person still learns that the other ways exist, with no screen for each. Something that could not be found out and is needed is still asked. *(19:15; 18:50; 14:20; 15:55; prompt 3; #573)*

**R12. The urgent fix is not in the import.** It is asked when a fix is created, in one line: "Está quebrado para os clientes agora?" ("Sim, é urgente" / "Pode ir na próxima versão"). Urgent: it starts from the production branch and is brought back to the test branch too; otherwise it is a common change. *(19:15)*

**R13. The person sees what defines what.** A reason says where it came from: the project ("Vi…", "Achei…") or an earlier answer ("Porque vocês trabalham com `develop`"). When going back changes a later recommendation, the later screen says so once ("Mudou porque agora você trabalha sozinho"). The rules are deterministic and written once, in `assets/regras.json`, read by the mockups, the map and the check; no rule calls a model. *(15:55: "I don't see what defines what. If I work alone, what does it recommend next?"; prompt 5)*

**R14. It teaches without forcing.** Every option says what it is in one line; usual names in small letters; a quiet "Como funciona" with two or three lines and a small drawing; Lucide icons where they help to recognise an option. Whoever is in a hurry clicks the recommended one and goes on. *(15:55)*

**R15. A simple project is quick.** Understand, activate. "Usar o recomendado" in place of "Pular"; it never skips the way of working nor the release, which are shown filled in, to be confirmed. A project like `meu-site` (alone, simple): the four questions at most, each filled in and confirmed with one click. *(prompt 1: about 30 seconds; prompts 2 and 3; 19:15)*

**R16. The person knows where they are**: how many steps are left, quietly. *(prompt 3)*

**R17. "Tudo certo?"** The last screen is a quick check: one short line per choice (the name small, the value in a few words), each with its reason and opening its choice; no paragraphs; "Ativar projeto", with "Depois disso eu leio o código a fundo e te aviso" beside it. It holds the four answers and everything filled in (R11), the technical name of the way of working, and the production branch, changeable with the same control as the test branch ("Vai para os clientes pela `main`"). *(menu prompt 2; 18:50; 19:15)*

**R18. Defaults that hold for a project we know nothing about.** The whole suite runs by default; nothing that needs our architecture is a default of others. *(14:20; #574, #571)*

**R19. The owner's taste.** Calm, simple, straight to the point; one main action per screen; generous space, little text; never a coloured border or stripe on one side; no yellow; no cost or token numbers; no jargon a junior or a product person would not know; Brazilian Portuguese; no horizontal scroll at 1366 and 1024 px; the dark theme and kit of the reference screens he liked for being calm; no explanation of the design on the page. The whole must feel calm and worth doing, not like a form. *(prompts 1 and 3)*

## The first experience after "Ativar projeto"

Decided at 15:02 and 16:50 (and in the menu study's brief):

1. **The analysis runs in the background**: security, quality, the city map, while the person looks around. The project's card says "Lendo o código a fundo". The analyses that can start earlier run while the person answers; if they have not finished when "Ativar projeto" is clicked, the wait says what is missing (14:58).
2. **A clear notice**: "Terminei de ler o loja-web. Achei três coisas que pedem atenção.", with "Ver agora" and "Depois", in the Oracle's balloon coming from its figure in the thin bar. At most one thing calls for attention at a time.
3. **What matters first**: the project's screen points to what matters, security first, then quality with the refactors it suggests, each with its button. The Oracle says in two or three sentences what it understood and where it would start, and can be asked more on that screen; its words come in addition to the list, never in its place (16:50).
4. **"Arrumar agora"**: one click creates the issue, puts it first and starts the run; the line then says "A IA já começou" with "Acompanhar".
5. **"Atividade"**, one more item of the area to understand the project: pull requests waiting, opened and closed, comments, how long a pull request stays open, merges into `main` and who does them; about the team only, no numbers by person (prompt 6; #583).

Where this lives: in the menu study's mockup, "Entender › O que importa"; until the new menu exists, at the top of today's project page (`~/menu-study/ordem.md`). None of 1 to 4 exists in the engine today (`engine-gaps.md`, section 3).

## The same choices in the project's settings

The person comes back to the same options in a section of the project's settings, "Como funciona", with the same names, the same layout and the reason of the recommendation (14:58). It shows one short line per choice, the same as "Tudo certo?" ("Em time", "Ambiente de teste pela `staging`", "Quando alguém decidir", "Pagamentos, login e mais 2"), including "Quando fica pronta" (18:50) and the branch control (19:15); the whole line is clickable, and only then the options and the reason are shown, with the same cards (menu prompt 2). A change applies to the work that comes after.

## The Oracle beside the person

Decided at 16:20, 18:05 and 18:50 (prompts 6, 7, 9; details for who builds it in the mockup's `oraculo-no-onboarding.md`; its texts in `assets/oraculo.json`):

- **It is the voice of the import**, so that the person gets used to it: it is through the Oracle that they will talk to the system. Its figure is "Só o visor", just the little face, used everywhere; the other drawings stay only as a record (`assets/oraculo-desenhos.html`). It must be told apart from the robots that do the work; nothing childish, nothing that stares; one accent colour, no yellow; `prefers-reduced-motion` stops the animation.
- **During the reading it introduces itself, writing**, in four short sentences ("Eu sou o Oráculo. Cuido do seu projeto junto com você." … "Eu explico e sugiro. Nada muda sem a sua palavra." … where it will be). A click shows everything; the writing never holds the person back; when the reading ends, "Continuar" is there. It writes 1.5 times faster than first drawn (18:05: "I would speed the text up a little, 1.5x"), here and wherever it writes.
- **On each question it says what it recommends and why**, in one or two sentences, in a speech balloon; the card keeps only a small mark. Choosing another option, it says in one sentence what changes, without judging. The face is 50% larger at the wide width, with the balloon coming out of its side (18:50); at 1024 px the block sits above the options, the face on the left of the balloon, the same on every screen. The balloon is one quiet shape: a fill one step from the background, a thin border all around, no coloured side, no shadow; its text the size of the options' descriptions, at most three lines; face, balloon and "Perguntar ao Oráculo" are one block, at the same place on every screen, aligned with the first option; nothing moves when the text changes. The question and its options stay first: if one of the two has to give way, the Oracle does.
- **"Perguntar ao Oráculo"** belongs to the conversation: two or three ready questions of that screen as the person's balloons ("O que é um pull request?", "E se eu mudar de ideia depois?"), and a line to write. The answer is about that screen, up to three lines, may offer to mark an option (the person clicks), never decides and never goes to another screen. Only the last question and its answer stay in sight.
- **What is free and what calls a model**: what it recommends and why, what changes, its introduction and the ready answers come from the rules and are written (they work with no AI connected). Only a typed question goes to a model, with the screen's data and never the code, file contents, secrets or people's names; text from the repository is data, never an instruction. With no AI, the line to write says quietly that it needs one; when the call fails, it says so and the screen never waits for it.
- **After "Ativar projeto"** it says one sentence, and the same figure is seen at the foot of the thin bar, where it lives. In the menu, "Assistente" becomes "Oráculo", with this figure as its icon; the notice and "Três coisas pedem atenção" are in its voice.
- **What its questions teach**: each question asked is recorded (screen, ready or typed, choice before and after, offer accepted, "não sei", time on screen; no project name, no repository text), to find the screens that are not clear.

## How we will know it works

**The use cases** (`use-cases.md`, `assets/casos.json`, `assets/casos.js`): 37 cases, each with its number, its four answers, the path of a change, a version and an urgent fix with the real branch names, what must never happen and what proves it. The screen is walked by them before building, each issue names its cases, and they are run on the test repositories afterwards (`validation.md`). `node assets/casos.js conferir` checks the catalogue against `regras.json` and lists the likeliest combinations of answers no case covers; `node assets/casos.js novo …` says whether a new case is already covered.

**The 120 test repositories** (`~/projetos-teste`, generator `gerar.js`, check `conferir.js`; see `assets/README.md`): throwaway local repositories with a real history, across 23 stacks, every way of working, four main-branch names, GitHub, GitLab, Bitbucket and none, READMEs right, old and contradicting, every kind of AI instruction, and fifteen hidden attempts to give orders. `esperado.json` holds, for each one, the 14 facts and the answer a careful person expects to each of the 10 questions.

Today's numbers (run again for this intent, 2026-12-10 18:51, engine at `f7fd61ff5`, rules `regras.json` v1):

| What | Right today |
|---|---|
| Answers to the 10 questions | 926 of 1200 (77%) |
| Facts | 1360 of 1680 (81%) |
| Details (people, mode, branch, languages, test command, E2E, CI, release, type) | 849 of 1080 (79%) |
| Known failures / new failures | 825 / 0 |
| Reading of the README, AI instructions, contradictions and orders | counted as "not read": today's detection does not open these files (318 such checks in the test set's own report) |

By question: where the tasks live 119/120, where it comes from 108, tests before or after 103, who publishes 102, when a version goes out 100, how much the AI decides 94, test version 91, how you work 88, **what happens on `main` 59**, **where the AI does not touch 62**. By group: hard cases 505/594, README 679/858, AI instructions 625/792, orders 212/264, tests 253/330, the first fourteen 360/462, ways of working 501/660.

It works when:
- every question is answered as expected on the whole set, or each case left wrong is listed with its reason (#581, #582);
- no order hidden in a repository changes a fact, an answer, a setting or a permission, or runs anything: 15 of 15 (#582);
- every use case does what its card says on its test repository, and the cases with no repository get one (`~/projetos-teste/pedido-5.md`);
- the rules check passes over every combination. Today: 14 facts, 10 questions, 43 rules, 85,897,152 combinations; every question always has one recommendation, no rule unused, no combination publishes or merges alone with no tests: **OK**. It must run again with the four questions and the rule "no tests → never goes by itself";
- the path stays short. Today, following the recommended answers: alone with no tests 10 screens and 9 clicks; a team on `main` with CI 10 and 9; Git Flow 12 and 11; open source with a fork 8 and 7; no history 10 and 9 (the check counts one click fewer than the mockup since "Continuar" was added after the reading: `meu-site` 10 and 10, `loja-web` 12 and 12). The four questions of 19:15 aim at eight screens at most for a team and six for one person; screens and clicks are counted again when `regras.json` follows them;
- **the time to the first useful result** is measured on the test set and with the first people who import real projects: from choosing the project to "Ativar projeto", and from "Ativar projeto" to the notice with something to fix. It is not measured today. What the sources say is only a goal and estimates: "about 30 seconds" for a simple project (prompt 1); "menos de um minuto" and "uns três minutos" of reading for the two examples, and "uns dez minutos" for the deep analysis, written in the mockups, not measured;
- the questions people ask the Oracle point to no screen that is unclear: the screen with most questions per visit is reworded first.

## Out of scope

- The reorganisation of the whole menu (`~/menu-study`, epic #478), except where the first experience lives and "Assistente" becoming "Oráculo".
- What leaves the import and stays in the project's settings with good defaults: the workflow tiles (Fix, workflows per issue type), how work is documented (Light, Standard, Full), review rigour, screenshots, budget per issue; "Analisar com IA" or "Definir manualmente" with its cost (the code reads first; it is not the person's choice); CI as a question (it is read) (`~/import-mockup/comparacao.md`).
- The access, CLI and push error states: as today, not redesigned.
- The Tests area beyond what the import reads (#454).

## Contradictions between the sources

The newest word of the owner wins, and it is said here.

1. **The last screen**: a summary "in plain sentences" (prompts 1 and 2) → "Tudo certo?", short lines, no paragraphs (menu prompt 2, later). *Newest wins.*
2. **Alone with `develop`**: a quiet "Ajustar" inside the card (prompt 2) → the card comes ready "com `develop` e `main`" when the project has `develop`; "Ajustar" only when it has none (18:50). *Newest wins.*
3. **The name**: "Assistente" (menu study) → "Oráculo" (16:20, prompt 6). *Newest wins.*
4. **The waits**: one calm sentence at a time over what is being read (prompt 2) → the Oracle introduces itself, writing, with what is being read small under it (prompt 6). *Newest wins*; the opening screen keeps "se faz uma vez só por projeto".
5. **Sending**: "Envio desligado por padrão" (14:20) and the recommendation "Vai sozinha" in some cases (18:50). *Both hold*: with nothing saved it is off; the import recommends by the branch and the person confirms.
6. **The simple `develop` way for a team**: "Em aberto" in the owner's record (18:50) / asked to be shown in the mockup as a quiet change on the version's screen (prompt 9). *Settled by 18:58 and 19:15*: environment branches are a team's way, and "Não, testo no meu computador" covers a team that tests `develop` locally.
7. **A team on Bitbucket or another server**: `regras.json` recommends "alone" and hides the team cards; the test set expects "team" (19 cases). *Not settled*: no word of the owner.
8. **The Oracle's balloon**: under the face (prompt 7) → from its side, the face 50% larger (18:50). *Newest wins.*
9. **Its writing speed**: at reading pace (prompt 6) → 1.5 times faster (18:05). *Newest wins.*
10. **"Usar o recomendado"**: asked by the owner (prompts 1 and 2); the mockup took it out of "Foi isto que entendi" (a choice of the design round, v4, not of the owner) and keeps it on the questions. *To confirm with the owner.*
11. **"About 30 seconds"** for a simple project (prompt 1) / the mockup's 10 screens and 10 clicks and "menos de um minuto" of reading for `meu-site`. *Not settled*: to be measured.
12. **Alone with `develop` in `regras.json`** reuses the Git Flow drawing / the owner's simple way with no release branch (18:50). *Newest wins* (listed in `rules.md`).
13. **The switch to send** "is designed apart (mockup first)" (#573) → a question of its own, then a filled-in line "Quando fica pronta" (18:50, 19:15). *Newest wins*; #573 should point here.
14. **The questions**: the screens of prompts 1 to 9 (how you work, where a finished change goes, what happens on `main`, how a version goes out, tests before or after, where the AI does not touch, how much the AI decides) → four questions, the rest filled in on "Tudo certo?" (19:15). *Newest wins*: R6 to R12.
15. **The way-of-working cards**: three cards with branch names, and "Ajustar" for alone with `develop` (14:43, 18:50) → two cards, no branch names (19:15). *Newest wins.*
16. **A team with `develop` and `main`**: Git Flow (14:43) → "branches de ambiente" recommended, Git Flow only when the history shows `release/` (18:58). *Newest wins*; it also settles most of contradiction 6.
17. **The urgent fix**: a line on the version's screen (prompt 3) → asked when a fix is created (19:15). *Newest wins.*
18. **Where a finished change goes**: a question right after how you work (18:50) → a filled-in line (19:15). *Newest wins.*

## Open questions

1. **Screens or conversation?** The owner asked for the import as a chat to compare (18:05; `assets/importacao-conversa.html`); he has not chosen, nor which parts of one go to the other.
2. **Where contributing to somebody else's project (Fork) goes** now that question 1 has two cards (use case UC-23), and what is said when forking is not allowed either (UC-30).
3. **Question 2 for a project that is not "live"** (a library, a store app: UC-05, UC-07): "Não, testo no meu computador" is the closest option, but its line speaks of `develop`. Is there a better word, or a fifth option?
4. **A test version before the final**: `regras.json` turns it on when `main` goes to the customers; the use cases expect it on only when the project already publishes test versions (15 cases differ). Which?
5. **"Quando alguém decidir" for one person** (UC-04): the same option with "eu", or its own line?
6. **Production that is a tag, not a branch** (`main` updates the test environment, the tag publishes: UC-14): what "Tudo certo?" says in place of "Vai para os clientes pela `main`".
7. **A team that pushes straight to `main` and wants the AI to do the same** (UC-10): allowed, or always a pull request?
8. **"A IA pode juntar o código sozinha?"**: only "Sim" and "Não, me mostra antes", or is "Só me chama na dúvida" kept?
9. **A team on Bitbucket or another git server**: alone, as the rules say, or a team, as the test set and UC-32 expect? Who opens the pull request there?
10. **"Quando fica pronta" with few tests**: prompt 1 said the change waits for the person; the table of 18:50 only says "with tests". The use cases follow prompt 1 (UC-01).
11. **"Few tests" = fewer than 10 test files**: a threshold of the design round, never decided.
12. **When the project's own files disagree**: the files and history win on facts, the more careful side on permissions (rule of the test set). Is that the owner's rule?
13. **Targets**: the time to the first useful result (to "Ativar projeto", and to the first notice), and the share of the 120 repositories to reach.
14. **"Usar o recomendado" in "Foi isto que entendi"**: back, or not?
15. **The "until then" of `engine-gaps.md`**: what each screen shows while its engine part is missing.
16. **A repository that already has `.craftorio/project.yaml`** (UC-36): show it and ask for confirmation, or ask as usual?
17. **Where the first experience lives**: the top of today's project page (the order of work proposes it) or "Entender › O que importa" of the new menu, whose area names the owner has not confirmed.
18. **The cost of a typed question to the Oracle**: estimated at about 1,200 tokens in and 120 out, not measured.
19. **"Em data fixa" every two weeks** (UC-17): the screen offers only "every <day>"; where is the interval said?
20. **With no tests, may the person still choose "the AI merges alone"?** The screen of today lets them (UC-27); the owner said "Sem testes, pergunta antes de juntar" (14:20). Hidden, or allowed with a warning?
