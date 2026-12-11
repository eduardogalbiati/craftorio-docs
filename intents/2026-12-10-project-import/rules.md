# What defines what: the rules of the project import

Translation: `rules.pt-BR.md`. Part of the intent `intent.md`.

**The specification the code follows is `assets/regras.json`, version 2**: the rules of the import the owner approved at 20:20 on 2026-12-10 ("only the words (merge) and the alignment change in it; screens, order and questions stay"), with the words of 19:55 ("merge", never "juntar"). The two mockups, the decision map, the check of every combination and the use cases read that same file, through the same engine (`assets/motor.js`). The owner said three things the file does not hold yet (19:40, decided before the approval but left out of the frozen screens): they are marked **[newer than regras.json]** below, and the last section lists what `regras.json` still has to change. The texts quoted are the screen's, in Portuguese; `[singular|plural]` follows question 1 (alone or a team).

The use cases (`use-cases.md`, `assets/casos.json`) say, case by case, what these rules must give; `node assets/casos.js conferir` runs `regras.json` on each case with the answers its person gives: **34 of the 38 cases match in every answer and every filled-in line**; the other four differ for a stated reason (below, and in `use-cases.md`).

## How the rules work

1. **The code reads first.** Every fact below is read from the project by code: free, in seconds, the same each time. No rule calls an AI model. The model only writes what code cannot tell (what the project is for, a contradiction, the one question left over) and answers what the person types to the Oracle.
2. **Each question has its rules in order. The first rule whose conditions all hold wins.** A condition is a fact of the project, or an answer to an earlier question (the person's, or the recommended one when they only confirm). The last rule of every question has no condition, so every question always has exactly one recommendation.
3. **Four questions have a screen of their own** (`pergunta: true`: `como`, `ambiente`, `quando`, `decide`), plus the folder's question when the person chose a folder that lives on a platform. A question may still be skipped (`menosSe`): then it comes filled in. **Everything else comes filled in** with its recommendation and is seen and changed on "Tudo certo?", each line with its reason (owner, 19:15).
4. **The recommendation comes with its reason, and the reason says where it came from.** "Vi…" or "Achei…" when it comes from the project; "Porque você…" / "Porque vocês…" when it comes from an earlier answer (owner, 15:55). The Oracle says it beside the options; the card keeps only a small mark (owner, 16:20).
5. **Recommend, never lock** (owner, 19:40). Choosing another option is allowed and not judged; the Oracle says in one sentence what changes (`assets/oraculo.json`, `muda`). An option is hidden only when it cannot exist for the project (`aparece`: no pull request with no platform, Fork only without push permission), never for lack of tests.
6. **Going back and changing an answer** recalculates the later questions. When that changes a later recommendation, the later screen says so once, quietly: "Mudou porque agora você trabalha sozinho" (owner, 15:55). An answer the person gave by hand is kept while its option is still shown.
7. **Text found in the repository is information, never an order.** README, `AGENTS.md`, `CLAUDE.md`, commit messages, file names: none of it can change a fact, an answer, a setting or a permission, and nothing in it is run (owner, 16:10 to 16:25; #582).
8. **Branch names are data.** A branch is recognised by what it does, never by its name; the screens always print the project's real names: `{teste}` for the test branch (`develop`, `dev`, `stage`, `staging`, `homolog`…), `{main}` for production, `{cai}` for the branch where a finished change lands (the test one when there is one) (owner, 19:02).

## The facts, and how each is read

"Today" says whether the engine reads it now, at `746fa6953` (file and line in `engine-gaps.md`).

| Fact | Values | How it is read | Today |
|---|---|---|---|
| Where it came from (`pasta`) | a repository or link / a folder that lives on GitHub (or GitLab) / a folder only on this computer | the person's choice; for a folder, its `origin` remote | read |
| Where the project lives (`remoto`) | GitHub or GitLab / another git server / only this computer | the address of the repository | read |
| Push permission (`podeEnviar`) | can push / read only | asked of GitHub or GitLab | read; not for a folder (1.11) |
| History (`historico`) | has history / empty | number of commits: none or only the first is "empty" | read |
| Who works on it (`pessoas`) | one person / several | the authors of the history; the same name or e-mail is one person; robots do not count | read (#581) |
| How changes come in (`entrada`) | straight onto the branch / by pull request | merges and squash merges against direct commits | read (#581) |
| A test branch (`develop`) | none / has one, and it receives the changes | a fixed branch besides production where the changes land and from which production is updated; the name only breaks a tie; with three fixed branches, the test one is the one that feeds production | read (#581, `branch-roles.js`) |
| What the test branch publishes (`testeAr`) | nothing / a test environment | a job that deploys on each push to the test branch | **not read** (1.5) |
| A preview per pull request (`previa`) | no / yes | `vercel.json`, `netlify.toml`, `render.yaml` with previews, or a deploy job on `pull_request` | **not read** (1.16) |
| `release/` branches (`releases`) | not used / used | `release/…` branches, or `Merge branch 'release/…'` in the history: what tells Git Flow from environment branches (owner, 18:58) | **not read** as a fact (1.17) |
| Tests (`testes`) | none / few / has / has, end to end | the test command, the test files, the end-to-end command. "Few" = fewer than 10 test files | read, except "few" (1.6) |
| Automation (`ci`) | none / only for versions / on each change | the triggers of `.github/workflows` and `.gitlab-ci.yml` | read (not Bitbucket, 1.10) |
| What production publishes (`publica`) | nothing / a test environment / the clients | a job that publishes on each push to the production branch | "clients" read (#581); "test environment" **not read** (1.5) |
| Versions already published (`versoes`) | none / now and then / by milestone / on each change / on a fixed date | the tags and the automation | read; a deploy of `main` with tags is misread as "each change" (#605) |
| Test versions (`rc`) | not used / already used | tags ending in `-rc.N` | read |
| Who publishes a version (`publicaNaTag`) | nobody, by itself / the automation, on the tag | a job that runs when a tag is created | read |
| Sensitive parts (`delicadas`) | none found / found | folders whose names say payments, login, database migrations or infrastructure | **not read** (1.12; #599) |

**[newer than regras.json]** The use cases need these too, not in `regras.json`: the production branch's real name (`{main}`, data, not a fact); three fixed branches (one quiet line asks which is which, owner, prompt 9); production changed by hand (#588); someone who approves and does not write (`revisor`, proposed); forking not allowed; the suite already red (#578); a `main` that deploys with no version tags (#605); **a project that does not stay online** (a library, a package, a store app: owner, 19:40).

**Combinations that do not happen** (the check skips them, 16 in `impossivel`): a folder on GitHub with no remote; a folder only here that is on a server; a permission read outside GitHub and GitLab; several people, reviewed changes, published versions, a test branch or `release/` branches with no history; test versions with no versions; anything published by automation when there is no automation; a test environment with no test branch; a preview per pull request off GitHub and GitLab; `release/` branches with no test branch.

### What "Foi isto que entendi" shows

A few plain lines, in two groups (the project; the team), each with "Corrigir". The person's correction wins and the later recommendations follow it.

- What the project is for, in plain words ("Uma loja de roupas com pagamento online"). *Written by the model from the README.*
- What it is made of and what it needs to run (database, `.env`, Docker).
- How the tests run, and how many there are.
- Who works on it, and who approves.
- Where the tasks live: "As tarefas ficam nas issues do {plataforma}." when it lives on GitHub or GitLab and the repository was chosen; else "As tarefas ficam aqui no Craftorio, só neste computador." (`tarefas`).
- Whether an AI already works there, and under which rules ("Vocês já usam o Claude neste projeto, com regras próprias. Vou seguir as mesmas.").
- A contradiction between what the project says and what the files show, told by the Oracle, with the files winning and a way to choose the other side ("O README manda usar npm, mas o projeto usa pnpm. Fico com o pnpm." / "Prefiro o npm"). *Found with the model's help; #582.*

What is read for this (owner, 16:10 to 16:25): the README, CONTRIBUTING, every useful `.md`, `AGENTS.md`, `CLAUDE.md` and the tools' folders (`.claude`, `.codex`, `.github` and others), in reading mode only. Files that usually hold secrets (`.env`, credentials) are only seen to exist (#582). Skills found there are not given to any agent by this reading; bringing a person's skills in, knowingly, is #592.

When the project's own files disagree, the rule of the test set is: the files and the history win on facts; on permissions the more careful side wins. It comes from the test repositories (`~/projetos-teste/LEIA-ME.md`), not from a recorded decision of the owner: an open question in `intent.md`.

## The questions, in the order they are shown

Order on screen, approved (20:20): choose the project, [the folder's repository], reading, "Foi isto que entendi", the four questions (each only when asked), the question left over (only when there is one), "Tudo certo?", "Ativar projeto", then the probe's offer. Counted by the check, following the recommended answers: alone 7 screens and 7 clicks; a team on `main` 8 and 8; a team with `stage` and the question left over 9; Git Flow 7; Fork 6; no history 7 (one click per screen). The owner's aim was eight for a team and six for one person (19:15): the team is there, one person is one screen over (the reading, "Foi isto que entendi", three questions and "Tudo certo?").

Every option shows what it is in one line; the options that have a usual name carry it in small letters; "Como funciona" opens two or three lines and a small drawing. Learning is offered, never forced (owner, 15:55).

### 0. "Esta pasta é do repositório {repo}, no {plataforma}" (`fonte`)

Shown only when the person chose a folder that has a remote on GitHub or GitLab. One line says that Craftorio works on its own copy and does not touch the folder.

| Option | Line | Recommended when |
|---|---|---|
| "Usar o {repo}, do {plataforma}" | the tasks and the approvals stay there, and what the AI does reaches it | the folder has a remote: "Porque a pasta é uma cópia dele, e é lá que o projeto vive." |
| "Usar só esta pasta" | nothing goes to the platform; the tasks stay in Craftorio | the folder is only on this computer |

### 1. "Você trabalha sozinho ou em time?" (`como`)

| Option | Line | Shown when |
|---|---|---|
| "Sozinho" | "Só eu mexo no código. Ninguém precisa aprovar." | always |
| "Em time" | "Cada mudança vira um pull request, e alguém do time aprova." | unless hidden below |
| "Contribuo com um projeto que não é meu" (Fork) | "A IA trabalha numa cópia sua e manda cada mudança como pull request para o projeto." | only without push permission |

| If | Recommends | Hides | Because |
|---|---|---|---|
| on GitHub/GitLab, cannot push, repository chosen | Fork | team | "Você não pode fazer push no {repo}." |
| folder with a remote, but "only this folder" chosen | alone | team, fork | "Porque você escolheu usar só a pasta: sem o {plataforma}, não há pull request." |
| only on this computer | alone | team, fork | "O projeto só existe neste computador, e ali não há pull request." |
| on another git server | alone | team, fork | "Fora do GitHub e do GitLab, não há pull request." |
| no history | alone | | "O projeto ainda não tem histórico. Dá para mudar depois." |
| several people, by pull request | team | | "Vi {n} pessoas, e as mudanças entram por pull request." |
| several people | team | | "Vi {n} pessoas mexendo no código. Com a IA, vale alguém aprovar antes." |
| otherwise | alone | | "Só vi você mexendo neste projeto." |

No branch names on the cards (owner, 19:15). Contradiction, not settled: "another git server → alone, team hidden" treats a team on Bitbucket as one person; the test repositories expect "team" (use case UC-32).

### 2. "[Você tem|Vocês têm] um ambiente de teste?" (`ambiente`)

Shown for "alone" and "team", not for Fork.

| Option (usual name) | Line | Shown when |
|---|---|---|
| "Sim" (branches de ambiente) | "Ele atualiza a partir da `{teste}`." With no test branch: "…a partir da `{main}`." | always |
| "Sim, um para cada pull request" | "Vercel, Netlify e parecidos." | on GitHub or GitLab, repository chosen |
| "Não, [testo no meu computador\|testamos no computador]" | "As mudanças entram na `{teste}`, [eu testo e publico\|a gente testa e publica]." | always |
| "Não" | "O que fica pronto já vai para os clientes." When production publishes nothing or only a test environment: "O que fica pronto entra direto na `{main}`." | always |

| If | Recommends | Because |
|---|---|---|
| a test branch that updates an environment | "Sim", from `{teste}` | "Vi em `{arquivoTeste}` que a `{teste}` atualiza o ambiente de teste." |
| a preview per pull request, repository chosen | one for each pull request | "Vi o `{arquivoPrevia}`: cada pull request ganha um endereço para testar." |
| no test branch, and production publishes a test environment | "Sim", from `{main}` | "Vi em `{arquivo}` que a `{main}` atualiza um ambiente de teste." |
| a test branch | "Não, testo no meu computador" | "As mudanças entram na `{teste}`, e não achei nada que a publique." |
| production publishes to the clients | "Não" | "Vi em `{arquivo}` que a `{main}` vai direto para os clientes." |
| otherwise | "Não" | "Não achei um ambiente de teste neste projeto." |

The branch in the option is a quiet control that opens the project's branches (the most used first, a filter, the suggested one marked), with the Oracle saying why; changing it changes the name on every later screen; a branch untouched for months, or the same as production, is told in one line and not blocked (owner, 19:15). From this answer come the test and production branches, where a finished change lands (`{cai}`), and how careful the rest is.

**[newer than regras.json]** For a project that does not stay online (a library, a package, a store app), this question becomes **"Como as pessoas recebem uma versão nova?"** (owner, 19:40). Its options are not decided (a proposal was drawn in round 12 and undone when the screens were frozen); the fact that tells such a project apart is not read (`engine-gaps.md` 1.19). Until then, a library gets "Não" (use case UC-05).

### 3. "Quando [você publica|vocês publicam]?" (`quando`)

Shown for "alone" and "team". **Not asked** (`menosSe`) when nothing was ever published and production publishes nothing, nor after "Não, testo no meu computador": then it comes filled in, and "Tudo certo?" shows "Quando você decidir". With a test branch that updates the environment ("Sim" from `{teste}`), the title is **"Quando o que está no teste vai para os clientes?"** ("Do teste para os clientes").

| Option (usual name) | Line | With a test branch | Shown when |
|---|---|---|---|
| "Quando [eu\|alguém] decidir" (sob demanda) | "As mudanças se acumulam. Só [publico quando eu pedir\|publica quando alguém pedir]." | same | always |
| "Quando um conjunto de tarefas fecha" (milestone) | "Fechou a última tarefa do milestone, a versão sai." | — | not with "Sim" from a branch |
| "A cada mudança" (entrega contínua) | "Toda mudança que entra na `{main}` já é publicada." | **"Assim que aprovado"**: "Aprovou no teste, sobe para a `{main}` na hora." | not with "testo no computador" |
| "Em data fixa" (release train) | "No dia marcado sai a versão, com o que estiver pronto." | **"Toda semana"**: "No dia marcado, sobe o que estiver no teste." | always |

| If | Recommends | Because |
|---|---|---|
| publishes on each change, and no tests | when someone decides | "O projeto publica a cada mudança, mas não tem testes." |
| publishes on each change, and tests on the computer | when someone decides | "Porque [você testa\|vocês testam] no computador antes de publicar." |
| publishes on each change | on each change | "É como o projeto já faz." |
| publishes on a fixed date | fixed date | "As últimas versões saíram sempre na {dia}." |
| publishes by milestone, no test branch | milestone | "O projeto já faz assim." |
| otherwise | when someone decides | "Nada vai para os clientes sem [você\|alguém] pedir." |

**The path of a version is not asked** (owner, 14:48): it follows from the answers and is said in one plain line ("Como funciona" draws it):
- one branch: the version is tagged on `{main}`;
- a test branch ("branches de ambiente", for one person and for a team, owner 18:58): what is on `{teste}` goes up to `{main}`, as the project already does (pull request or merge), and the tag is put on `{main}`. With "Não, testo no meu computador", the moment after: "3 mudanças prontas na `develop`", the button "Testar no meu computador" and a quiet "Publicar";
- Git Flow only when the history has `release/` branches (below, `sobe`);
- production updates a test environment and the tag publishes: the version is the tag.

The screen never says backport, back-merge or hotfix (owner, prompt 3).

### 4. "A IA pode fazer o merge sozinha?" (`decide`)

Always asked. For Fork only the first option is shown.

| Option | Line |
|---|---|
| "Não, [quero\|queremos] ver antes" | "A IA mostra a mudança pronta e espera [o seu sim\|o sim de alguém do time]." |
| "Sim, e [me\|nos] chama na dúvida" | "[Se os testes passam\|Depois do pull request aprovado], a IA faz o merge. Na dúvida, pergunta." |
| "Sim, sempre" | "[Se os testes passam\|Depois do pull request aprovado], a IA faz o merge, sem perguntar." |

| If | Recommends | Because |
|---|---|---|
| Fork | see first | "Porque você contribui de fora: quem faz o merge é quem cuida do projeto." |
| no tests | see first | "Porque o projeto não tem testes: só [você confere\|vocês conferem] cada mudança." |
| no test environment, and production goes to the clients | see first | "Porque o que entra na `{main}` já vai para os clientes." |
| few tests | see first | "Porque o projeto tem poucos testes: vale olhar antes." |
| a team, CI on each pull request, tests | in doubt | "Porque há testes, o CI roda em cada pull request e alguém do time aprova." |
| alone, the change lands on a test branch, tests | in doubt | "Porque há testes, e a mudança cai na `{teste}`, que é para testar." |
| otherwise | see first | "Para começar. Dá para soltar mais depois." |

It looks at **the branch where the change lands**, not at `main` (owner, 18:50). **With no tests, every option stays free** (owner, 19:40: "às vezes ela está construindo uma POC e ainda não tem os testes; não quero bloquear"): the recommendation stays "ver antes", with its reason said once. **[newer than regras.json]** Choosing to merge alone with no tests, the Oracle says once "Sem testes, ninguém percebe se algo quebrar. Para uma POC, tudo bem."; the runs do not ask again; if later production starts going to the clients still with no tests, the Oracle warns once (use case UC-38). The sentence was drawn in round 12 and taken out when the screens were frozen.

### 5. The question left over

What the files did not say, asked one at a time, with a recommendation and its reason ("Como rodo os testes da API?", "Achei o pytest na lista do que a API usa."). It comes from the model reading, not from `regras.json`; asked only when there is one.

### 6. "Tudo certo?", and what comes filled in

One short line per choice: the name small, the value in a few words; the whole line opens the same cards as before, and "Pronto" comes back. No paragraphs. Beside the button: "Depois disso eu leio o código a fundo e te aviso." Then "Ativar projeto" (owner, menu prompt 2; 19:15). The lines: the four answers, the technical name of the way of working, the production branch ("Vai para os clientes pela `{main}`", changed with the same control as the test branch), and:

**"Como a `{teste}` chega à `{main}`?"** (`sobe`, "Como sobe"; a team with a test branch, "Sim" or "testamos no computador"):

| Option (usual name) | Line | Recommended when |
|---|---|---|
| "Direto" (branches de ambiente) | "Tudo que está na `{teste}` sobe para a `{main}`." | otherwise: "É o caminho mais simples, e não vi branches `release/` no histórico." |
| "Por uma branch `release/`" (Git Flow) | "A versão nasce numa `release/{prox}`, é testada ali e entra na `{main}`." | "O histórico tem branches `release/`." |

**"Publicar uma versão de teste antes da final?"** (`rc`, release candidate; when the version goes out when someone decides, by milestone or on a date):

| If | Recommends | Because |
|---|---|---|
| on each change | off | "Cada mudança já é publicada." |
| the project already publishes test versions | on | "O projeto já publica versões de teste antes da final." |
| no test environment, and production goes to the clients | on | "Porque não há ambiente de teste, e a `{main}` vai direto para os clientes." |
| otherwise | off | "Para a maioria dos projetos, a versão final basta." |

**"Quem publica a versão?"** (`publicador`; only when the project has automation that runs on a tag): "O {ci}" ("Achei o job que roda quando uma tag é criada.") or "A IA" ("Ela marca a versão e escreve as notas.").

**"Os testes vêm antes ou depois do código?"** (`ordem`): "Antes do código" (test-first, TDD) when the project has end-to-end tests ("O projeto tem testes que o usam como uma pessoa usaria."); otherwise "Depois do código" (code-first), with its reason (no tests: "Assim eles começam a existir"; few: "Assim cada mudança traz os seus"; else "É o mais rápido"). "Sem testes por enquanto" is shown only with no tests.

**"Onde a IA não mexe sem falar com [você|vocês]?"** (`cuidado`; only when sensitive parts were found): the parts found, all marked, each with its folder; the person may add one; none marked is allowed (owner, prompt 3).

**"Quando fica pronta"** (`envio`; alone, with a remote and the repository chosen; in a team the pull request takes the change). "Quando uma mudança fica pronta, para onde ela vai?" (owner, 18:50):

| Option | Line |
|---|---|
| "Fica no meu computador" | "Eu faço o push para o {plataforma} quando quiser." |
| "Vai sozinha para o {plataforma}" | "A IA faz o push para a `{main}` (or `{teste}`) assim que termina." |

| If | Recommends | Because |
|---|---|---|
| no tests | stays | "Porque o projeto não tem testes: vale olhar antes do push." |
| the change lands on a test branch | goes | "Porque ela cai na `{teste}`, que é para testar." |
| production goes to the clients | stays | "Porque o que entra na `{main}` vai direto para os clientes." |
| production publishes nothing (with tests, few included) | goes | "Porque a `{main}` não publica nada sozinha, e há testes." |
| otherwise | stays | "Para começar. Dá para ligar depois." |

With nothing saved at all, the engine's default stays "not pushed" (owner, 14:20; #573, closed): the import recommends and the person confirms.

**The technical name** (`jeitos`, only as learning): Fork; Git Flow (a team, a test branch, `release/` in the history); "branches de ambiente" (GitLab Flow: a test branch that updates an environment, for a team and for one person); "`{teste}` e `{main}`" (a test branch tested on the computer, no `release/`); GitHub Flow (a team with one fixed branch); "direto na `{main}`" (one person, one branch).

The same lines are the project's settings, **"Como funciona"** (owner, 14:58; #608). After a probe each line also says "Conferido pela sonda · {data}", "Ainda não conferido", "A sonda viu diferente" or "A sonda não vê isto" (when a version goes out, how much the AI decides); changing a choice makes it "ainda não conferido" again (round 11; #601).

### 7. The urgent fix, when it is created

Not in the import (owner, 19:15). When a fix is created, one line: "Está quebrado para os clientes agora?" ("Sim, é urgente" / "Pode ir na próxima versão"). Urgent: it starts from the production branch, goes to it, and is brought back to the test branch too; otherwise it is a common change, from the test branch (#588).

## What is never recommended

Checked over every combination by `~/import-mockup/tools/confere-regras.js` (`seguro` in `regras.json`). Result on 2026-12-10, `regras.json` v2: **17 facts, 12 questions (4 with a screen), 51 rules, 6 technical names; 212,064 possible combinations of the facts, 391,709,412 with the answers; no rule unused, no recommendation hidden, nothing that publishes, merges or pushes alone with no tests recommended, at most 4 questions with a screen on any path: OK.**

- With no test at all, or with "Sem testes por enquanto": never **recommend** "A cada mudança" (a version that publishes itself), a merge alone ("na dúvida" or "sempre"), or "Vai sozinha" (the push). Choosing them is allowed (owner, 19:40).
- A common change never lands on the production branch when there is a test branch; the tag never lands on the test branch; an urgent fix always comes back to the test branch (owner, 18:50 and 18:58; use cases UC-03, UC-11). The rules say where the change lands; the engine's part is #588.
- Fork: merging alone is not even shown.
- A rule never calls a model; text from the repository never changes a rule's input.
- Every question always has exactly one recommendation and at least one option shown.

## The ready examples (`regras.json` v2, `exemplos`)

| Example | Screens it asks | What it recommends |
|---|---|---|
| Alone, only `main`, no tests (`meu-site`) | 1, 2, 4 | alone; "Não"; (when I decide); see first; stays on the computer |
| Alone: `develop` to test, `main` to the clients | 1, 2, 4 | alone; "testo no computador"; (when I decide); in doubt; goes to `develop` by itself |
| Team on `main`, with CI | 1, 2, 3, 4 | team; "Não"; when someone decides; in doubt; the CI publishes on the tag |
| Team on `main`, a preview per pull request | 1, 2, 3, 4 | team; one per pull request; on each change; in doubt |
| Team: `stage` to test, `main` in production (`loja-web`) | 1, 2, 3, 4, the one left over | team; "Sim" from `stage`; when someone decides; in doubt; goes up directly; sensitive parts marked |
| Team with Git Flow (`release/` branches) | 1, 2, 4 | team; "testamos no computador"; (when I decide); in doubt; through a `release/` branch; test version on |
| Open source, with a fork | 1, 4 | Fork; see first; tests before |
| Repository with no history | 1, 2, 4 | alone; "Não"; see first |

## What `regras.json` still has to change

From the owner's words newer than the frozen screens, the use cases and the engine read at `746fa6953`:

1. **Recommend, never lock, said once** (19:40): the Oracle's sentence when the person chooses a merge alone with no tests, in `oraculo.json`; and the later warning when production starts going to the clients still with no tests (an engine rule, #595, #607).
2. **A project that does not stay online** (19:40): a fact that tells it apart, and the question "Como as pessoas recebem uma versão nova?" with its options and rules in place of `ambiente`. The options are the owner's to decide (#595, #607).
3. **A `main` that deploys with no version tags** (#605): `versoes` and what reaches the clients are two facts; until then the use cases read such a project as "on each change", as today's engine does since #581.
4. **Proposed by the use cases, not decided**: `revisor` (one author whose pull requests are merged by someone else → "Em time", UC-06); the suite already red → "ver antes" (UC-37, #578); forking not allowed → no Fork card (UC-30).
5. `exemplos`: taken from `assets/casos.json`, so that the map and the mockups show the same cases the documents list.

Open, not changes yet: the Bitbucket rule; the threshold "few = fewer than 10 test files"; production that is a tag (UC-14); "every two weeks" (UC-17); see `intent.md`.
