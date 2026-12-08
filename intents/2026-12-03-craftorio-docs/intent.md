---
item: 2026-12-03-craftorio-docs
issue: "eduardogalbiati/craftorio#302"
doc_stage: plan
status: accepted          # the owner decided and built it on 2026-12-03 (public repository, portal, the documents moved)
author: Claude (Code session), from the owner's request of 2026-12-03
approver: Eduardo Galbiati (product owner)
date: 2026-12-03
translation: intent.pt-BR.md
stage: released        # initiative: study | intent | spec | plan | building | released
stage_guess: false
visibility: public
kind: feature
issues:
  - eduardogalbiati/craftorio#302
  - eduardogalbiati/craftorio#259
  - eduardogalbiati/craftorio#290
  - eduardogalbiati/craftorio#299
  - eduardogalbiati/craftorio#303
  - eduardogalbiati/craftorio#304
  - eduardogalbiati/craftorio#305
  - eduardogalbiati/craftorio#308
prs: []
release: v1.9.0
roadmap: null
state_note: "building: the public, locked-down repository and the portal are live (2026-12-03), the documents moved here; #259 phase 1 (Documents screen and write-doc here), #290 and #299 (runs record and push here) merged on 2026-12-05; #305 (docs/work and the old portal removed from the product repository, 8f61b65b) and #308 (the documents' location in .craftorio/project.yaml, the Documents screen offers to add a missing documents repository) merged on 2026-12-05. Epic #302 closed on 2026-12-06: #303 (runs and sdlc-test read there, 222a641a) and #304 (sdlc-release, local-only documents and the wizard choice, 92fa9791) shipped in v1.9.0. #301 (outside sessions writing documents) taken out of this initiative by the owner on 2026-12-06; follow-up #310 (Craftorio creates a new documents repository once its lockdown is defined). Progress in plan.md."
type: infra
area: [docs, site]
package: none
resolves: []
related: []
---

# Intent: a documentation repository for the SDLC, with a public portal

## Problem

The documents that drive Craftorio's work (intents, specs, plans, studies) are scattered, sit in the wrong repository, and do not say how far each initiative has got.

- **They are in four places.** Nine initiatives live in the product repository's `docs/work/`. Two accepted intents sit on branches that were never pushed: `docs/workflow-schedules` (in a separate worktree) and `docs/project-templates`. Two studies are loose files in the owner's Windows folder: the fix rounds study and the run isolation spike. That folder also holds an older draft of the templates intent. Nobody, human or agent, can list them all from one place.
- **Process material is in the product repository.** `eduardogalbiati/craftorio` is public and is meant to describe the product. The owner does not want intents, plans and studies there, only docs of the product as it is (`docs/features`, `ARCHITECTURE.md`).
- **Some of it must never be public.** The run isolation spike measures how to exfiltrate credentials, a git hooks escape and the file modes of the server token. The fix rounds study quotes the owner's private workspace path. Material like this cannot go to a public repository or a public page, and today nothing marks it.
- **Nothing says what stage an initiative is at.** The per-file `stage:` field (plan, design, build…) names the document, not the initiative. No field says "building" or "released". The plans' `## Progress` tables are mostly empty: write-doc's plan lists every step as pending, although its phase 1 screens shipped. Old items cite issue numbers of the previous repository (`multiagent-orchestrator`), and the newest have no issue at all.
- **The portal is not online any more.** The owner's reader (`site/index.html`, `site/item.html`, `site/assets/reader.js`, assembled by `scripts/site.js`) was published from the old repository at https://eduardogalbiati.github.io/multiagent-orchestrator/. It came along to `eduardogalbiati/craftorio`, where `.github/workflows/pages.yml` runs only when the repository variable `SITE_PAGES` is `on`; GitHub answers 404 for that repository's Pages site, so it is not published there.

Why now: the roadmap runs several initiatives a day, more intents are being written in parallel sessions, and the owner wants a public page that shows what is planned and at which stage.

## Proposed outcome

### Step 1: the repository and a read-only portal (this item)

- **A separate repository, `craftorio-docs`,** holds the SDLC documents. The product repository keeps only docs of the product as it is (`docs/features`, `ARCHITECTURE.md`).
- **Each initiative is a folder with its stages:** `intents/YYYY-MM-DD-<name>/` with `intent.md`, `spec.md`, `plan.md`, `test.md`, `deploy.md`, `maintain.md`, or `study.md` and `milestone.md`, each with its pt-BR translation beside it. The conventions of the product repository (`CONVENTIONS.md`) carry over.
- **The lead file's front matter holds the state:**
  - `stage`: `study`, `intent`, `spec`, `plan`, `building` or `released` (a study has `study.md` in place of `intent.md`);
  - `stage_guess` when the stage was inferred and not confirmed;
  - the linked `issues`, the `prs`, the `release` and the `roadmap` item;
  - `visibility: public | private`.
  
  Per-file document stages move to `doc_stage:`, so `stage` means one thing only.
- **A public portal is generated from it:** a static site on GitHub Pages. It shows each initiative's stages, the roadmap ahead and shipped, and links to its issues, PRs and release, in English and pt-BR.
  - It is the owner's existing reader, moved out of the product repository: `site/` becomes `portal/`, and `scripts/site.js`, `scripts/site-data.js` and `.github/workflows/pages.yml` come along. It was published from the old repository at https://eduardogalbiati.github.io/multiagent-orchestrator/ (PR #601 there, `poc-docs-site`).
  - The move changes only what it reads: `intents/` instead of `docs/work/`, the product's changelog from a checkout of `eduardogalbiati/craftorio`, and the issues of the product repository.
  - Removing the portal from the product repository comes later, not in this step.
- **Only `public` documents are published.** Private ones, such as security findings or internal decisions, never reach the site. Two guards in `scripts/site.js` enforce this:
  - it skips any initiative that is not explicitly public, and asks GitHub only for the public ones' issues;
  - it stops before writing anything when a file it would publish contains a private path or something shaped like a token.
- **Migration by copy.** The documents above are copied (contents only, not their git history), and each initiative gets its state, marked as a guess where it was inferred. The originals stay where they are until the owner retires them.

### Step 2: where a project's SDLC documents live, kept current by the engine (later)

- **The project registration asks where the SDLC documents live:**
  - the product repository, today's default;
  - a separate repository;
  - local only.
  
  The project wizard and the project settings both offer this.
- **The Documents screen (#671) and the documentation agent write there.**
- **Issues stay in the product repository** and point to their intent; the intent lists its issues.
- **The engine keeps the state current on events.** An issue entering a stage, a run merging and a release shipping each update the initiative's front matter, so the two repositories do not drift.
- **When the app creates the documents repository, it asks whether it is public or private.** If it is public, the app locks it down so that nobody else can open pull requests, run Actions or change anything (next section).

```mermaid
flowchart LR
  A[1 · Write<br/>intent, spec, plan] --> B[2 · State<br/>front matter]
  B --> C[3 · Build<br/>public only]
  C --> D[4 · Portal<br/>GitHub Pages]
  B -.-> E[5 · Engine events<br/>step 2]
  E -.-> B
```

## Locking down a public documents repository

What GitHub lets an app enforce on a **public repository owned by a user account**, as of 2026-12-03. Read from GitHub's documentation and changelog; nothing was tried on a real repository yet.

| Goal | Enforceable? | How (REST) | Limits |
|---|---|---|---|
| Nobody else opens pull requests | **Yes, permanently** (since Feb 2026) | `PATCH /repos/{owner}/{repo}` with `has_pull_requests: false`, which hides the tab. Or use `pull_request_creation_policy: "collaborators_only"`: PRs stay visible, and only collaborators can open them. | Not accepted by `POST /user/repos`: create, then PATCH. With no collaborators, "collaborators only" means the owner only. |
| No issues, wiki or projects | **Yes** | `PATCH /repos/{owner}/{repo}` with `has_issues`, `has_wiki` and `has_projects` set to `false` | — |
| No discussions | **Yes** | `has_discussions: false` on `POST /user/repos` (the default) | Not a field of the PATCH body; set it at creation. |
| Nobody comments or reacts | **Only for up to 6 months** | `PUT /repos/{owner}/{repo}/interaction-limits` with `{"limit":"collaborators_only","expiry":"six_months"}` | Expires; the app must PUT it again before `expires_at`. A limit on the whole account makes this return 409. |
| Actions run only what the owner allows | **Yes** | `PUT .../actions/permissions` with `enabled` and `allowed_actions: "selected"`; `PUT .../actions/permissions/selected-actions` (GitHub-owned, plus pinned patterns, and `sha_pinning_required`) | A workflow file can still raise its own token `permissions:`. Only the owner writes workflow files. |
| The workflow token is read-only and cannot approve PRs | **Yes** (already the default for new personal repositories) | `PUT .../actions/permissions/workflow` with `default_workflow_permissions: "read"` and `can_approve_pull_request_reviews: false` | — |
| Pull requests from forks do not run Actions unasked | **Yes** | `PUT .../actions/permissions/fork-pr-contributor-approval` with `approval_policy: "all_external_contributors"` | Moot once PRs are off. Never use `pull_request_target`, which gets write access and secrets. |
| `main` is never force-pushed, deleted or rewritten | **Yes** (to be confirmed by a test call on a free personal account) | `POST /repos/{owner}/{repo}/rulesets`: `target: "branch"`, `~DEFAULT_BRANCH`, rules `deletion`, `non_fast_forward`, optionally `required_signatures` and `required_linear_history` | The repository-admin role id for a bypass actor is not documented; read it back with GET. A rule with no bypass also binds the owner, but an admin can still edit or delete the ruleset. |
| Pages deploys only from `main` | **Yes** | `POST /repos/{owner}/{repo}/pages` with `build_type: "workflow"`. Then `PUT .../environments/github-pages` with `deployment_branch_policy: {protected_branches: false, custom_branch_policies: true}`, and `POST .../environments/github-pages/deployment-branch-policies` with `{"name":"main","type":"branch"}`. | Not on by default; the app must set it. |
| Nobody forks it | **No** | `allow_forking` applies to private repositories only | Anyone can fork a public repository; an active public fork survives the repository's deletion. |
| Nobody reads or clones it | **No** | — | Public means readable. Private documents must never be committed to it. |
| Issue creation limited to collaborators | **Setting exists, no API found** | A UI setting added 2026-06-29 | Moot when Issues are off. |
| A stolen owner token changes nothing | **No** | — | An admin can undo every setting above. A fine-grained token limited to this repository narrows the damage. |

Sources:
- [Pull request access settings (changelog, 2026-02-13)](https://blog.github.com/changelog/2026-02-13-new-repository-settings-for-configuring-pull-request-access/)
- [Disabling pull requests](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/disabling-pull-requests)
- [Update a repository](https://docs.github.com/en/rest/repos/repos#update-a-repository) and [Create a repository for the authenticated user](https://docs.github.com/en/rest/repos/repos#create-a-repository-for-the-authenticated-user)
- [Interaction limits (REST)](https://docs.github.com/en/rest/interactions/repos) and [Limiting interactions in your repository](https://docs.github.com/en/communities/moderating-comments-and-conversations/limiting-interactions-in-your-repository)
- [Collaborators-only issue creation (changelog, 2026-06-29)](https://blog.github.com/changelog/2026-06-29-restrict-issue-creation-to-collaborators-only/)
- [Actions permissions (REST)](https://docs.github.com/en/rest/actions/permissions) and [Approving runs from forks](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/approve-runs-from-forks)
- [Repository rulesets (REST)](https://docs.github.com/en/rest/repos/rules#create-a-repository-ruleset), [About rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets) and [Ruleset user bypass (changelog, 2026-05-07)](https://blog.github.com/changelog/2026-05-07-repository-rulesets-user-bypass-and-branch-renaming/)
- [Pages (REST)](https://docs.github.com/en/rest/pages/pages), [Environments](https://docs.github.com/en/rest/deployments/environments) and [Deployment branch policies](https://docs.github.com/en/rest/deployments/branch-policies)
- [Forking policy](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/managing-the-forking-policy-for-your-repository) and [Fork permissions and visibility](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/about-permissions-and-visibility-of-forks)
- [Events that trigger workflows](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows) and [Secure use reference](https://docs.github.com/en/actions/reference/security/secure-use)

> [!WARNING]
> Not yet confirmed:
> - that rulesets are free on public repositories of a personal account (the github.com docs name Team and Enterprise; the Enterprise Server docs say public repositories on Free);
> - the role id of the repository admin;
> - whether commit comments are covered by anything other than interaction limits.
>
> Step 2 starts with one test repository to settle these.

## Affected users and systems

- **The owner:** one place to read and approve every initiative, and a public page to share.
- **Readers of the public page:** the roadmap by stage, without access to the product repository's internals.
- **The writing sessions and agents** (the write doc writer, the documentation agent): they write to `craftorio-docs` instead of `docs/work/`.
- **The product repository:**
  - `docs/work/`, `site/`, `scripts/site.js`, `scripts/site-data.js` and `.github/workflows/pages.yml` retire once the docs repository is live; the portal now lives in `craftorio-docs`, and step 1 does not touch the product repository;
  - `packages/shared/doc-model.js` and the Documents screen read from the new place in step 2.
- **The engine (step 2):** the project model and wizard (`packages/shared/onboarding-model.js`, `fronts/build/views/projects/project-wizard*.js`), the project settings, and the events of issues, runs and releases.

## Constraints

- **The product repository is public, so private material never reaches GitHub through it, and never reaches the portal.** The generator publishes only what says `visibility: public`.
- **A private document is not committed to a repository that may become public.** Until the owner decides this repository's visibility, private initiatives sit in `private/`, which is gitignored. They are not versioned.
- **No remote is created by an agent.** Creating the GitHub repository, public or private, is the owner's call.
- **No heavy toolchain.** The portal builds with plain Node and no `npm install`. The reader renders markdown in the browser with marked and sanitises it with DOMPurify, as it did in the product repository.
- **English is the source, pt-BR the translation**, as in the product repository.

## Open questions

**Q1. Is `craftorio-docs` public or private?**
A public repository makes the portal free and simple, but anything committed to it is public forever. Pages from a private repository needs a paid plan; the site itself is public either way. Private documents could live in a second, private repository (`craftorio-docs-private`), stay local only (today's `private/`), or the whole repository could be private.

**Q2. Root folder name.**
Every initiative sits under `intents/`, as this item's path was given. Keep it, or rename it to `initiatives/` (or `work/`), since the folders also hold specs, plans and studies?

**Q3. Stage guesses.**
These were inferred and are marked `stage_guess: true`. Please confirm or correct them:
- the October items as `released` (documentation agent, first project onboarding, project mockups, write doc, open source release);
- the fix rounds study as `building`;
- the run isolation spike as `intent`.

**Q4. Old issue numbers.**
The October items cite issues of `eduardogalbiati/multiagent-orchestrator`, and write doc's `#636` is not an issue there. Keep the links to the old repository, or map them to new issues in `craftorio`?

**Q5. The initiative stage on the page.**
The reader infers an item's stage from which documents exist and their `status`; it does not read the new `stage`, `stage_guess`, `issues` (lists) or `visibility` fields yet. Should the page show the front-matter stage (a "Building" or "Released" badge, the guess marked), or keep inferring it?
**Decided (owner, 2026-12-03):** show the front-matter stage. When the lead file has `stage:`, it decides the item's group (intent, spec and plan are Planned; building is In progress; released is Shipped) and shows as a badge on the cards and in the item's Stage box, with a "?" while `stage_guess: true`. Without it, the reader infers the stage as before.

**Q6. When does `docs/work/` leave the product repository?**
As soon as this repository is live, or with step 2, when the Documents screen and the agents write here?

**Q7. The private studies.**
The fix rounds study is private only because of one workspace path and internal run ids. Redact it and publish it? Should the run isolation spike stay private until #89 ships?

**Q8. What identifies a roadmap item?**
The roadmap's name and stage letter, an engine roadmap id, or the issue only?

**Q9. Interaction limits.**
They expire after at most six months. Should the app renew them, or is turning off pull requests and issues enough for a public repository?

**Q10. Where the portal is served.**
The GitHub Pages address of `craftorio-docs`, or a custom domain?
