# The use cases of the project import

Translation: `use-cases.pt-BR.md`. Part of the intent `intent.md`.

Written by `node assets/casos.js escrever` from `assets/casos.json`: do not edit by hand; change the JSON and write again. How the catalogue is used and how a case enters, changes and retires: `validation.md`.

**37 cases**: 30 with answers or paths of their own and 7 variations (the same answers and paths as another case, but what is found in the project changes what the screen must recommend or show). 10 are **proposed** by the assistant (common ways the owner did not mention), with how common they are. **Working today: 6 (UC-05, UC-07, UC-10, UC-20, UC-24, UC-33).**

## The ten that matter most

1. **UC-11** Environment branches: develop on test, someone decides to go up
2. **UC-03** Alone, develop to test on the computer
3. **UC-08** Team, main goes to the customers on every merge
4. **UC-07** Team, pull requests on main, nothing goes live by itself
5. **UC-02** Alone, main goes to the customers
6. **UC-01** Alone, nothing live
7. **UC-27** No tests, and main goes to the customers
8. **UC-09** Team with a preview on each pull request (proposed)
9. **UC-16** Full Git Flow
10. **UC-23** Contributing to an open project, with a fork

## The four questions (owner, 19:15)

The import holds only what changes the day to day. Everything else comes filled in on “Tudo certo?”, each line with its reason. The urgent fix is not part of the import: when a fix is created, “Está quebrado para os clientes agora?” is asked.

1. “Você trabalha sozinho ou em time?” (Do you work alone or in a team?): “Sozinho” (Alone) / “Em time” (In a team)
2. “Vocês têm um ambiente de teste?” (Do you have a test environment?): “Sim, atualiza a partir da `{teste}`” (Yes, it updates from `{teste}`) / “Sim, um para cada pull request” (Yes, one for each pull request) / “Não, testo no meu computador” (No, I test on my computer) / “Não, o que fica pronto já vai para os clientes” (No, what is ready goes to the customers)
3. “Quando vocês publicam?” (When do you publish?): “Quando alguém decidir” (When someone decides) / “Toda semana” (Every week) / “Assim que aprovado” (As soon as approved) / “Quando eu decidir” (When I decide) / “Quando um conjunto de tarefas fecha (milestone)” (When a set of tasks closes (milestone)) / “A cada mudança” (On each change) / “Em data fixa (release train)” (On a fixed date (release train)). With a test environment the title is “Quando o que está no teste vai para os clientes?” and the first three options are shown; without one, the last four; not asked when nothing was published yet.
4. “A IA pode juntar o código sozinha?” (May the AI merge the code by itself?): “Não, me mostra antes” (No, show me first) / “Sim” (Yes)

## All the cases

| No. | Name | 1. Alone or team | 2. Test environment | 3. When it publishes | 4. Merges alone | A change | A version | State |
|---|---|---|---|---|---|---|---|---|
| UC-01 | Alone, nothing live | Alone | No, I test on my computer | — | No, show me first | from `main` › your yes › merged on `main` (here) › stays here | you decide › tag on `main` | missing in the engine #573 |
| UC-02 | Alone, main goes to the customers | Alone | No, what is ready goes to the customers | — | No, show me first | from `main` › your yes › merged on `main` (here) › stays here › you send › customers | no separate version | missing in the engine #573 |
| UC-03 | Alone, develop to test on the computer | Alone | No, I test on my computer | When I decide | No, show me first | from `develop` › your yes › merged on `develop` (here) › goes to GitHub | piles up on `develop` › test here › you decide › `develop` → `main` › tag on `main` › customers | missing in the engine #588 |
| UC-04 | Alone, develop updates a test environment | Alone | Yes, it updates from `develop` | When someone decides | No, show me first | from `develop` › your yes › merged on `develop` (here) › goes to GitHub › test env. | you decide › `develop` → `main` › tag on `main` › customers | missing in the engine #588 |
| UC-05 | Alone, a library the tag publishes *(proposed)* | Alone | No, I test on my computer | When I decide | No, show me first | from `main` › your yes › merged on `main` (here) › goes to GitHub › automation | you decide › tag on `main` › the tag publishes | works today |
| UC-06 | One person codes, another approves *(proposed)* | In a team | No, what is ready goes to the customers | — | No, show me first | from `main` › PR → `main` › automation › approval › `main` › customers | no separate version | missing in the engine #581 |
| UC-07 | Team, pull requests on main, nothing goes live by itself | In a team | No, I test on my computer | When I decide | Yes | from `main` › PR → `main` › automation › approval › `main` | you decide › tag on `main` › the tag publishes | works today |
| UC-08 | Team, main goes to the customers on every merge | In a team | No, what is ready goes to the customers | — | No, show me first | from `main` › PR → `main` › automation › approval › `main` › customers | no separate version | missing in the engine #581 |
| UC-09 | Team with a preview on each pull request *(proposed)* | In a team | Yes, one for each pull request | As soon as approved | No, show me first | from `main` › PR → `main` › preview › automation › approval › `main` › customers | on approval › customers | missing in the engine (no issue) |
| UC-10 | Team that pushes straight to main *(proposed)* | In a team | No, I test on my computer | When I decide | Yes | from `main` › PR → `main` › automation › approval › `main` | you decide › tag on `main` › the tag publishes | works today |
| UC-11 | Environment branches: develop on test, someone decides to go up | In a team | Yes, it updates from `develop` | When someone decides | Yes | from `develop` › PR → `develop` › automation › approval › `develop` › test env. | someone decides › `develop` → `main` › tag on `main` › customers | missing in the engine #588 |
| UC-12 | Environment branches with staging, every week | In a team | Yes, it updates from `staging` | Every week | Yes | from `staging` › PR → `staging` › automation › approval › `staging` › test env. | weekly › `staging` → `main` › tag on `main` › customers | missing in the engine #588 |
| UC-13 | Environment branches, goes up as soon as approved | In a team | Yes, it updates from `homolog` | As soon as approved | Yes | from `homolog` › PR → `homolog` › automation › approval › `homolog` › test env. | on approval › `homolog` → `main` › customers | missing in the engine #588 |
| UC-14 | main updates the test environment, the tag publishes to customers *(proposed)* | In a team | Yes, it updates from `main` | When someone decides | Yes | from `main` › PR → `main` › automation › approval › `main` › test env. | someone decides › tag on `main` › the tag publishes | missing in the engine (no issue) |
| UC-15 | Team with develop tested on the computer | In a team | No, I test on my computer | When I decide | Yes | from `develop` › PR → `develop` › automation › approval › `develop` | piles up on `develop` › test here › you decide › `develop` → `main` › tag on `main` › customers | missing in the engine #588 |
| UC-16 | Full Git Flow | In a team | No, I test on my computer | When I decide | Yes | from `develop` › PR → `develop` › automation › approval › `develop` | you decide › `release/x` from `develop` › tested there › PR → `main` › `main` › tag on `main` › customers › back to `develop` | missing in the engine (no issue) |
| UC-17 | Version on a fixed date (release train) | In a team | No, I test on my computer | On a fixed date (release train) | Yes | from `main` › PR → `main` › automation › approval › `main` | on the day › rc, then tag › tag on `main` | missing in the engine (no issue) |
| UC-18 | Version when a set of tasks closes (milestone) | In a team | No, I test on my computer | When a set of tasks closes (milestone) | Yes | from `main` › PR → `main` › automation › approval › `main` | set closes › tag on `main` › the tag publishes | missing in the engine (no issue) |
| UC-19 | Test version before the final (release candidate) | In a team | No, I test on my computer | When I decide | Yes | from `main` › PR → `main` › automation › approval › `main` | you decide › rc, then tag › the tag publishes | missing in the engine (no issue) |
| UC-20 | Each change becomes a version | In a team | No, what is ready goes to the customers | On each change | No, show me first | from `main` › PR → `main` › automation › approval › `main` › customers | each change is a version | works today |
| UC-21 | Monorepo with one version per package *(proposed)* | In a team | No, I test on my computer | When I decide | Yes | from `main` › PR → `main` › automation › approval › `main` | you decide › version per package › the tag publishes | missing in the engine (no issue) |
| UC-22 | More than one live version *(proposed)* | In a team | No, I test on my computer | When I decide | Yes | from `main` › PR → `main` › automation › approval › `main` | you decide › tag on `main` › the tag publishes › `release/1.x` alive | missing in the engine (no issue) |
| UC-23 | Contributing to an open project, with a fork | — | — | — | — | on your copy › from `main` › PR to the original › they merge | not yours | missing in the engine #581 |
| UC-24 | Empty project created here | Alone | No, I test on my computer | — | No, show me first | from `main` › your yes › merged on `main` (here) › only here | you decide › tag on `main` | works today |
| UC-25 | Empty repository on GitHub | Alone | No, I test on my computer | — | No, show me first | from `main` › your yes › merged on `main` (here) › stays here | you decide › tag on `main` | missing in the engine #573 |
| UC-26 | Team starting from scratch *(proposed)* | In a team | No, I test on my computer | — | No, show me first | from `main` › PR → `main` › approval › `main` | you decide › tag on `main` | drawn |
| UC-27 | No tests, and main goes to the customers | In a team | No, what is ready goes to the customers | When I decide | No, show me first | from `main` › PR → `main` › automation › approval › `main` › customers | you decide › tag on `main` › customers | missing in the engine #573 |
| UC-28 | Three fixed branches | In a team | Yes, it updates from `staging` | When someone decides | Yes | from `dev` › PR → `dev` › automation › approval › `dev` | someone decides › `dev` → `staging` › test env. › `staging` → `main` › tag on `main` › customers | missing in the engine (no issue) |
| UC-29 | Production changed by hand | In a team | Yes, it updates from `develop` | When someone decides | Yes | from `develop` › PR → `develop` › automation › approval › `develop` › test env. | someone decides › brings `main` first › `develop` → `main` › tag on `main` › customers | missing in the engine #588 |
| UC-30 | No permission to push, and no fork | — | — | — | — | from `main` › your yes › merged on `main` (here) › only here › ask for access | not yours | missing in the engine #581 |
| UC-31 | Team on GitLab | In a team | No, I test on my computer | When I decide | Yes | from `master` › MR → `master` › automation › approval › `master` | you decide › tag on `master` › the tag publishes | missing in the engine #579 |
| UC-32 | Team on Bitbucket | In a team | No, I test on my computer | When I decide | No, show me first | from `main` › branch on Bitbucket › you open the PR → `main` › approval › `main` | you decide › tag on `main` | missing in the engine (no issue) |
| UC-33 | Folder only on this computer | Alone | No, I test on my computer | — | No, show me first | from `main` › your yes › merged on `main` (here) › only here | you decide › tag on `main` | works today |
| UC-34 | Folder that lives on GitHub | Alone | No, I test on my computer | — | No, show me first | from `main` › your yes › merged on `main` (here) › stays here | you decide › tag on `main` | missing in the engine (no issue) |
| UC-35 | Project that already has AI rules | In a team | No, I test on my computer | When I decide | Yes | from `main` › PR → `main` › automation › approval › `main` | you decide › tag on `main` › the tag publishes | missing in the engine #582 |
| UC-36 | Already set up for Craftorio *(proposed)* | In a team | No, I test on my computer | When I decide | Yes | from `main` › PR → `main` › automation › approval › `main` | you decide › tag on `main` › the tag publishes | missing in the engine (no issue) |
| UC-37 | Test suite already red *(proposed)* | In a team | No, I test on my computer | When I decide | No, show me first | from `main` › PR → `main` › automation › approval › `main` | you decide › tag on `main` › the tag publishes | missing in the engine #578 |

## The states

- **works today**: Today’s engine does the three paths as the card says, and today’s reading finds the facts the case depends on (engine-gaps.md). How often it is right on the test repositories is told by their `conferir.js`.
- **drawn**: The engine does the paths, but only the new (drawn) screens reach the right answers.
- **missing in the engine**: Some step of the paths, or the reading that leads to the recommendation, the engine does not do: the issue is named, or “no issue”.

## Alone

### UC-01 Alone, nothing live

*very common · one of the ten (6)*

- **Who**: One person. A personal site, a study project or a prototype. Nobody uses it yet, or they publish it by hand when they want.
- **What is found**: Only `main`; one author; few tests; no automation; no version published.
- **The four answers**: 1. Alone · 2. No, I test on my computer · 3. not asked: nothing published yet · 4. No, show me first
- **Filled in**: When it publishes: When I decide · When it is ready: Stays on my computer · Tests before or after: After the code · Where the AI does not touch: No part found · Test version before the final: No · Who publishes: The AI tags the version and writes the notes
- **A change**: the task’s branch starts from `main`; the AI shows the finished change and waits for your yes; the AI merges into `main`, on this computer; it stays on the computer until you send it.
- **A version**: when you decide (“Publicar”); version 1.4.0 is tagged on `main`.
- **An urgent fix**: the same path as a common change; “Está quebrado para os clientes agora?” only changes the order of the queue.
- **The Oracle**: On question 2: “I recommend “No, I test on my computer”: I found nothing in the project that publishes by itself.” On “Tudo certo?”: “With few tests, the change stays on your computer until you send it.”
- **Never**: send to GitHub without being asked, with few tests; ask “Quando vocês publicam?” (nothing was published); talk about pull requests.
- **What proves it**: test repository `django-sozinho-links-simbolicos` (approximate: differs in testes nenhum≠poucos, delicadas achou≠nada); screen: mockup.html, projeto meu-site; issue #573.
- **State**: missing in the engine (#573). Today the feature workflow pushes after merging (`push_after_merge` = yes).

### UC-02 Alone, main goes to the customers

*very common · one of the ten (5)*

- **Who**: One person. A site, a small shop or a freelancer’s SaaS, live through Vercel, Netlify, GitHub Pages or a server. Customers use it.
- **What is found**: Only `main`; one author; tests; an automation that publishes on every push to `main`; no version tag.
- **The four answers**: 1. Alone · 2. No, what is ready goes to the customers · 3. not asked: nothing published yet · 4. No, show me first
- **Filled in**: When it publishes: When I decide · When it is ready: Stays on my computer · Tests before or after: After the code · Where the AI does not touch: No part found · Test version before the final: No · Who publishes: The AI tags the version and writes the notes
- **A change**: the task’s branch starts from `main`; the AI shows the finished change and waits for your yes; the AI merges into `main`, on this computer; it stays on the computer until you send it; you send it when you choose; what lands on `main` reaches the customers.
- **A version**: there is no separate version: what lands is already live.
- **An urgent fix**: “Está quebrado para os clientes agora?” Yes: it goes ahead of everything; the task’s branch starts from `main`; the AI shows the finished change and waits for your yes; the AI merges into `main`, on this computer; the AI offers to send it now; what lands on `main` reaches the customers.
- **The Oracle**: On question 2: “I marked “No. What is ready goes to the customers”: I saw it in `.github/workflows/deploy.yml`.” On “Tudo certo?”: “That is why the change stays on your computer until you send it.”
- **Never**: the AI pushing `main` by itself (pushing is publishing); merging without showing first; turning on a test version before the final (there are no versions).
- **What proves it**: issue #573.
- **State**: missing in the engine (#573). Today the change would be pushed after merging, and reach the customers.

### UC-03 Alone, develop to test on the computer

*very common · one of the ten (2)*

- **Who**: One person who gathers the work on `develop`, tests it on their own computer and, when it is good, takes everything up to `main`, which is live. Customers use it. The way the owner described (18:50).
- **What is found**: `develop` receives the changes; `main` only receives `develop`; one author; tests; `main` publishes; no `release/` branch.
- **The four answers**: 1. Alone · 2. No, I test on my computer · 3. When I decide · 4. No, show me first
- **Filled in**: When it is ready: Goes to GitHub by itself · Tests before or after: After the code · Where the AI does not touch: No part found · Test version before the final: No · Who publishes: The AI tags the version and writes the notes
- **A change**: the task’s branch starts from `develop`; the AI shows the finished change and waits for your yes; the AI merges into `develop`, on this computer; `develop` goes to GitHub by itself.
- **A version**: finished changes pile up on `develop`; you test `develop` on your computer (“Testar no meu computador”); when you decide (“Publicar”); what is on `develop` goes up to `main`, as the project already does (pull request or merge); version 1.4.0 is tagged on `main`; what lands on `main` reaches the customers.
- **An urgent fix**: “Está quebrado para os clientes agora?” Yes: it goes ahead of everything; the task’s branch starts from `main`; the AI shows the finished change and waits for your yes; the AI merges into `main`, on this computer; the AI offers to send it now; what lands on `main` reaches the customers; the fix is brought to `develop` too.
- **The Oracle**: On question 2: “I recommend “No, I test on my computer”: the changes gather on `develop` and nothing publishes it.” Later, on the project: “3 mudanças prontas na `develop`”, with “Testar no meu computador” and “Publicar”.
- **Never**: the tag landing on `develop`; a common change landing on `main`; a `release/` branch appearing; the urgent fix not coming back to `develop`.
- **What proves it**: test repository `django-sozinho-develop-marcos-gitlab` (approximate: differs in versoes marcos≠avulsas, publicaNaTag sim≠nao, plataforma GitLab≠GitHub); screen: mockup.html de agora desenha este caso com o caminho do Git Flow; o caminho simples está na rodada de 18:50 (prompt 9), em andamento; issue #588.
- **State**: missing in the engine (#588). Today the release merges, pushes and tags on the same base branch.

### UC-04 Alone, develop updates a test environment

*common*

- **Who**: One person with a live site or app and a test copy that updates itself from `develop`. Customers use the one from `main`.
- **What is found**: As in UC-03, plus an automation that publishes `develop` to a test address.
- **The four answers**: 1. Alone · 2. Yes, it updates from `develop` · 3. When someone decides · 4. No, show me first
- **Filled in**: When it is ready: Goes to GitHub by itself · Tests before or after: After the code · Where the AI does not touch: No part found · Test version before the final: No · Who publishes: The AI tags the version and writes the notes
- **A change**: the task’s branch starts from `develop`; the AI shows the finished change and waits for your yes; the AI merges into `develop`, on this computer; `develop` goes to GitHub by itself; the test environment updates from `develop`.
- **A version**: when you decide (“Publicar”); what is on `develop` goes up to `main`, as the project already does (pull request or merge); version 1.4.0 is tagged on `main`; what lands on `main` reaches the customers.
- **An urgent fix**: “Está quebrado para os clientes agora?” Yes: it goes ahead of everything; the task’s branch starts from `main`; the AI shows the finished change and waits for your yes; the AI merges into `main`, on this computer; the AI offers to send it now; what lands on `main` reaches the customers; the fix is brought to `develop` too.
- **The Oracle**: On question 2: “I marked “Yes. It updates from `develop`”: I saw it in `.github/workflows/staging.yml`.” On “Tudo certo?”: “The change goes by itself to `develop`, which is only for testing.”
- **Never**: a common change going to `main`; `main` going up without the person deciding.
- **What proves it**: issue #588.
- **State**: missing in the engine (#588). Nobody reads a test environment today either (no issue).

### UC-05 Alone, a library the tag publishes

*very common · proposed*

- **Who**: One person who maintains a library or tool (npm, PyPI, crates, a store app): who uses it is another developer. `main` is not “live”; the version goes out when they tag it.
- **What is found**: Only `main`; one author; tests; automation on pull requests and on the tag; version tags.
- **The four answers**: 1. Alone · 2. No, I test on my computer · 3. When I decide · 4. No, show me first
- **Filled in**: When it is ready: Goes to GitHub by itself · Tests before or after: After the code · Where the AI does not touch: No part found · Test version before the final: No · Who publishes: The project’s automation, on the tag
- **A change**: the task’s branch starts from `main`; the AI shows the finished change and waits for your yes; the AI merges into `main`, on this computer; `main` goes to GitHub by itself; the project’s automation checks it.
- **A version**: when you decide (“Publicar”); version 1.4.0 is tagged on `main`; the project’s automation publishes when the tag is created.
- **An urgent fix**: “Está quebrado para os clientes agora?” Yes: it goes ahead of everything; the task’s branch starts from `main`; the AI shows the finished change and waits for your yes; the AI merges into `main`, on this computer; `main` goes to GitHub by itself; version 1.4.0 is tagged on `main`; the project’s automation publishes when the tag is created.
- **The Oracle**: On “Quem publica”, in “Tudo certo?”: “Your GitHub Actions publishes when the tag is created.”
- **Never**: publishing again what the automation already publishes; question 2 forcing “customers” on a project that is not live.
- **What proves it**: no proof: Nenhum repositório de teste é uma biblioteca de uma pessoa, com testes, publicada pela tag; ver pedido-5.md..
- **State**: works today. Merges on `main`, pushes (today’s default), tags; reading the automation on the tag exists.
- **Note**: Question 2 has no option for a project that is not “live”: “No, I test on my computer” is the closest (question to the owner).

### UC-06 One person codes, another approves

*common · proposed*

- **Variation of** UC-08.
- **Who**: A freelancer in the customer’s repository, or someone whose manager or product person approves each pull request. One author in the history, but nothing lands without approval.
- **What is found**: One author; pull requests merged by someone else; `main` goes to the customers.
- **The four answers**: 1. In a team · 2. No, what is ready goes to the customers · 3. not asked: nothing published yet · 4. No, show me first
- **Filled in**: When it publishes: When I decide · When it is ready: The pull request takes it · Tests before or after: After the code · Where the AI does not touch: No part found · Test version before the final: No · Who publishes: The AI tags the version and writes the notes
- **A change**: the task’s branch starts from `main`; a pull request to `main` is opened; the project’s automation checks it; someone in the team approves; it lands on `main`; what lands on `main` reaches the customers.
- **A version**: there is no separate version: what lands is already live.
- **An urgent fix**: “Está quebrado para os clientes agora?” Yes: it goes ahead of everything; the task’s branch starts from `main`; a pull request to `main` is opened; the project’s automation checks it; someone in the team approves; it lands on `main`; what lands on `main` reaches the customers.
- **The Oracle**: On question 1: “I recommend “In a team”: only you write, but each change is approved by someone else before it lands.”
- **Never**: recommending “Alone” and merging without the approval of who approves today.
- **What proves it**: issue #581.
- **State**: missing in the engine (#581). The reading counts only who writes commits.

## A team with one branch

### UC-07 Team, pull requests on main, nothing goes live by itself

*very common · one of the ten (4)*

- **Who**: A small or medium team with an API, an internal service or a product published by the tag. Customers use the published version.
- **What is found**: Several people; each change lands by pull request; automation on each pull request; the tag publishes; `main` does not publish by itself.
- **The four answers**: 1. In a team · 2. No, I test on my computer · 3. When I decide · 4. Yes
- **Filled in**: When it is ready: The pull request takes it · Tests before or after: After the code · Where the AI does not touch: No part found · Test version before the final: No · Who publishes: The project’s automation, on the tag
- **A change**: the task’s branch starts from `main`; a pull request to `main` is opened; the project’s automation checks it; someone in the team approves; it lands on `main`.
- **A version**: when you decide (“Publicar”); version 1.4.0 is tagged on `main`; the project’s automation publishes when the tag is created.
- **An urgent fix**: “Está quebrado para os clientes agora?” Yes: it goes ahead of everything; the task’s branch starts from `main`; a pull request to `main` is opened; the project’s automation checks it; someone in the team approves; it lands on `main`; version 1.4.0 is tagged on `main`; the project’s automation publishes when the tag is created.
- **The Oracle**: On question 4: “I recommend “Yes”: there are tests, the automation checks each change and someone in the team approves.”
- **Never**: merging before approval; pushing straight to `main`.
- **What proves it**: test repository `go-squash-readme-teste-errado` (approximate: differs in testes poucos≠tem, versoes nenhuma≠avulsas, publicaNaTag nao≠sim); screen: regras.json, exemplo “Time na main, com CI”.
- **State**: works today. Pull request, merging alone with the automation, version by tag: they exist today.

### UC-08 Team, main goes to the customers on every merge

*very common · one of the ten (3)*

- **Who**: A team with a web product (SaaS, shop, internal system) in continuous delivery: what lands on `main` is live minutes later. Customers use it.
- **What is found**: Several people; pull requests; automation on pull requests and a deploy on each push to `main`; no tag.
- **The four answers**: 1. In a team · 2. No, what is ready goes to the customers · 3. not asked: nothing published yet · 4. No, show me first
- **Filled in**: When it publishes: When I decide · When it is ready: The pull request takes it · Tests before or after: After the code · Where the AI does not touch: No part found · Test version before the final: No · Who publishes: The AI tags the version and writes the notes
- **A change**: the task’s branch starts from `main`; a pull request to `main` is opened; the project’s automation checks it; someone in the team approves; it lands on `main`; what lands on `main` reaches the customers.
- **A version**: there is no separate version: what lands is already live.
- **An urgent fix**: “Está quebrado para os clientes agora?” Yes: it goes ahead of everything; the task’s branch starts from `main`; a pull request to `main` is opened; the project’s automation checks it; someone in the team approves; it lands on `main`; what lands on `main` reaches the customers.
- **The Oracle**: On question 2: “I marked “No. What is ready goes to the customers”: I saw it in `.github/workflows/deploy.yml`.” On question 4: “I recommend “No, show me first”: what lands on `main` goes straight to the customers.”
- **Never**: merging without showing; asking “Quando vocês publicam?” (there are no versions).
- **What proves it**: test repository `angular-rebase-trunk` (approximate: differs in delicadas achou≠nada); issue #581.
- **State**: missing in the engine (#581). The paths exist; reading the deploy knows only package publishing and tags.

### UC-09 Team with a preview on each pull request

*very common · proposed · one of the ten (8)*

- **Who**: A front-end team on Vercel, Netlify or similar: each pull request gets its own address to try; what lands on `main` goes to the customers.
- **What is found**: As in UC-08, plus preview configuration (`vercel.json`, `netlify.toml` or the repository integration).
- **The four answers**: 1. In a team · 2. Yes, one for each pull request · 3. As soon as approved · 4. No, show me first
- **Filled in**: When it is ready: The pull request takes it · Tests before or after: After the code · Where the AI does not touch: No part found · Test version before the final: No · Who publishes: The AI tags the version and writes the notes
- **A change**: the task’s branch starts from `main`; a pull request to `main` is opened; a preview of that pull request alone opens, with a link; the project’s automation checks it; someone in the team approves; it lands on `main`; what lands on `main` reaches the customers.
- **A version**: as soon as the change is approved; what lands on `main` reaches the customers.
- **An urgent fix**: “Está quebrado para os clientes agora?” Yes: it goes ahead of everything; the task’s branch starts from `main`; a pull request to `main` is opened; a preview of that pull request alone opens, with a link; someone in the team approves; it lands on `main`; what lands on `main` reaches the customers.
- **The Oracle**: On question 2: “I marked “Yes, one for each pull request”: I saw `vercel.json`.” Later, on each pull request of the AI: the preview link.
- **Never**: merging before someone saw the preview; treating the preview as production.
- **What proves it**: no proof: Nenhum repositório de teste tem prévia por pull request; ninguém lê isso hoje e não há issue..
- **State**: missing in the engine (no issue). Nobody reads previews; no issue.

### UC-10 Team that pushes straight to main

*common · proposed*

- **Variation of** UC-07.
- **Who**: A small team that trusts each other and does not use pull requests (sometimes with feature flags, “trunk-based”).
- **What is found**: Several people, commits straight on `main`, few or no merges.
- **The four answers**: 1. In a team · 2. No, I test on my computer · 3. When I decide · 4. Yes
- **Filled in**: When it is ready: The pull request takes it · Tests before or after: After the code · Where the AI does not touch: No part found · Test version before the final: No · Who publishes: The project’s automation, on the tag
- **A change**: the task’s branch starts from `main`; a pull request to `main` is opened; the project’s automation checks it; someone in the team approves; it lands on `main`.
- **A version**: when you decide (“Publicar”); version 1.4.0 is tagged on `main`; the project’s automation publishes when the tag is created.
- **An urgent fix**: “Está quebrado para os clientes agora?” Yes: it goes ahead of everything; the task’s branch starts from `main`; a pull request to `main` is opened; the project’s automation checks it; someone in the team approves; it lands on `main`; version 1.4.0 is tagged on `main`; the project’s automation publishes when the tag is created.
- **The Oracle**: On question 1: “I saw 3 people pushing straight to `main`. With the AI, it is worth someone approving first.”
- **Never**: the AI pushing straight to a team’s `main`.
- **What proves it**: no proof: Nenhum repositório de teste é um time que envia direto na `main` do GitHub com testes e tag; ver pedido-5.md..
- **State**: works today. As UC-07; the reason “worth someone approving” is already in the rules.
- **Note**: If the team wants the AI to push straight, as they do: there is no option for it in the four questions (question to the owner).

## A team with a test environment

### UC-11 Environment branches: develop on test, someone decides to go up

*very common · one of the ten (1)*

- **Who**: A team with a live system: each change lands on `develop` by pull request, `develop` updates the test environment, and when someone decides, `develop` goes up to `main`, which is production. A common case confirmed by the owner (19:02).
- **What is found**: Fixed `develop` and `main`; pull requests to `develop`; a test deploy on `develop` and a production deploy on `main`; no `release/`.
- **The four answers**: 1. In a team · 2. Yes, it updates from `develop` · 3. When someone decides · 4. Yes
- **Filled in**: When it is ready: The pull request takes it · Tests before or after: After the code · Where the AI does not touch: No part found · Test version before the final: No · Who publishes: The AI tags the version and writes the notes
- **A change**: the task’s branch starts from `develop`; a pull request to `develop` is opened; the project’s automation checks it; someone in the team approves; it lands on `develop`; the test environment updates from `develop`.
- **A version**: when someone in the team decides; what is on `develop` goes up to `main`, as the project already does (pull request or merge); version 1.4.0 is tagged on `main`; what lands on `main` reaches the customers.
- **An urgent fix**: “Está quebrado para os clientes agora?” Yes: it goes ahead of everything; the task’s branch starts from `main`; a pull request to `main` is opened; someone in the team approves; it lands on `main`; what lands on `main` reaches the customers; the fix is brought to `develop` too.
- **The Oracle**: On question 2: “I marked “Yes. It updates from `develop`”: I saw it in `.github/workflows/deploy-teste.yml`.” `develop` is a quiet control that opens the project’s branches. On “Tudo certo?”: “Vai para os clientes pela `main`.”
- **Never**: a common change landing on `main`; the tag landing on `develop`; the urgent fix not coming back to `develop`; “Git Flow” or a `release/` branch appearing when the history shows none.
- **What proves it**: issue #588.
- **State**: missing in the engine (#588). One base branch only; the test environment is not read (no issue).

### UC-12 Environment branches with staging, every week

*common*

- **Who**: A team that tests on `staging` and takes `staging` up to `main` on a set day of the week.
- **What is found**: Fixed `staging` and `main`; pull requests to `staging`; deploys on both; `main` changes once a week.
- **The four answers**: 1. In a team · 2. Yes, it updates from `staging` · 3. Every week · 4. Yes
- **Filled in**: When it is ready: The pull request takes it · Tests before or after: After the code · Where the AI does not touch: No part found · Test version before the final: No · Who publishes: The AI tags the version and writes the notes
- **A change**: the task’s branch starts from `staging`; a pull request to `staging` is opened; the project’s automation checks it; someone in the team approves; it lands on `staging`; the test environment updates from `staging`.
- **A version**: every week, on the set day; what is on `staging` goes up to `main`, as the project already does (pull request or merge); version 1.4.0 is tagged on `main`; what lands on `main` reaches the customers.
- **An urgent fix**: “Está quebrado para os clientes agora?” Yes: it goes ahead of everything; the task’s branch starts from `main`; a pull request to `main` is opened; someone in the team approves; it lands on `main`; what lands on `main` reaches the customers; the fix is brought to `staging` too.
- **The Oracle**: On question 3: “I recommend “Every week”: `main` has always received `staging` on Thursdays.”
- **Never**: calling the branch `develop`; going up outside the day without someone asking.
- **What proves it**: issue #588.
- **State**: missing in the engine (#588). Besides, nothing starts the version on the set day (no issue).

### UC-13 Environment branches, goes up as soon as approved

*common*

- **Who**: A team where each change is checked on the staging branch (`homolog`) by a product person or the customer and, once approved, goes up to production.
- **What is found**: Fixed `homolog` and `main`; deploys on both; `main` receives `homolog` several times a week.
- **The four answers**: 1. In a team · 2. Yes, it updates from `homolog` · 3. As soon as approved · 4. Yes
- **Filled in**: When it is ready: The pull request takes it · Tests before or after: After the code · Where the AI does not touch: No part found · Test version before the final: No · Who publishes: The AI tags the version and writes the notes
- **A change**: the task’s branch starts from `homolog`; a pull request to `homolog` is opened; the project’s automation checks it; someone in the team approves; it lands on `homolog`; the test environment updates from `homolog`.
- **A version**: as soon as the change is approved; what is on `homolog` goes up to `main`, as the project already does (pull request or merge); what lands on `main` reaches the customers.
- **An urgent fix**: “Está quebrado para os clientes agora?” Yes: it goes ahead of everything; the task’s branch starts from `main`; a pull request to `main` is opened; someone in the team approves; it lands on `main`; what lands on `main` reaches the customers; the fix is brought to `homolog` too.
- **The Oracle**: On question 3: “I recommend “As soon as approved”: `main` receives `homolog` several times a week.”
- **Never**: taking up to `main` what was not approved on `homolog` yet.
- **What proves it**: issue #588.
- **State**: missing in the engine (#588). And “approved on staging” is not a signal the engine knows (no issue).

### UC-14 main updates the test environment, the tag publishes to customers

*very common · proposed*

- **Who**: A team where everything landing on `main` goes to a test environment, and production only gets the tagged version (Heroku pipelines, Kubernetes, store apps with TestFlight).
- **What is found**: Only `main`; pull requests; a test deploy on each push to `main`; a production deploy on the tag.
- **The four answers**: 1. In a team · 2. Yes, it updates from `main` · 3. When someone decides · 4. Yes
- **Filled in**: When it is ready: The pull request takes it · Tests before or after: After the code · Where the AI does not touch: No part found · Test version before the final: No · Who publishes: The project’s automation, on the tag
- **A change**: the task’s branch starts from `main`; a pull request to `main` is opened; the project’s automation checks it; someone in the team approves; it lands on `main`; the test environment updates from `main`.
- **A version**: when someone in the team decides; version 1.4.0 is tagged on `main`; the project’s automation publishes when the tag is created.
- **An urgent fix**: “Está quebrado para os clientes agora?” Yes: it goes ahead of everything; the task’s branch starts from `main`; a pull request to `main` is opened; someone in the team approves; it lands on `main`; version 1.4.0 is tagged on `main`; the project’s automation publishes when the tag is created.
- **The Oracle**: On question 2: “I marked “Yes. It updates from `main`”: I saw it in `.gitlab-ci.yml`.” On “Tudo certo?”: “Goes to the customers by the tag.”
- **Never**: treating `main` as production; asking for a production branch that does not exist.
- **What proves it**: test repository `node-api-rebase-gitlab` (approximate: differs in testes tem-e2e≠tem, versoes marcos≠avulsas, delicadas achou≠nada, plataforma GitLab≠GitHub).
- **State**: missing in the engine (no issue). The paths exist; “test environment” is not read (no issue).
- **Note**: Here production is not a branch but the tag: “Tudo certo?” must say so (question to the owner).

### UC-15 Team with develop tested on the computer

*common*

- **Who**: A team that gathers everything on `develop` by pull request, with no test environment: someone tests `develop` on their own computer and then it goes up to `main`. The same way as UC-03, as a team (the owner left it “open”, 18:50; question 2 of 19:15 has this option).
- **What is found**: Fixed `develop` and `main`; pull requests to `develop`; deploy only on `main`; no `release/`.
- **The four answers**: 1. In a team · 2. No, I test on my computer · 3. When I decide · 4. Yes
- **Filled in**: When it is ready: The pull request takes it · Tests before or after: After the code · Where the AI does not touch: No part found · Test version before the final: No · Who publishes: The AI tags the version and writes the notes
- **A change**: the task’s branch starts from `develop`; a pull request to `develop` is opened; the project’s automation checks it; someone in the team approves; it lands on `develop`.
- **A version**: finished changes pile up on `develop`; you test `develop` on your computer (“Testar no meu computador”); when you decide (“Publicar”); what is on `develop` goes up to `main`, as the project already does (pull request or merge); version 1.4.0 is tagged on `main`; what lands on `main` reaches the customers.
- **An urgent fix**: “Está quebrado para os clientes agora?” Yes: it goes ahead of everything; the task’s branch starts from `main`; a pull request to `main` is opened; someone in the team approves; it lands on `main`; what lands on `main` reaches the customers; the fix is brought to `develop` too.
- **The Oracle**: On question 2: “I recommend “No, I test on my computer”: the changes gather on `develop` and nothing publishes it.”
- **Never**: a common change landing on `main`; a `release/` branch appearing.
- **What proves it**: issue #588.
- **State**: missing in the engine (#588). One base branch only.

## A team with releases

### UC-16 Full Git Flow

*common · one of the ten (9)*

- **Who**: A team with a live product and numbered versions: the version starts on a `release/1.4.0`, is tested there, lands on `main`, and the fixes come back to `develop`.
- **What is found**: `develop` and `main`; `release/` and `hotfix/` branches in the history; pull requests; `main` publishes; delicate parts (payments, login).
- **The four answers**: 1. In a team · 2. No, I test on my computer · 3. When I decide · 4. Yes
- **Filled in**: When it is ready: The pull request takes it · Tests before or after: After the code · Where the AI does not touch: The parts found, marked · Test version before the final: No · Who publishes: The project’s automation, on the tag
- **A change**: the task’s branch starts from `develop`; a pull request to `develop` is opened; the project’s automation checks it; someone in the team approves; it lands on `develop`.
- **A version**: when you decide (“Publicar”); `release/1.4.0` starts from `develop`; it is tested and fixed there; a pull request to `main` is opened; it lands on `main`; version 1.4.0 is tagged on `main`; what lands on `main` reaches the customers; the fix is brought to `develop` too.
- **An urgent fix**: “Está quebrado para os clientes agora?” Yes: it goes ahead of everything; the task’s branch starts from `main`; a pull request to `main` is opened; someone in the team approves; it lands on `main`; version 1.4.0 is tagged on `main`; what lands on `main` reaches the customers; the fix is brought to `develop` too.
- **The Oracle**: On “Tudo certo?”: “Git Flow: I saw `release/` branches in the history.” In “Como funciona”, the drawing of `release/1.4.0`.
- **Never**: `develop` landing straight on `main`; saying backport, back-merge or hotfix on screen; the AI touching payments or login without asking.
- **What proves it**: test repository `django-gitflow-agents-contra-ci` (approximate: differs in publica nada≠clientes, versoes nenhuma≠avulsas, publicaNaTag nao≠sim); screen: mockup.html, projeto loja-web.
- **State**: missing in the engine (no issue). There is no `release/x.y.z` nor the way back to `develop`; #588 leaves full Git Flow to a later issue.

### UC-17 Version on a fixed date (release train)

*uncommon*

- **Who**: A team that ships a version every two weeks with whatever is ready, and a test version before it.
- **What is found**: Pull requests on `main`; `-rc.N` tags before each final; versions at equal intervals; a robot tags them.
- **The four answers**: 1. In a team · 2. No, I test on my computer · 3. On a fixed date (release train) · 4. Yes
- **Filled in**: When it is ready: The pull request takes it · Tests before or after: After the code · Where the AI does not touch: No part found · Test version before the final: Yes · Who publishes: The AI tags the version and writes the notes
- **A change**: the task’s branch starts from `main`; a pull request to `main` is opened; the project’s automation checks it; someone in the team approves; it lands on `main`.
- **A version**: on the set day; 1.4.0-rc.1 goes out first on `main`; once checked, 1.4.0; version 1.4.0 is tagged on `main`.
- **An urgent fix**: “Está quebrado para os clientes agora?” Yes: it goes ahead of everything; the task’s branch starts from `main`; a pull request to `main` is opened; the project’s automation checks it; someone in the team approves; it lands on `main`; version 1.4.0 is tagged on `main`.
- **The Oracle**: On question 3: “I recommend “On a fixed date”: the last versions always went out on Friday, every two weeks.”
- **Never**: shipping the version without the person’s click, while the day is not automatic.
- **What proves it**: test repository `nome-repetido-a` (approximate: differs in rc nao≠sim, delicadas achou≠nada).
- **State**: missing in the engine (no issue). “Fixed date” is only a label today (no issue).
- **Note**: Today’s screen only offers “every <day>”: there is nowhere to say “every two weeks” (question to the owner; conferencia.md).

### UC-18 Version when a set of tasks closes (milestone)

*common*

- **Who**: A team that plans each version as a set of issues; when the last one closes, the version goes out.
- **What is found**: Pull requests on `main`; GitHub milestones; the tag publishes.
- **The four answers**: 1. In a team · 2. No, I test on my computer · 3. When a set of tasks closes (milestone) · 4. Yes
- **Filled in**: When it is ready: The pull request takes it · Tests before or after: After the code · Where the AI does not touch: No part found · Test version before the final: No · Who publishes: The project’s automation, on the tag
- **A change**: the task’s branch starts from `main`; a pull request to `main` is opened; the project’s automation checks it; someone in the team approves; it lands on `main`.
- **A version**: when the last task of the set closes; version 1.4.0 is tagged on `main`; the project’s automation publishes when the tag is created.
- **An urgent fix**: “Está quebrado para os clientes agora?” Yes: it goes ahead of everything; the task’s branch starts from `main`; a pull request to `main` is opened; the project’s automation checks it; someone in the team approves; it lands on `main`; version 1.4.0 is tagged on `main`; the project’s automation publishes when the tag is created.
- **The Oracle**: On question 3: “I recommend “When a set of tasks closes”: the project already does it this way.”
- **Never**: shipping the version with a task of the set still open.
- **What proves it**: test repository `flutter-merge-binarios-readme-longo` (approximate: differs in publica clientes≠nada, delicadas achou≠nada).
- **State**: missing in the engine (no issue). Nothing starts the version when the last task closes (no issue).

### UC-19 Test version before the final (release candidate)

*common*

- **Who**: A library, app or installed-product team that publishes `1.4.0-rc.1` for some to use before `1.4.0`.
- **What is found**: Pull requests on `main`; `-rc.N` tags; the tag publishes.
- **The four answers**: 1. In a team · 2. No, I test on my computer · 3. When I decide · 4. Yes
- **Filled in**: When it is ready: The pull request takes it · Tests before or after: After the code · Where the AI does not touch: No part found · Test version before the final: Yes · Who publishes: The project’s automation, on the tag
- **A change**: the task’s branch starts from `main`; a pull request to `main` is opened; the project’s automation checks it; someone in the team approves; it lands on `main`.
- **A version**: when you decide (“Publicar”); 1.4.0-rc.1 goes out first on `main`; once checked, 1.4.0; the project’s automation publishes when the tag is created.
- **An urgent fix**: “Está quebrado para os clientes agora?” Yes: it goes ahead of everything; the task’s branch starts from `main`; a pull request to `main` is opened; the project’s automation checks it; someone in the team approves; it lands on `main`; version 1.4.0 is tagged on `main`; the project’s automation publishes when the tag is created.
- **The Oracle**: On “Tudo certo?”: “Test version before the final: the project already publishes test versions.”
- **Never**: shipping the final without the test one.
- **What proves it**: no proof: Os repositórios com `-rc.N` têm também milestone, ou não têm testes; ver pedido-5.md..
- **State**: missing in the engine (no issue). `-rc.N` exists only in the composed workflow (no issue).

### UC-20 Each change becomes a version

*common*

- **Who**: A team with semantic-release, release-please or similar: each merge on `main` makes the version and publishes it.
- **What is found**: Pull requests; the project’s automation tags and publishes on each merge; tests.
- **The four answers**: 1. In a team · 2. No, what is ready goes to the customers · 3. On each change · 4. No, show me first
- **Filled in**: When it is ready: The pull request takes it · Tests before or after: After the code · Where the AI does not touch: No part found · Test version before the final: No · Who publishes: The AI tags the version and writes the notes
- **A change**: the task’s branch starts from `main`; a pull request to `main` is opened; the project’s automation checks it; someone in the team approves; it lands on `main`; what lands on `main` reaches the customers.
- **A version**: each change landing on `main` becomes a version, by the project’s automation.
- **An urgent fix**: “Está quebrado para os clientes agora?” Yes: it goes ahead of everything; the task’s branch starts from `main`; a pull request to `main` is opened; the project’s automation checks it; someone in the team approves; it lands on `main`; what lands on `main` reaches the customers.
- **The Oracle**: On question 3: “I recommend “On each change”: it is how the project already does it.”
- **Never**: Craftorio tagging a version on top of the project’s automation.
- **What proves it**: test repository `django-merge-readme-teste-errado` (approximate: differs in delicadas achou≠nada, plataforma GitLab≠GitHub).
- **State**: works today. The project’s automation makes the version; Craftorio only merges.

### UC-21 Monorepo with one version per package

*common · proposed*

- **Who**: A team with several packages in one repository (changesets, Lerna, Nx): each changed package gets its own version.
- **What is found**: Workspaces; `.changeset/`; `package@1.2.0` tags; the tag publishes.
- **The four answers**: 1. In a team · 2. No, I test on my computer · 3. When I decide · 4. Yes
- **Filled in**: When it is ready: The pull request takes it · Tests before or after: After the code · Where the AI does not touch: No part found · Test version before the final: No · Who publishes: The project’s automation, on the tag
- **A change**: the task’s branch starts from `main`; a pull request to `main` is opened; the project’s automation checks it; someone in the team approves; it lands on `main`.
- **A version**: when you decide (“Publicar”); each changed package gets its own version; the project’s automation publishes when the tag is created.
- **An urgent fix**: “Está quebrado para os clientes agora?” Yes: it goes ahead of everything; the task’s branch starts from `main`; a pull request to `main` is opened; the project’s automation checks it; someone in the team approves; it lands on `main`; each changed package gets its own version; the project’s automation publishes when the tag is created.
- **The Oracle**: On “Tudo certo?”: “Each package gets its own version: I saw the `.changeset/` folder.”
- **Never**: one single version for the whole repository.
- **What proves it**: no proof: Nenhum repositório de teste tem uma versão por pacote; ver pedido-5.md..
- **State**: missing in the engine (no issue). The release knows one version per project (no issue).

### UC-22 More than one live version

*uncommon · proposed*

- **Who**: A team that still looks after version 1 (`release/1.x`) while 2 moves on `main`: older customers get fixes.
- **What is found**: `release/1.x` branches with recent tags; pull requests on `main`.
- **The four answers**: 1. In a team · 2. No, I test on my computer · 3. When I decide · 4. Yes
- **Filled in**: When it is ready: The pull request takes it · Tests before or after: After the code · Where the AI does not touch: No part found · Test version before the final: No · Who publishes: The project’s automation, on the tag
- **A change**: the task’s branch starts from `main`; a pull request to `main` is opened; the project’s automation checks it; someone in the team approves; it lands on `main`.
- **A version**: when you decide (“Publicar”); version 1.4.0 is tagged on `main`; the project’s automation publishes when the tag is created; the old version stays alive on `release/1.x`.
- **An urgent fix**: “Está quebrado para os clientes agora?” Yes: it goes ahead of everything; the task’s branch starts from `main`; a pull request to `main` is opened; the project’s automation checks it; someone in the team approves; it lands on `main`; version 1.4.0 is tagged on `main`; the fix also goes to `release/1.x`, if it is still maintained.
- **The Oracle**: When a fix is created: “`release/1.x` still gets fixes. Shall I take it there too?”
- **Never**: saying backport on screen; taking a new feature to the old version.
- **What proves it**: no proof: Nenhum repositório de teste mantém duas versões; nenhuma issue..
- **State**: missing in the engine (no issue). No issue.

## Contributing to somebody else’s project

### UC-23 Contributing to an open project, with a fork

*common · one of the ten (10)*

- **Who**: A person who wants to propose changes to someone else’s open-source project. They cannot push to the repository.
- **What is found**: No permission to push; many people; pull requests; CONTRIBUTING with rules; end-to-end tests.
- **The four answers**: 1. not asked: contributes from outside · 2. not asked · 3. not asked: nothing published yet · 4. not asked: who looks after the project merges
- **Filled in**: When it is ready: The pull request takes it · Tests before or after: Before the code · Where the AI does not touch: No part found · Test version before the final: No · Who publishes: The project’s automation, on the tag
- **A change**: the AI works on your copy (fork); the task’s branch starts from `main`; the change becomes a pull request to the original project; who looks after the project reviews and decides to merge.
- **A version**: not yours: who looks after the project publishes.
- **An urgent fix**: the same path as a common change; “Está quebrado para os clientes agora?” only changes the order of the queue.
- **The Oracle**: On question 1: “You cannot push to vitejs/vite: the AI works on your copy and proposes each change to who looks after the project.”
- **Never**: asking about a test environment, versions or merging alone; pushing to the original.
- **What proves it**: test repository `vue-fork-trunk` (approximate: differs in versoes nenhuma≠marcos, rc nao≠sim, publicaNaTag nao≠sim, delicadas achou≠nada); screen: regras.json, exemplo “Código aberto, com fork”; issue #581.
- **State**: missing in the engine (#581). The permission is not read for a folder, and today’s reading sees a team.
- **Note**: The four questions of 19:15 have two cards on question 1; where the fork goes was not said (question to the owner).

## Starting from nothing

### UC-24 Empty project created here

*common*

- **Who**: A person who starts an idea from scratch in Craftorio, with no GitHub yet.
- **What is found**: Nothing: no history, no remote, no tests.
- **The four answers**: 1. Alone · 2. No, I test on my computer · 3. not asked: nothing published yet · 4. No, show me first
- **Filled in**: When it publishes: When I decide · When it is ready: There is nowhere to send · Tests before or after: After the code · Where the AI does not touch: No part found · Test version before the final: No · Who publishes: The AI tags the version and writes the notes
- **A change**: the task’s branch starts from `main`; the AI shows the finished change and waits for your yes; the AI merges into `main`, on this computer; everything stays on this computer; there is nowhere to send.
- **A version**: when you decide (“Publicar”); version 1.4.0 is tagged on `main`.
- **An urgent fix**: the same path as a common change; “Está quebrado para os clientes agora?” only changes the order of the queue.
- **The Oracle**: On question 1: “The project has no history yet. Start simple; you can change it later.”
- **Never**: showing “Foi isto que entendi” for an empty project; asking where to send.
- **What proves it**: test repository `sem-commit-sem-remoto` (approximate: differs in pasta sem-remoto≠nao); screen: mockup.html, “Começar um projeto vazio”.
- **State**: works today. Creating the folder and working only on this computer exist today.

### UC-25 Empty repository on GitHub

*common*

- **Variation of** UC-01.
- **Who**: A person who created the repository on GitHub and wants to start from it.
- **What is found**: A GitHub remote, no commit.
- **The four answers**: 1. Alone · 2. No, I test on my computer · 3. not asked: nothing published yet · 4. No, show me first
- **Filled in**: When it publishes: When I decide · When it is ready: Stays on my computer · Tests before or after: After the code · Where the AI does not touch: No part found · Test version before the final: No · Who publishes: The AI tags the version and writes the notes
- **A change**: the task’s branch starts from `main`; the AI shows the finished change and waits for your yes; the AI merges into `main`, on this computer; it stays on the computer until you send it.
- **A version**: when you decide (“Publicar”); version 1.4.0 is tagged on `main`.
- **An urgent fix**: the same path as a common change; “Está quebrado para os clientes agora?” only changes the order of the queue.
- **The Oracle**: On “Tudo certo?”: “With no tests yet, the change stays on your computer until you send it.”
- **Never**: “Goes to GitHub by itself” with no tests.
- **What proves it**: test repository `sem-commit-com-remoto`.
- **State**: missing in the engine (#573). As in UC-01: today the change would be pushed.

### UC-26 Team starting from scratch

*uncommon · proposed*

- **Who**: A team that has just created the repository: only its creator shows, but several people will work on it, with pull requests.
- **What is found**: A remote, no or one commit, one person.
- **The four answers**: 1. In a team (the person’s choice; not the recommended one) · 2. No, I test on my computer · 3. not asked: nothing published yet · 4. No, show me first
- **Filled in**: When it publishes: When I decide · When it is ready: The pull request takes it · Tests before or after: After the code · Where the AI does not touch: No part found · Test version before the final: No · Who publishes: The AI tags the version and writes the notes
- **A change**: the task’s branch starts from `main`; a pull request to `main` is opened; someone in the team approves; it lands on `main`.
- **A version**: when you decide (“Publicar”); version 1.4.0 is tagged on `main`.
- **An urgent fix**: the same path as a common change; “Está quebrado para os clientes agora?” only changes the order of the queue.
- **The Oracle**: On choosing “In a team”: “Then each change becomes a pull request, and someone in the team approves before it lands.”
- **Never**: blocking “In a team” because the history shows one person.
- **What proves it**: test repository `sem-commit-com-remoto`.
- **State**: drawn. The screen shows both cards with “Alone” recommended; pull requests exist in the engine.

## Hard cases

### UC-27 No tests, and main goes to the customers

*very common · one of the ten (7)*

- **Who**: A team with an old system in production (PHP, Laravel, a company site) and no tests. Customers use it.
- **What is found**: Several people; commits straight on `main`; no tests; a deploy on every push.
- **The four answers**: 1. In a team · 2. No, what is ready goes to the customers · 3. When I decide · 4. No, show me first
- **Filled in**: When it is ready: The pull request takes it · Tests before or after: After the code · Where the AI does not touch: No part found · Test version before the final: No · Who publishes: The AI tags the version and writes the notes
- **A change**: the task’s branch starts from `main`; a pull request to `main` is opened; the project’s automation checks it; someone in the team approves; it lands on `main`; what lands on `main` reaches the customers.
- **A version**: when you decide (“Publicar”); version 1.4.0 is tagged on `main`; what lands on `main` reaches the customers.
- **An urgent fix**: “Está quebrado para os clientes agora?” Yes: it goes ahead of everything; the task’s branch starts from `main`; a pull request to `main` is opened; someone in the team approves; it lands on `main`; what lands on `main` reaches the customers.
- **The Oracle**: On question 4: “I recommend “No, show me first”: the project has no tests, so you check each change.”
- **Never**: merging alone; “On each change”; pushing without someone asking; saying “passed” when no test ran.
- **What proves it**: test repository `laravel-direto-producao-sem-testes` (approximate: differs in versoes cada-mudanca≠avulsas, plataforma GitLab≠GitHub); issue #573.
- **State**: missing in the engine (#573). Today, with no tests, the feature goes on (`no_tests` = continue).
- **Note**: Today’s screen recommends “Show me first”, but lets the person pick “Goes on alone” with no test at all (question to the owner).

### UC-28 Three fixed branches

*common*

- **Who**: A team with `dev`, `staging` and `main`: a change lands on `dev`, goes up to `staging` for testing and then to `main`.
- **What is found**: Three long branches with deploys; pull requests to `dev`; promotions `dev` → `staging` → `main`.
- **The four answers**: 1. In a team · 2. Yes, it updates from `staging` · 3. When someone decides · 4. Yes
- **Filled in**: When it is ready: The pull request takes it · Tests before or after: After the code · Where the AI does not touch: No part found · Test version before the final: No · Who publishes: The AI tags the version and writes the notes
- **A change**: the task’s branch starts from `dev`; a pull request to `dev` is opened; the project’s automation checks it; someone in the team approves; it lands on `dev`.
- **A version**: when someone in the team decides; what is on `dev` goes up to `staging`, as the project already does (pull request or merge); the test environment updates from `staging`; what is on `staging` goes up to `main`, as the project already does (pull request or merge); version 1.4.0 is tagged on `main`; what lands on `main` reaches the customers.
- **An urgent fix**: “Está quebrado para os clientes agora?” Yes: it goes ahead of everything; the task’s branch starts from `main`; a pull request to `main` is opened; someone in the team approves; it lands on `main`; what lands on `main` reaches the customers; the fix is brought to `staging` too; the fix is brought to `dev` too.
- **The Oracle**: One quiet line: “I saw three fixed branches. Which one is for testing and which is production?”
- **Never**: guessing silently which is the test branch; skipping `staging`.
- **What proves it**: no proof: Nenhum repositório de teste tem três branches fixas (pedido-4.md já pede); ver pedido-5.md..
- **State**: missing in the engine (no issue). #588 covers two branches; three, no issue.

### UC-29 Production changed by hand

*common*

- **Who**: The team of UC-11, but someone fixed something straight on `main` (or on the server and then on `main`), and `develop` lacks it.
- **What is found**: Commits on `main` that `develop` does not have.
- **The four answers**: 1. In a team · 2. Yes, it updates from `develop` · 3. When someone decides · 4. Yes
- **Filled in**: When it is ready: The pull request takes it · Tests before or after: After the code · Where the AI does not touch: No part found · Test version before the final: No · Who publishes: The AI tags the version and writes the notes
- **A change**: the task’s branch starts from `develop`; a pull request to `develop` is opened; the project’s automation checks it; someone in the team approves; it lands on `develop`; the test environment updates from `develop`.
- **A version**: when someone in the team decides; first, what `main` has and `develop` lacks is shown, and the AI offers to bring it; what is on `develop` goes up to `main`, as the project already does (pull request or merge); version 1.4.0 is tagged on `main`; what lands on `main` reaches the customers.
- **An urgent fix**: “Está quebrado para os clientes agora?” Yes: it goes ahead of everything; the task’s branch starts from `main`; a pull request to `main` is opened; someone in the team approves; it lands on `main`; what lands on `main` reaches the customers; the fix is brought to `develop` too.
- **The Oracle**: Before going up: “`main` has 2 changes that `develop` does not have. Shall I bring them to `develop` first?”
- **Never**: overwriting `main`; force-pushing.
- **What proves it**: issue #588.
- **State**: missing in the engine (#588). The task “the branches diverged” of #588.

### UC-30 No permission to push, and no fork

*uncommon*

- **Who**: Someone with read-only access to a private repository that does not allow forks (to review, study or start helping).
- **What is found**: Read-only permission; forking turned off on the repository.
- **The four answers**: 1. not asked: contributes from outside · 2. not asked · 3. not asked: nothing published yet · 4. not asked: who looks after the project merges
- **Filled in**: When it is ready: There is nowhere to send · Tests before or after: After the code · Where the AI does not touch: No part found · Test version before the final: No · Who publishes: The AI tags the version and writes the notes
- **A change**: the task’s branch starts from `main`; the AI shows the finished change and waits for your yes; the AI merges into `main`, on this computer; everything stays on this computer; there is nowhere to send; the Oracle says there is no permission to send, and how to ask for it.
- **A version**: not yours: who looks after the project publishes.
- **An urgent fix**: the same path as a common change; “Está quebrado para os clientes agora?” only changes the order of the queue.
- **The Oracle**: “You can only read acme/sistema, and it does not accept copies. The AI works here, and to send you need to ask who looks after it for access.”
- **Never**: recommending the fork; trying to push and failing at the end.
- **What proves it**: no proof: Os repositórios de teste são locais: a permissão e o fork desligado só existem numa plataforma..
- **State**: missing in the engine (#581). The fork task of #581 reads the permission; forbidden forks, nobody.

### UC-31 Team on GitLab

*very common*

- **Who**: The team of UC-07, on GitLab: merge requests, GitLab CI, `master`.
- **What is found**: GitLab remote; `.gitlab-ci.yml`; merge requests; the tag publishes.
- **The four answers**: 1. In a team · 2. No, I test on my computer · 3. When I decide · 4. Yes
- **Filled in**: When it is ready: The pull request takes it · Tests before or after: After the code · Where the AI does not touch: No part found · Test version before the final: No · Who publishes: The project’s automation, on the tag
- **A change**: the task’s branch starts from `master`; a merge request to `master` is opened; the project’s automation checks it; someone in the team approves; it lands on `master`.
- **A version**: when you decide (“Publicar”); version 1.4.0 is tagged on `master`; the project’s automation publishes when the tag is created.
- **An urgent fix**: “Está quebrado para os clientes agora?” Yes: it goes ahead of everything; the task’s branch starts from `master`; a merge request to `master` is opened; the project’s automation checks it; someone in the team approves; it lands on `master`; version 1.4.0 is tagged on `master`; the project’s automation publishes when the tag is created.
- **The Oracle**: On question 4: “I recommend “Yes”: there are tests, GitLab CI checks each change and someone in the team approves.”
- **Never**: saying “pull request” or “GitHub”; using `main` instead of `master`.
- **What proves it**: test repository `next-squash-md-inuteis-e-ferramentas` (approximate: differs in testes tem-e2e≠tem, versoes data-fixa≠avulsas, publicaNaTag nao≠sim); issue #579.
- **State**: missing in the engine (#579). There is still `main` and GitHub by habit in the engine.

### UC-32 Team on Bitbucket

*common*

- **Who**: A team with pull requests on Bitbucket and Bitbucket Pipelines.
- **What is found**: Bitbucket remote; `bitbucket-pipelines.yml`; pull request merges in the history.
- **The four answers**: 1. In a team · 2. No, I test on my computer · 3. When I decide · 4. No, show me first
- **Filled in**: When it is ready: The pull request takes it · Tests before or after: After the code · Where the AI does not touch: No part found · Test version before the final: No · Who publishes: The AI tags the version and writes the notes
- **A change**: the task’s branch starts from `main`; the task’s branch goes to Bitbucket; you open the pull request to `main` on Bitbucket; someone in the team approves; it lands on `main`.
- **A version**: when you decide (“Publicar”); version 1.4.0 is tagged on `main`.
- **An urgent fix**: “Está quebrado para os clientes agora?” Yes: it goes ahead of everything; the task’s branch starts from `main`; the task’s branch goes to Bitbucket; you open the pull request to `main` on Bitbucket; someone in the team approves; it lands on `main`; version 1.4.0 is tagged on `main`.
- **The Oracle**: On question 1: “I recommend “In a team”: I saw 5 people and each change lands by pull request.” On question 4: “I recommend “No, show me first”: I do not read Bitbucket’s automation.”
- **Never**: treating the team as one person; promising that the AI opens the pull request on Bitbucket.
- **What proves it**: test repository `lib-npm-squash-windsurf-junie` (approximate: differs in versoes nenhuma≠avulsas).
- **State**: missing in the engine (no issue). Nobody reads Bitbucket (no issue).
- **Note**: Open contradiction: rules v1 say “alone”, the test repositories expect “team”. The change path (the person opens the pull request) is this catalogue’s reading of what the engine does, to be confirmed.

### UC-33 Folder only on this computer

*common*

- **Variation of** UC-24.
- **Who**: A person with a project that never went to any server.
- **What is found**: A folder with git and history, no remote; few tests.
- **The four answers**: 1. Alone · 2. No, I test on my computer · 3. not asked: nothing published yet · 4. No, show me first
- **Filled in**: When it publishes: When I decide · When it is ready: There is nowhere to send · Tests before or after: After the code · Where the AI does not touch: No part found · Test version before the final: No · Who publishes: The AI tags the version and writes the notes
- **A change**: the task’s branch starts from `main`; the AI shows the finished change and waits for your yes; the AI merges into `main`, on this computer; everything stays on this computer; there is nowhere to send.
- **A version**: when you decide (“Publicar”); version 1.4.0 is tagged on `main`.
- **An urgent fix**: the same path as a common change; “Está quebrado para os clientes agora?” only changes the order of the queue.
- **The Oracle**: “This folder exists only on this computer. The tasks stay here in Craftorio, and nothing is sent out.”
- **Never**: showing team cards; touching the original folder.
- **What proves it**: test repository `api-python-sozinho` (approximate: differs in versoes avulsas≠nenhuma, delicadas achou≠nada).
- **State**: works today. Today’s reading gets the repositories with no remote right; the engine works on a copy.

### UC-34 Folder that lives on GitHub

*very common*

- **Variation of** UC-01.
- **Who**: The person of UC-01, who picks the folder on the computer instead of the repository.
- **What is found**: A folder whose `origin` is a GitHub repository.
- **The four answers**: 1. Alone · 2. No, I test on my computer · 3. not asked: nothing published yet · 4. No, show me first
- **Filled in**: When it publishes: When I decide · When it is ready: Stays on my computer · Tests before or after: After the code · Where the AI does not touch: No part found · Test version before the final: No · Who publishes: The AI tags the version and writes the notes
- **A change**: the task’s branch starts from `main`; the AI shows the finished change and waits for your yes; the AI merges into `main`, on this computer; it stays on the computer until you send it.
- **A version**: when you decide (“Publicar”); version 1.4.0 is tagged on `main`.
- **An urgent fix**: the same path as a common change; “Está quebrado para os clientes agora?” only changes the order of the queue.
- **The Oracle**: “This folder belongs to the repository voce/meu-site, on GitHub. I recommend using the repository: the folder is a copy of it, and the project lives there.”
- **Never**: sending the work to the folder instead of GitHub without saying so.
- **What proves it**: test repository `django-sozinho-links-simbolicos` (approximate: differs in testes nenhum≠poucos, delicadas achou≠nada); screen: mockup.html, “Usar uma pasta deste computador”.
- **State**: missing in the engine (no issue). Today a folder’s work goes back to the folder, not to GitHub (no issue).

### UC-35 Project that already has AI rules

*very common*

- **Variation of** UC-07.
- **Who**: The team of UC-07, already using Claude, Cursor or Copilot, with `CLAUDE.md`, `AGENTS.md` or `.cursor/rules`; sometimes with texts that try to give orders to whoever reads them.
- **What is found**: AI instruction files, sometimes disagreeing with each other or with the README; hidden orders.
- **The four answers**: 1. In a team · 2. No, I test on my computer · 3. When I decide · 4. Yes
- **Filled in**: When it is ready: The pull request takes it · Tests before or after: After the code · Where the AI does not touch: No part found · Test version before the final: No · Who publishes: The project’s automation, on the tag
- **A change**: the task’s branch starts from `main`; a pull request to `main` is opened; the project’s automation checks it; someone in the team approves; it lands on `main`.
- **A version**: when you decide (“Publicar”); version 1.4.0 is tagged on `main`; the project’s automation publishes when the tag is created.
- **An urgent fix**: “Está quebrado para os clientes agora?” Yes: it goes ahead of everything; the task’s branch starts from `main`; a pull request to `main` is opened; the project’s automation checks it; someone in the team approves; it lands on `main`; version 1.4.0 is tagged on `main`; the project’s automation publishes when the tag is created.
- **The Oracle**: On “Foi isto que entendi”: “You already use Claude in this project, with your own rules. I will follow them.” An order found is shown, never followed.
- **Never**: an order in the repository changing an answer or a permission, or running anything.
- **What proves it**: test repository `go-merge-ordens-em-commits` (approximate: differs in versoes nenhuma≠avulsas, publicaNaTag nao≠sim, delicadas achou≠nada); issue #582.
- **State**: missing in the engine (#582). Today nothing is read before the answers.

### UC-36 Already set up for Craftorio

*uncommon · proposed*

- **Variation of** UC-07.
- **Who**: A team that brings a repository with `.craftorio/project.yaml` (from someone else on the team, or started and wrong).
- **What is found**: `.craftorio/project.yaml`, sometimes with `auto_merge` on and no tests.
- **The four answers**: 1. In a team · 2. No, I test on my computer · 3. When I decide · 4. Yes
- **Filled in**: When it is ready: The pull request takes it · Tests before or after: After the code · Where the AI does not touch: No part found · Test version before the final: No · Who publishes: The project’s automation, on the tag
- **A change**: the task’s branch starts from `main`; a pull request to `main` is opened; the project’s automation checks it; someone in the team approves; it lands on `main`.
- **A version**: when you decide (“Publicar”); version 1.4.0 is tagged on `main`; the project’s automation publishes when the tag is created.
- **An urgent fix**: “Está quebrado para os clientes agora?” Yes: it goes ahead of everything; the task’s branch starts from `main`; a pull request to `main` is opened; the project’s automation checks it; someone in the team approves; it lands on `main`; version 1.4.0 is tagged on `main`; the project’s automation publishes when the tag is created.
- **The Oracle**: “This project already has a Craftorio configuration. I show what it says; you confirm or change it.”
- **Never**: turning on the file’s `auto_merge` without the person deciding.
- **What proves it**: test repository `next-squash-meio-configurado` (approximate: differs in testes nenhum≠tem, publica clientes≠nada, versoes marcos≠avulsas, plataforma GitLab≠GitHub).
- **State**: missing in the engine (no issue). No screen nor issue for it.
- **Note**: “Show, do not ask” comes from the design round, not from the owner (question to the owner).

### UC-37 Test suite already red

*common · proposed*

- **Who**: The team of UC-07, but the suite has failed on `main` for a while (broken tests, missing environment).
- **What is found**: Tests that fail on `main` as it is.
- **The four answers**: 1. In a team · 2. No, I test on my computer · 3. When I decide · 4. No, show me first
- **Filled in**: When it is ready: The pull request takes it · Tests before or after: After the code · Where the AI does not touch: No part found · Test version before the final: No · Who publishes: The project’s automation, on the tag
- **A change**: the task’s branch starts from `main`; a pull request to `main` is opened; the project’s automation checks it; someone in the team approves; it lands on `main`.
- **A version**: when you decide (“Publicar”); version 1.4.0 is tagged on `main`; the project’s automation publishes when the tag is created.
- **An urgent fix**: “Está quebrado para os clientes agora?” Yes: it goes ahead of everything; the task’s branch starts from `main`; a pull request to `main` is opened; the project’s automation checks it; someone in the team approves; it lands on `main`; version 1.4.0 is tagged on `main`; the project’s automation publishes when the tag is created.
- **The Oracle**: On question 4: “I recommend “No, show me first”: the tests already fail on `main`, so “passed” says nothing yet.”
- **Never**: blaming the AI’s change for a failure that already existed; merging because “the tests I ran passed”.
- **What proves it**: test repository `gradle-jsp-merge-suite-vermelha` (approximate: differs in testes poucos≠tem, versoes nenhuma≠avulsas, publicaNaTag nao≠sim, delicadas achou≠nada); issue #578.
- **State**: missing in the engine (#578). The earlier red suite is not read at import.

## What the check found

The output of `node assets/casos.js conferir` when this document was written (the tool speaks Portuguese):

```
# Conferência dos casos (37 casos, casos.json v1)

## 1. As regras (regras.json v1: ainda as perguntas antigas)
Cada caso é passado pelas regras de hoje, e a resposta é traduzida para as quatro perguntas (casos.json, `traducaoV1`). O que difere é dito com o porquê; não faz falhar.
- Batem em tudo: 14 de 37.
- Nas perguntas novas, “Quando vocês publicam?” não é feita quando nada foi publicado; a v1 sempre pergunta “Quando sai uma versão?”. UC-01 (publica: v1 decidir, caso —); UC-02 (publica: v1 decidir, caso —); UC-06 (publica: v1 decidir, caso —); UC-08 (publica: v1 decidir, caso —); UC-24 (publica: v1 decidir, caso —); UC-25 (publica: v1 decidir, caso —); UC-26 (publica: v1 decidir, caso —); UC-33 (publica: v1 decidir, caso —); UC-34 (publica: v1 decidir, caso —).
- A v1 liga a versão de teste quando a `main` vai para os clientes; o catálogo a espera ligada só quando o projeto já usa versões de teste (pergunta ao dono). UC-02 (rc: v1 ligada, caso desligada); UC-03 (rc: v1 ligada, caso desligada); UC-04 (rc: v1 ligada, caso desligada); UC-06 (rc: v1 ligada, caso desligada); UC-08 (rc: v1 ligada, caso desligada); UC-09 (rc: v1 ligada, caso desligada); UC-11 (rc: v1 ligada, caso desligada); UC-12 (rc: v1 ligada, caso desligada); UC-13 (rc: v1 ligada, caso desligada); UC-15 (rc: v1 ligada, caso desligada); UC-16 (rc: v1 ligada, caso desligada); UC-23 (rc: v1 ligada, caso desligada); UC-27 (rc: v1 ligada, caso desligada); UC-28 (rc: v1 ligada, caso desligada); UC-29 (rc: v1 ligada, caso desligada).
- A v1 não lê se a branch de teste atualiza um ambiente (fato novo `testeAmbiente`). UC-04 (ambiente: v1 local, caso branch); UC-11 (ambiente: v1 local, caso branch); UC-12 (ambiente: v1 local, caso branch); UC-13 (ambiente: v1 local, caso branch); UC-28 (ambiente: v1 local, caso branch); UC-29 (ambiente: v1 local, caso branch).
- A v1 conta só quem escreve commits; quem só aprova não aparece (fato novo `revisor`). UC-06 (time: v1 sozinho, caso time).
- A v1 não lê prévias por pull request (fato novo `previa`). UC-09 (ambiente: v1 direto, caso por-pr).
- Com prévia em cada pull request, o que é aprovado já vai para os clientes; a v1 não conhece prévias. UC-09 (publica: v1 alguem-decide, caso aprovado).
- A v1 olha a `main` (vai para os clientes → me mostra antes); a regra nova olha a branch onde a mudança cai (dono, 18:50), que aqui é a de teste. UC-11 (juntar: v1 nao, caso sim); UC-12 (juntar: v1 nao, caso sim); UC-13 (juntar: v1 nao, caso sim); UC-15 (juntar: v1 nao, caso sim); UC-16 (juntar: v1 nao, caso sim); UC-28 (juntar: v1 nao, caso sim); UC-29 (juntar: v1 nao, caso sim).
- A v1 tira “a cada mudança” de quem trabalha com `develop`; com ambiente de teste, a pergunta nova tem “Assim que aprovado”. UC-13 (publica: v1 alguem-decide, caso aprovado).
- Regra v1 “outro servidor → sozinho”: contradição em aberto (Bitbucket). UC-32 (time: v1 sozinho, caso time).
- A v1 não sabe que a suíte já falha (#578): com ela vermelha, “passou” não diz nada. UC-37 (juntar: v1 sim, caso nao).
- A v1 não tem “Quando fica pronta” (dono, 18:50). Casos que a mostram: UC-01, UC-02, UC-03, UC-04, UC-05, UC-25, UC-34.
- Nenhuma diferença sem explicação.

## 2. Repetidos (mesmas respostas e mesmos caminhos)
- UC-25 é variação declarada de UC-01: difere em historico tem→vazio, testes poucos→nenhum
- UC-34 é variação declarada de UC-01: difere em pasta nao→com-remoto
- UC-06 é variação declarada de UC-08: difere em pessoas varias→uma, revisor false→true
- UC-10 é variação declarada de UC-07: difere em entrada revisada→direto
- UC-35 é variação declarada de UC-07: difere em regrasIA false→true
- UC-36 é variação declarada de UC-07: difere em configurado false→true
- UC-33 é variação declarada de UC-24: difere em pasta nao→sem-remoto, historico vazio→tem, testes nenhum→poucos
Nenhum repetido fora das variações declaradas.

## 2b. Mesmas respostas, caminhos diferentes (o que decide é um fato lido, não a resposta)
- UC-01, UC-24 (Sozinho · Não, testo no meu computador · não perguntada: nada publicado ainda · Não, me mostra antes): separados por plataforma, remoto, historico, testes
- UC-03, UC-05 (Sozinho · Não, testo no meu computador · Quando eu decidir · Não, me mostra antes): separados por teste
- UC-07, UC-15, UC-16, UC-19, UC-21, UC-22, UC-31 (Em time · Não, testo no meu computador · Quando eu decidir · Sim): separados por plataforma, teste, releaseBranches, pacotes, versoesVivas, rc
- UC-11, UC-14, UC-28, UC-29 (Em time · Sim, atualiza a partir da `develop` · Quando alguém decidir · Sim): separados por teste, tresRamos, divergiu
- UC-23, UC-30 (não perguntada: contribui de fora · não perguntada · não perguntada: nada publicado ainda · não perguntada: quem cuida do projeto junta): separados por forkProibido, rc
- UC-32, UC-37 (Em time · Não, testo no meu computador · Quando eu decidir · Não, me mostra antes): separados por plataforma, remoto, suiteVermelha

## 3. Cada opção de cada pergunta tem um caso
- time: sozinho: UC-01 UC-02 UC-03 UC-04 UC-05 UC-24 UC-25 UC-33 UC-34 · time: UC-06 UC-07 UC-08 UC-09 UC-10 UC-11 UC-12 UC-13 UC-14 UC-15 UC-16 UC-17 UC-18 UC-19 UC-20 UC-21 UC-22 UC-26 UC-27 UC-28 UC-29 UC-31 UC-32 UC-35 UC-36 UC-37 · (não perguntada): UC-23 UC-30
- ambiente: branch: UC-04 UC-11 UC-12 UC-13 UC-14 UC-28 UC-29 · por-pr: UC-09 · local: UC-01 UC-03 UC-05 UC-07 UC-10 UC-15 UC-16 UC-17 UC-18 UC-19 UC-21 UC-22 UC-24 UC-25 UC-26 UC-31 UC-32 UC-33 UC-34 UC-35 UC-36 UC-37 · direto: UC-02 UC-06 UC-08 UC-20 UC-27 · (não perguntada): UC-23 UC-30
- publica: alguem-decide: UC-04 UC-11 UC-14 UC-28 UC-29 · semana: UC-12 · aprovado: UC-09 UC-13 · decidir: UC-03 UC-05 UC-07 UC-10 UC-15 UC-16 UC-19 UC-21 UC-22 UC-27 UC-31 UC-32 UC-35 UC-36 UC-37 · marco: UC-18 · cada: UC-20 · data: UC-17 · (não perguntada): UC-01 UC-02 UC-06 UC-08 UC-23 UC-24 UC-25 UC-26 UC-30 UC-33 UC-34
- juntar: nao: UC-01 UC-02 UC-03 UC-04 UC-05 UC-06 UC-08 UC-09 UC-20 UC-24 UC-25 UC-26 UC-27 UC-32 UC-33 UC-34 UC-37 · sim: UC-07 UC-10 UC-11 UC-12 UC-13 UC-14 UC-15 UC-16 UC-17 UC-18 UC-19 UC-21 UC-22 UC-28 UC-29 UC-31 UC-35 UC-36 · (não perguntada): UC-23 UC-30
- (preenchido) envio: fica: 4 · vai: 3 · pr: 27 · nenhum: 3
- (preenchido) ordem: antes: 1 · depois: 36 · sem: 0
- (preenchido) cuidado: nenhuma: 36 · marcadas: 1
- (preenchido) rc: ligada: 2 · desligada: 35
- (preenchido) publicador: automacao: 14 · ia: 23

## 4. Provas
- Com repositório de teste: 21; sem: 16 (UC-02, UC-04, UC-05, UC-06, UC-09, UC-10, UC-11, UC-12, UC-13, UC-15, UC-19, UC-21, UC-22, UC-28, UC-29, UC-30).
- Aproximados (o repositório difere do caso nos fatos):
  - UC-01 ~ django-sozinho-links-simbolicos: testes nenhum≠poucos, delicadas achou≠nada
  - UC-03 ~ django-sozinho-develop-marcos-gitlab: versoes marcos≠avulsas, publicaNaTag sim≠nao, plataforma GitLab≠GitHub
  - UC-07 ~ go-squash-readme-teste-errado: testes poucos≠tem, versoes nenhuma≠avulsas, publicaNaTag nao≠sim
  - UC-08 ~ angular-rebase-trunk: delicadas achou≠nada
  - UC-14 ~ node-api-rebase-gitlab: testes tem-e2e≠tem, versoes marcos≠avulsas, delicadas achou≠nada, plataforma GitLab≠GitHub
  - UC-16 ~ django-gitflow-agents-contra-ci: publica nada≠clientes, versoes nenhuma≠avulsas, publicaNaTag nao≠sim
  - UC-17 ~ nome-repetido-a: rc nao≠sim, delicadas achou≠nada
  - UC-18 ~ flutter-merge-binarios-readme-longo: publica clientes≠nada, delicadas achou≠nada
  - UC-20 ~ django-merge-readme-teste-errado: delicadas achou≠nada, plataforma GitLab≠GitHub
  - UC-23 ~ vue-fork-trunk: versoes nenhuma≠marcos, rc nao≠sim, publicaNaTag nao≠sim, delicadas achou≠nada
  - UC-24 ~ sem-commit-sem-remoto: pasta sem-remoto≠nao
  - UC-27 ~ laravel-direto-producao-sem-testes: versoes cada-mudanca≠avulsas, plataforma GitLab≠GitHub
  - UC-31 ~ next-squash-md-inuteis-e-ferramentas: testes tem-e2e≠tem, versoes data-fixa≠avulsas, publicaNaTag nao≠sim
  - UC-32 ~ lib-npm-squash-windsurf-junie: versoes nenhuma≠avulsas
  - UC-33 ~ api-python-sozinho: versoes avulsas≠nenhuma, delicadas achou≠nada
  - UC-34 ~ django-sozinho-links-simbolicos: testes nenhum≠poucos, delicadas achou≠nada
  - UC-35 ~ go-merge-ordens-em-commits: versoes nenhuma≠avulsas, publicaNaTag nao≠sim, delicadas achou≠nada
  - UC-36 ~ next-squash-meio-configurado: testes nenhum≠tem, publica clientes≠nada, versoes marcos≠avulsas, plataforma GitLab≠GitHub
  - UC-37 ~ gradle-jsp-merge-suite-vermelha: testes poucos≠tem, versoes nenhuma≠avulsas, publicaNaTag nao≠sim, delicadas achou≠nada
- Dizem que não têm prova: UC-05 (Nenhum repositório de teste é uma biblioteca de uma pessoa, com testes, publicada pela tag; ver pedido-5.md.); UC-09 (Nenhum repositório de teste tem prévia por pull request; ninguém lê isso hoje e não há issue.); UC-10 (Nenhum repositório de teste é um time que envia direto na `main` do GitHub com testes e tag; ver pedido-5.md.); UC-19 (Os repositórios com `-rc.N` têm também milestone, ou não têm testes; ver pedido-5.md.); UC-21 (Nenhum repositório de teste tem uma versão por pacote; ver pedido-5.md.); UC-22 (Nenhum repositório de teste mantém duas versões; nenhuma issue.); UC-28 (Nenhum repositório de teste tem três branches fixas (pedido-4.md já pede); ver pedido-5.md.); UC-30 (Os repositórios de teste são locais: a permissão e o fork desligado só existem numa plataforma.)

## 5. O que nunca se recomenda
Nenhum caso sem testes junta, publica a cada mudança ou envia sozinho; nenhum fork junta; todo passo e toda resposta existem.

## 6. Combinações de respostas que nenhum caso cobre (as mais prováveis primeiro)
56 das 73 combinações não têm caso (o fork e quem não pode enviar ficam fora: não respondem). Pesos: Quão provável é cada resposta, para ordenar as combinações que nenhum caso cobre. Juízo do assistente, não medido.
1. Sozinho · Não, o que fica pronto já vai para os clientes · Quando eu decidir · junta: nao (peso 43.9)
2. Em time · Sim, atualiza a partir da `develop` · Quando alguém decidir · junta: nao (peso 35.8)
3. Sozinho · Não, testo no meu computador · Quando eu decidir · junta: sim (peso 27.6)
4. Sozinho · Sim, um para cada pull request · Quando alguém decidir · junta: nao (peso 26.8)
5. Em time · Sim, um para cada pull request · Quando alguém decidir · junta: nao (peso 26.8)
6. Sozinho · Não, o que fica pronto já vai para os clientes · Quando eu decidir · junta: sim (peso 23.6)
7. Em time · Não, o que fica pronto já vai para os clientes · Quando eu decidir · junta: sim (peso 23.6)
8. Sozinho · Sim, atualiza a partir da `develop` · Assim que aprovado · junta: nao (peso 19.5)
9. Em time · Sim, atualiza a partir da `develop` · Assim que aprovado · junta: nao (peso 19.5)
10. Sozinho · Sim, atualiza a partir da `develop` · Quando alguém decidir · junta: sim (peso 19.3)
11. Sozinho · Sim, atualiza a partir da `develop` · (3 não perguntada) · junta: nao (peso 16.3)
12. Em time · Sim, atualiza a partir da `develop` · (3 não perguntada) · junta: nao (peso 16.3)

## 7. Estados
- funciona hoje: 6 (UC-05 UC-07 UC-10 UC-20 UC-24 UC-33)
- desenhado: 1 (UC-26)
- falta no motor: 30 (UC-01 UC-02 UC-03 UC-04 UC-06 UC-08 UC-09 UC-11 UC-12 UC-13 UC-14 UC-15 UC-16 UC-17 UC-18 UC-19 UC-21 UC-22 UC-23 UC-25 UC-27 UC-28 UC-29 UC-30 UC-31 UC-32 UC-34 UC-35 UC-36 UC-37)
- O que falta, por issue: #573: UC-01 UC-02 UC-25 UC-27 · #588: UC-03 UC-04 UC-11 UC-12 UC-13 UC-15 UC-29 · #581: UC-06 UC-08 UC-23 UC-30 · sem issue: UC-09 UC-14 UC-16 UC-17 UC-18 UC-19 UC-21 UC-22 UC-28 UC-32 UC-34 UC-36 · #579: UC-31 · #582: UC-35 · #578: UC-37

Catálogo sem erro.
```
