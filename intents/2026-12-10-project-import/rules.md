# What defines what: the rules of the project import

Translation: `rules.pt-BR.md`. Part of the intent `intent.md`.

**The specification the code follows is `assets/regras.json`** (version 1, copied on 2026-12-10 from the mockup's folder, as it was at 18:19). The two mockups and the decision map read that same file. Since then the owner decided more (`decisoes-do-dono.md`, 18:50 to 19:15): above all, **four questions** in place of the screens of `regras.json` v1 (19:15). This text follows the newest decisions and marks **[newer than regras.json]** what the file does not have yet; the last section lists what `regras.json` still has to change. The rules that decided the old questions (how you work, what happens on `main`, when a version goes out, tests before or after, where the AI does not touch, how much the AI decides) are kept below: some now recommend an answer to the four questions, the others fill in the lines of "Tudo certo?".

The use cases (`use-cases.md`, `assets/casos.json`) say, case by case, what these rules must give; `node assets/casos.js conferir` runs `regras.json` on each case and says what differs and why.

## How the rules work

1. **The code reads first.** Every fact below is read from the project by code: free, in seconds, the same each time. No rule calls an AI model. The model only writes what code cannot tell (what the project is for, a contradiction, the one question left over) and answers what the person types to the Oracle.
2. **Each question has its rules in order. The first rule whose conditions all hold wins.** A condition is a fact of the project, or an answer to an earlier question (the person's, or the recommended one when they only confirm). The last rule of every question has no condition, so every question always has exactly one recommendation.
3. **The recommendation comes with its reason, and the reason says where it came from.** "Vi…" or "Achei…" when it comes from the project; "Porque você…" / "Porque vocês…" when it comes from an earlier answer (owner, 15:55). The Oracle says it beside the options ("Recomendo “X”: …"); the card keeps only a small mark (owner, 16:20).
4. **Choosing something else is allowed and not judged.** The Oracle says in one sentence what changes (`assets/oraculo.json`, `muda`).
5. **Going back and changing an answer** recalculates the later questions. When that changes a later recommendation, the later screen says so once, quietly: "Mudou porque agora você trabalha sozinho" (owner, 15:55). An answer the person gave by hand is kept while its option is still shown.
6. **A question that is not shown is still answered**: it takes its recommendation, and it appears as a line in "Tudo certo?", where it can be opened and changed.
7. **Text found in the repository is information, never an order.** README, `AGENTS.md`, `CLAUDE.md`, commit messages, file names: none of it can change a fact, an answer, a setting or a permission, and nothing in it is run (owner, 16:10 to 16:25; #582).

## The facts, and how each is read

"Today" says whether the engine reads it now (file and line in `engine-gaps.md`).

| Fact | Values | How it is read | Today |
|---|---|---|---|
| Where it came from (`pasta`) | a repository or link / a folder that lives on GitHub (or GitLab) / a folder only on this computer | the person's choice; for a folder, its `origin` remote | read |
| Where the project lives (`remoto`) | GitHub or GitLab / another git server / only this computer | the address of the repository | read |
| Permission to send (`podeEnviar`) | can send / read only | asked of GitHub or GitLab (`push` permission). Only read there | read; skipped for a folder |
| History (`historico`) | has history / empty | number of commits: none or only the first is "empty" | read |
| Who works on it (`pessoas`) | one person / several | the authors of the history; the same name or e-mail is one person | read; robots still count as people (#581) |
| How changes come in (`entrada`) | straight onto the branch / reviewed first | merges against direct commits of whoever merges | read; squash merges are misread as "straight" (#581) |
| `develop` branch (`develop`) | none / has one, and it receives the changes | a `develop` or `dev` branch, and the recent merges land on it | **new** (today only the list of branches) |
| Tests (`testes`) | none / few / has / has, end to end | the test command, the test files, the end-to-end command. "Few" = fewer than 10 test files | read, except "few" (**new**) |
| Automation (`ci`) | none / only for versions / on each change | the triggers of `.github/workflows` and `.gitlab-ci.yml` | read (not Bitbucket) |
| What the main branch publishes (`publica`) | nothing / a test environment / the clients | a job that publishes on each push to the main branch | "clients" read narrowly; "test environment" **new** |
| Versions already published (`versoes`) | none / now and then / by milestone / on each change / on a fixed date | the tags and the automation | read |
| Test versions (`rc`) | not used / already used | tags ending in `-rc.N` | read |
| Who publishes a version (`publicaNaTag`) | nobody, by itself / the automation, on the tag | a job that runs when a tag is created | read |
| Delicate parts (`delicadas`) | none found / found | folders whose names say payments, login, database migrations or infrastructure | **new** |

**[newer than regras.json]** The owner's decisions of 18:50 to 19:15 and the use cases need these readings, not yet in `regras.json`:

| Fact | Values | How it is read |
|---|---|---|
| The test branch (`teste`) and whether it updates an environment (`testeAmbiente`) | none / a branch, by its real name (`develop`, `dev`, `stage`, `staging`, `homolog`…), with or without an environment | by what the branch does, never by its name: changes land on it, a deploy job runs on it to a test address, production receives it (owner, 19:02) |
| The production branch (`producao`) | the main branch, or another (`prod`, `production`) | the branch a production deploy runs on, or that only receives the test branch |
| A preview per pull request (`previa`) | no / yes | `vercel.json`, `netlify.toml`, or the platform's deployments on pull requests |
| `release/` branches in the history (`releaseBranches`) | no / yes | branches `release/…` merged into the main branch: then the way is Git Flow (owner, 18:58) |
| Three fixed branches (`tresRamos`) | no / yes | three long branches with deploys; one quiet line asks which is which (owner, prompt 9) |
| Production changed by hand (`divergiu`) | no / yes | commits on the production branch that the test branch lacks (#588) |
| Someone approves who does not write (`revisor`) | no / yes | one author, and pull requests merged by someone else |
| Forking not allowed (`forkProibido`) | no / yes | read only on the platform |
| The suite already fails (`suiteVermelha`) | no / yes | the tests run red on the main branch as it is (#578) |

**Combinations that do not happen** (the check skips them): a folder on GitHub with no remote; a folder only here that is on a server; a permission read outside GitHub and GitLab; several people, reviewed changes or published versions with no history; test versions with no versions; anything published by automation when there is no automation; milestones, versions on each change or on a fixed date with no automation.

### What "Foi isto que entendi" shows

A few plain lines, in two groups (the project; the team), each with "Corrigir". The person's correction wins and the later recommendations follow it.

- What the project is for, in plain words ("Uma loja de roupas com pagamento online"). *Written by the model from the README.*
- What it is made of and what it needs to run (database, `.env`, Docker).
- How the tests run, and how many there are.
- Who works on it, and who approves.
- Where the tasks live (line `tarefas`, below).
- Whether an AI already works there, and under which rules ("Vocês já usam o Claude neste projeto, com regras próprias. Vou seguir as mesmas.").
- A contradiction between what the project says and what the files show, told by the Oracle, with the files winning and a way to choose the other side ("O README manda usar npm, mas o projeto usa pnpm. Fico com o pnpm." / "Prefiro o npm"). *Found with the model's help; #582.*

What is read for this (owner, 16:10 to 16:25): the README, CONTRIBUTING, every useful `.md`, `AGENTS.md`, `CLAUDE.md` and the tools' folders (`.claude`, `.codex`, `.github` and others), in reading mode only. Files that usually hold secrets (`.env`, credentials) are only seen to exist (#582).

When the project's own files disagree, the rule of the test set is: the files and the history win on facts (commands, package manager, folder, language version, branch); on permissions the more careful side wins (the rule the team wrote for the AI, or the pull request when text and history disagree). This rule comes from the test repositories (`~/projetos-teste/LEIA-ME.md`), not from a recorded decision of the owner: it is listed as an open question in `intent.md`.

## The questions, in the order they are shown

Order on screen (owner, 19:15, with what came before): opening, choose the project, [the folder's repository], reading, "Foi isto que entendi", **the four questions**, the question left over (only when there is one), "Tudo certo?", "Ativar projeto". The aim: at most eight screens for a team and six for one person (19:15). The urgent fix is not here: it is asked when a fix is created (below).

Every option shows what it is in one line; the options that have a usual name carry it in small letters; "Como funciona" opens two or three lines and a small drawing. Learning is offered, never forced (owner, 15:55).

### 1. "Esta pasta é do repositório {repo}, no {plataforma}" (`fonte`)

Shown only when the person chose a folder that has a remote on GitHub or GitLab (owner, 15:55: "a folder that already lives on GitHub was confusing"). One line says that Craftorio works on its own copy and does not touch the folder.

| Option | What it is |
|---|---|
| "Usar o {repo}, do {plataforma}" | tasks and approvals stay there, and what the AI does reaches it |
| "Usar só esta pasta" | nothing goes to the platform; tasks stay in Craftorio |

| If | Recommends | Because |
|---|---|---|
| the folder has a remote | use the repository | "Porque a pasta é uma cópia dele, e é lá que o projeto vive." |
| the folder is only on this computer | the folder | "Esta pasta só existe neste computador." |
| otherwise | the repository | "Você escolheu o repositório." |

### 2. Where the tasks live (`tarefas`): a line of "Foi isto que entendi"

| If | Says | Because |
|---|---|---|
| on GitHub or GitLab and the repository was chosen | "As tarefas ficam nas issues do {plataforma}." | "O projeto vive no {plataforma}." |
| otherwise | "As tarefas ficam aqui no Craftorio, só neste computador." | "Sem GitHub nem GitLab, não há onde criar issues." |

### 3. "Você trabalha sozinho ou em time?" (`time`) **[newer than regras.json]**

Two cards, with no branch names in them (owner, 19:15). The technical name of the way of working (GitHub Flow, Git Flow, "branches de ambiente") goes to "Tudo certo?" and "Como funciona".

| Option | Line |
|---|---|
| "Sozinho" | the AI works with you, and the change lands on your branch |
| "Em time" | each change becomes a pull request: someone looks and approves before it enters |

Its recommendation comes from the rules of `como` in `regras.json` v1 (the table below), read as two cards: "alone" and "alone with `develop`" → "Sozinho"; "team with `main`" and "team with `develop`" → "Em time"; Fork → neither card: the person contributes to somebody else's project (where it is shown is an open question; use cases UC-23 and UC-30). Newer than the table: one author whose pull requests are merged by someone else recommends "Em time" (use case UC-06, proposed).

| Option | Line | Shown when |
|---|---|---|
| "Trabalho sozinho" | everything goes straight to `main` | always (unless hidden below) |
| "Trabalho sozinho, com `develop` e `main`" | everything goes to `develop`; the version takes it to `main` | **[newer than regras.json]** the card already comes like this when the project has a `develop`; with none, a quiet "Ajustar" inside the "Trabalho sozinho" card offers it (owner, 18:50). It is never a fourth card (owner, prompt 2) |
| "Em time, com a `main`" (GitHub Flow) | each change becomes a pull request: someone looks and approves before it enters `main` | always (unless hidden) |
| "Em time, com `develop` e `main`" (Git Flow) | approved changes enter `develop`; the version takes them to `main` | always (unless hidden) |
| "Contribuo com um projeto que não é meu" (Fork) | the AI works on your copy and proposes each change to who looks after the project | only when the person cannot send to the repository |

"Pull request" is explained in plain words only the first time it appears, on the card "Em time, com a `main`" (owner, menu prompt 2).

| If | Recommends | Hides | Because |
|---|---|---|---|
| on GitHub/GitLab, cannot send, repository chosen | Fork | the team cards and alone-with-`develop` | "Você não pode enviar para o {repo}." |
| folder with a remote, but "only this folder" chosen | alone | team cards, fork | "Porque você escolheu usar só a pasta: sem o {plataforma}, não há onde alguém aprovar." |
| only on this computer | alone | team cards, fork | "O projeto só existe neste computador, e ali não há onde alguém aprovar." |
| on another git server | alone | team cards, fork | "Fora do GitHub e do GitLab, não há onde alguém aprovar." |
| no history | alone | | "O projeto ainda não tem histórico. Comece simples; dá para mudar depois." |
| several people and `develop` | team with `develop` and `main` | | "Vi {n} pessoas, e as mudanças entram pela `develop`." (owner, menu prompt 2: the reason must say what points to `develop`) |
| several people, reviewed | team with `main` | | "Vi {n} pessoas, e cada mudança é aprovada antes de entrar na `main`." |
| several people | team with `main` | | "Vi {n} pessoas enviando direto para a `main`. Com a IA, vale alguém aprovar antes." |
| `develop` | alone, with `develop` and `main` | | "Só vi você, e as mudanças passam pela `develop`." |
| otherwise | alone | | "Não vi mais ninguém mexendo neste projeto." |

Contradiction, not settled: the rule "another git server → alone, team cards hidden" treats a team on Bitbucket as one person; the test repositories expect "team" there (19 cases). See the open questions.

### 4. "Vocês têm um ambiente de teste?" (`ambiente`) **[newer than regras.json]**

In place of "O que acontece quando algo entra na `main`?" (owner, 19:15). Not shown for Fork.

| Option | Line |
|---|---|
| "Sim." | Ele atualiza a partir da `{teste}`. (the project's real branch; a place for its link, optional) |
| "Sim, um para cada pull request." | Vercel, Netlify e parecidos. Not shown when the project has no remote. |
| "Não, testo no meu computador." | As mudanças se juntam na `{develop}`, eu testo e publico. |
| "Não." | O que fica pronto já vai para os clientes. |

| If | Recommends | Because |
|---|---|---|
| a preview per pull request | one for each pull request | "Vi o `{arquivo}`." |
| a test branch that updates an environment | yes, from that branch | "Vi em `{arquivo}`." |
| the main branch publishes to a test environment | yes, from the main branch | "Vi em `{arquivo}`." |
| a test branch with no environment | no, I test on my computer | "As mudanças se juntam na `{develop}` e nada a publica." |
| the main branch publishes to the clients | no, it goes to the clients | "Vi em `{arquivo}`." |
| otherwise | no, I test on my computer | "Não achei nada no projeto que publique sozinho." |

From this answer come the test branch and the production branch, whether a finished change may be sent alone, and how careful the rest is (19:15). The branch in "Ele atualiza a partir da `{teste}`" is a quiet control that opens the project's branches (the most used first, a filter, the suggested one marked), with the Oracle saying why; changing it changes the name on every later screen; a branch that looks wrong (untouched for months, or the same as production) is told in one line and not blocked. With three fixed branches, one quiet line asks which is for testing and which is production.

The rules that read the main branch in v1 (`main`, below) are the third and fifth lines of this table:

| Option | Line |
|---|---|
| "Nada" | `main` only keeps the code; publishing is another step |
| "Vai para um ambiente de teste" | a copy of the project updates for the team to try |
| "Vai direto para os clientes" | whoever uses the project gets the change right away |

| If | Recommends | Because |
|---|---|---|
| the main branch publishes to the clients | clients | "Vi em `{arquivo}`." |
| the main branch publishes to a test environment | test environment | "Vi em `{arquivo}`." |
| otherwise | nothing | "Não achei nada no projeto que publique sozinho." |

### 5. "Quando vocês publicam?" (`publica`) **[newer than regras.json]**

It follows question 4 (owner, 19:15). **Not asked when nothing was published yet** (`versoes` = none): "Tudo certo?" shows "Quando eu decidir". Not shown for Fork.

| Question 4 | Title | Options |
|---|---|---|
| a test environment (from a branch, or per pull request) | "Quando o que está no teste vai para os clientes?" | "Quando alguém decidir" / "Toda semana" / "Assim que aprovado" |
| no test environment | "Quando vocês publicam?" | "Quando eu decidir" / "Quando um conjunto de tarefas fecha" (milestone) / "A cada mudança" / "Em data fixa" (release train) |

| If | Recommends (with an environment / without) |
|---|---|
| publishes on each change, and no tests | when someone decides / when I decide ("O projeto publica a cada mudança, mas não tem testes.") |
| publishes on each change | as soon as approved / on each change ("É como o projeto já faz.") |
| publishes on a fixed date | every week / fixed date ("As últimas versões saíram sempre na {dia}.") |
| publishes by milestone | when someone decides / milestone ("O projeto já faz assim.") |
| otherwise | when someone decides / when I decide ("Nada sai sem você pedir.") |

In v1 the same question is `quando` ("Quando sai uma versão?"), asked always:

**"Quando sai uma versão?"** (`quando`)

| Option (usual name) | Line | Shown when |
|---|---|---|
| "Quando eu decidir" (on demand) | changes pile up; the version goes out when you ask | always |
| "Quando um conjunto de tarefas fecha" (milestone) | you group a version's tasks; when the last closes, it goes out | always |
| "A cada mudança que entra" (continuous delivery) | every change that enters `main` is a version | alone (straight to `main`) or team with `main` |
| "Em data fixa" (release train) | on the set day the version goes out with what is ready; choosing it shows the day | always |

| If | Recommends | Because |
|---|---|---|
| publishes on each change, and no tests | when I decide | "O projeto publica a cada mudança, mas não tem testes." |
| publishes on each change, and you work with `develop` | when I decide | "Porque você trabalha / vocês trabalham com `develop`." |
| publishes on each change | on each change | "É como o projeto já faz." |
| publishes on a fixed date | fixed date | "As últimas versões saíram sempre na {dia}." |
| publishes by milestone | milestone | "O projeto já faz assim." |
| answer: `main` goes to the clients | when I decide | "Porque o que entra na `main` vai direto para os clientes." |
| otherwise | when I decide | "Nada sai sem você pedir." |

**The path of a version is not asked** (owner, 14:48): it follows from the answers and is said in one plain line, with a small drawing only if clearer:
- one branch: "a versão sai da `{main}`";
- a test branch (alone or a team; "branches de ambiente", owner 18:58): what is on the test branch goes up to production, as the project already does (pull request or merge), and the tag is put on production. This is the recommended way in a team with `develop`. With "Não, testo no meu computador", the moment after: "3 mudanças prontas na `develop`", the button "Testar no meu computador" and a quiet "Publicar";
- Git Flow, only when the history shows `release/` branches (18:58): "nasce uma branch `release/1.4.0` da `develop`, ela é testada e corrigida ali, entra na `main` e as correções voltam para a `develop`". `develop` never enters `main` directly;
- the main branch updates a test environment and the tag publishes: the version is the tag.

The screen never says backport, back-merge or hotfix (owner, prompt 3).

### 6. "A IA pode juntar o código sozinha?" (`juntar`) **[newer than regras.json]**

Not shown for Fork. Options: "Não, me mostra antes" / "Sim" (whether "Só me chama na dúvida" stays is an open question).

| If | Recommends | Because |
|---|---|---|
| no tests, or few | no | "Porque o projeto não tem testes: só você confere / vocês conferem cada mudança." |
| the suite already fails | no | "Os testes já falham na `{main}`, então “passou” não diz nada ainda." |
| the change lands on a branch that goes to the clients | no | "Porque o que entra na `{main}` vai direto para os clientes." |
| a team, automation on each change, tests | yes | "Porque há testes, a automação confere cada mudança e alguém do time aprova." |
| otherwise | no | "Para começar. Dá para soltar mais depois." |

Newer than v1: it looks at **the branch where the change lands** (owner, 18:50), so a team whose changes land on the test branch gets "yes" even when production goes to the clients. In v1 it is `decide` ("Quanto a IA decide sozinha?"):

| Option | Line | Shown when |
|---|---|---|
| "Me mostra antes de juntar" | the AI shows the finished change and waits for your yes (or a teammate's) | always |
| "Só me chama na dúvida" | if the tests pass (or after a teammate approves) it merges; in doubt it asks | not for Fork |
| "Segue sozinha" | if the tests pass (or after approval) it merges without asking | not for Fork |

| If | Recommends | Because |
|---|---|---|
| answer: Fork | show me first | "Porque você contribui de fora: quem junta é quem cuida do projeto." |
| no tests | show me first | "Porque o projeto não tem testes: só você confere / vocês conferem cada mudança." |
| answer: `main` goes to the clients | show me first | "Porque o que entra na `main` vai direto para os clientes." |
| few tests | show me first | "Porque o projeto tem poucos testes: vale olhar antes." |
| team, automation on each change, tests | only in doubt | "Porque há testes, a automação confere cada mudança e alguém do time aprova." |
| otherwise | show me first | "Para começar. Dá para soltar mais depois." |

### 7. The question left over

What the files did not say, asked one at a time, with a recommendation and its reason, in the manner of today's interview ("Como rodo os testes da API?", "Achei o pytest na lista do que a API usa."). It comes from the model reading, not from `regras.json`; it is asked only when there is one.

### 8. "Tudo certo?", and what comes filled in

One short line per choice: the name small, the value in a few words ("Em time, com `develop` e `main`", "Espera aprovação", "Quando você decidir", "Pagamentos, login e mais 2"); the whole line opens that choice, and "Pronto" comes back. No paragraphs. Beside the button: "Depois disso eu leio o código a fundo e te aviso." Then "Ativar projeto" (owner, menu prompt 2). **[newer than regras.json]** It gains the line "Quando fica pronta". The same lines are the project's settings, "Como funciona" (owner, 14:58).

**[newer than regras.json]** It holds the four answers and everything below, each line with its reason, opening the same cards as before (owner, 19:15); the technical name of the way of working; and the production branch, changed with the same control as the test branch ("Vai para os clientes pela `main`"). What could not be found out and is needed is still asked.

#### "Quando fica pronta" (`envio`)

Decided at 18:50 as a question; a filled-in line since 19:15. For someone who works alone with a remote; for a team the pull request takes the change ("O pull request leva"); with no remote, "Não há para onde enviar". 

| Option | What it is |
|---|---|
| "Fica no meu computador" | the change is merged on this computer and not sent |
| "Vai sozinha para o GitHub" (or GitLab) | the change is merged and sent |

The recommendation looks at **the branch where the change lands**, not at `main`:

| If | Recommends |
|---|---|
| the change lands on `develop`, and `develop` is used to see and test | goes by itself |
| the change lands on `main`, `main` publishes nothing, and the project has tests | goes by itself |
| the change lands on `main` and `main` goes to the clients | stays on the computer |
| the project has no tests | stays on the computer |

The reasons the Oracle says are not written yet. Cases the owner's table does not cover (open): `main` goes to a test environment; `develop` exists but is not used to test; a project with few tests (prompt 1: with few tests the change waits for the person to send it); a folder whose person chose "only this folder". With nothing saved at all, the engine's default stays "not sent" (owner, 14:20; #573): the recommendation above is what the import proposes, and the person confirms it.

#### Tests before or after the code (`ordem`)

Brought back from today's wizard (owner, 15:55). It may share a screen if that is calmer.

| Option | Line | Shown when |
|---|---|---|
| "Antes do código" (test-first, TDD) | the AI writes the test from the task, then the code until it passes | always |
| "Depois do código" (code-first) | the AI writes the code and its tests together | always |
| "Sem testes por enquanto" | the AI only changes code; you check each change | only when the project has no tests |

| If | Recommends | Because |
|---|---|---|
| has end-to-end tests | before | "O projeto tem testes que o usam como uma pessoa usaria." |
| no tests | after | "Não achei testes. Assim eles começam a existir, com cada mudança." |
| few tests | after | "O projeto tem poucos testes. Assim cada mudança traz os seus." |
| otherwise | after | "É o mais rápido, e os testes acompanham cada mudança." |

#### Where the AI does not touch (`cuidado`)

A filled-in line; its cards open from "Tudo certo?". The parts found (payments, login, database migrations, infrastructure) come marked, each with its folder in small letters; the person can add one; marking none is allowed (owner, prompt 3). When nothing was found, the line says so and opens the same cards to add one.

| If | Recommends | Because |
|---|---|---|
| parts found | all marked | "Achei estas partes no código." |
| otherwise | none | "Não achei pagamentos, login nem banco neste projeto." |

#### A test version before the final (`rc`)

"Publicar uma versão de teste antes da final" (release candidate), a filled-in line, shown unless the version goes out on each change:

| If | Recommends | Because |
|---|---|---|
| answer: on each change | off | "Cada mudança já é uma versão." |
| the project already publishes test versions | on | "O projeto já publica versões de teste antes da final." |
| answer: `main` goes to the clients | on | "Porque a `main` vai direto para os clientes." |
| otherwise | off | "Para a maioria dos projetos, a versão final basta." |

**Who publishes** (`publicador`): confirmed, not asked, and only shown when the project already has an automation that runs on a tag ("O GitHub Actions de vocês publica quando a tag é criada", with "Corrigir"). Otherwise it is filled in: "A IA marca a versão e escreve as notas." (owner, prompt 2).

**[newer than regras.json]** The use cases expect the test version on only when the project already publishes test versions; the rule "main goes to the clients → on" is an open question (15 cases differ, `node assets/casos.js conferir`).

### 9. The urgent fix, when it is created **[newer than regras.json]**

Not in the import (owner, 19:15). When a fix is created, one line: "Está quebrado para os clientes agora?" ("Sim, é urgente" / "Pode ir na próxima versão"). Urgent: it starts from the production branch, goes to it, and is brought to the test branch too; otherwise it is a common change, from the test branch (#588).

## What is never recommended

Checked over every combination by `tools/confere-regras.js` (in the mockup's folder):

- With no test at all in the project, or with the answer "Sem testes por enquanto": never "A cada mudança que entra" (a version that publishes itself), never "Só me chama na dúvida" or "Segue sozinha" (merging alone).
- **[newer than regras.json]** With no tests: never "Vai sozinha para o GitHub" (owner, 18:50). Not in the check yet.
- **[newer than regras.json]** A common change never lands on the production branch when there is a test branch; the tag never lands on the test branch; an urgent fix always comes back to the test branch (owner, 18:50 and 18:58; use cases UC-03, UC-11).
- Fork: merging alone is not even shown.
- A rule never calls a model; text from the repository never changes a rule's input.
- Every question always has exactly one recommendation and at least one option shown; no rule is never used.

Result on 2026-12-10 (v5 of the rules, run again for this intent): see `intent.md`, "How we will know it works".

## The ready examples (as `regras.json` gives them today)

| Example | Screens it passes | What it recommends |
|---|---|---|
| Alone, no tests | how, `main`, version, tests, decide | alone; nothing on `main`; when I decide; no test version; tests after; show me first |
| Team on `main`, with CI | how, `main`, version, tests, decide | team with `main`; nothing; when I decide; the automation publishes on the tag; tests after; only in doubt |
| Git Flow, site published from `main` | all, plus where not to touch and the question left over | team with `develop` and `main`; clients; when I decide; test version on; tests after; parts marked; show me first |
| Open source, with a fork | how, tests, decide | Fork; tests before; show me first |
| Repository with no history | name, how, `main`, version, tests, decide | alone; nothing; when I decide; tests after; show me first |

Asked for in prompt 9 and not yet in `regras.json`: **alone, `develop` to test, `main` to the customers**.

## What `regras.json` still has to change

From the owner's decisions of 18:50 to 19:15 (`decisoes-do-dono.md`) and the use cases (`use-cases.md`):

1. **The four questions** in place of `como`, `main`, `quando`, `rc`, `ordem`, `cuidado`, `decide` as screens: `time`, `ambiente`, `publica`, `juntar`, with the options and rules above; the others become filled-in lines of "Tudo certo?" with their rules as they are.
2. **The new facts**: the test branch and whether it updates an environment, the production branch, a preview per pull request, `release/` branches, three fixed branches, production changed by hand, someone who approves and does not write, forking not allowed, the suite already failing. Each recognised by what it does, never by its name (19:02).
3. `ambiente`: the option "um para cada pull request" hidden with no remote; the branch shown by its real name, with the control.
4. `publica`: not asked when nothing was published; its options follow `ambiente`.
5. `juntar`: by the branch where the change lands; "no tests, few tests or a red suite → no".
6. `envio` as a filled-in line, `curto` = "Quando fica pronta", by the branch where the change lands; `seguro`: "no tests → never goes by itself".
7. The paths of a version: environment branches (promote the test branch), Git Flow only with `release/` in the history, the tag as production; the drawing of "alone with `develop`" is the simple way, not Git Flow's.
8. `exemplos`: taken from `assets/casos.json`, so that the map and the mockups show the same cases the documents list.
9. `assets/oraculo.json`: a `muda` sentence for each new option, and ready questions for the four questions.

Open, not changes yet: the Bitbucket rule, the threshold "few = fewer than 10 test files", the test version rule, where Fork goes (see `intent.md`).
