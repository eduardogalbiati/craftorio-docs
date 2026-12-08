---
item: 2026-12-01-prs-screen-design
date: 2026-12-01
author: Claude (Code session), from the design session's notes of 2026-12-01
translation: study.pt-BR.md
stage: released          # initiative: study | intent | spec | plan | building | released
stage_guess: false
visibility: public
kind: proposal
issues:
  - eduardogalbiati/craftorio#225
  - eduardogalbiati/craftorio#226
  - eduardogalbiati/craftorio#227
  - eduardogalbiati/craftorio#228
  - eduardogalbiati/craftorio#229
  - eduardogalbiati/craftorio#230
  - eduardogalbiati/craftorio#231
prs: []
release: v1.5.0
roadmap: null
state_note: "issues #225-#231 closed and listed in the 1.5.0 changelog. Written at the migration from the design session's notes; the proposal itself had no document in a repository"
type: screen
area: [app, engine]
package: none
resolves: []
related: []
---

# Study: the PRs screen, a visual proposal

The design proposal for the PRs screen, made on 2026-12-01, and the mocked frontend that showed it in the app. This note was written at the migration: the proposal lived in a design canvas and in a session's notes, not in a repository document.

## Two directions

- **A · Close to GitHub:** a list, then Conversation, Files changed, Checks and Commits tabs, as on GitHub.
- **B · Craftorio-native:**
  - an inbox ordered by the next step, with a preview;
  - the PR told as its run's story, with a Requests inspector;
  - a review written as a draft that is sent to the agents.

**Recommended:** B for the list and detail shell, with A's file diff inside it (reusing the diff viewer of #118).
**Decided (owner, 2026-12-01):** B. The inbox got a "PR details" view and a separate "GitHub ↗" button.

## The mocked frontend

A lab Preview tab on the PRs screen, with sample data, hidden unless developer mode is on. It lives on the local branch `feat/prs-screen-mock` (not pushed), in four commits:

| Commit | What |
|---|---|
| `28fbcee7` | The lab Preview tab, with the GitHub-like PR experience on sample data |
| `ce335e7d` | Readable diff line numbers, space under the tab bar |
| `3967c824` | One-row head (title, tabs, Preview filters), no subtitle |
| `61b737a4` | Head items from the left; the Preview's filters fit on the tabs' row |

The sample data (`fronts/build/views/pulls/mock-data.js`) documents the engine contract the screen needs: list, detail, timeline, threads, reviews, files, diffs, checks, commits, "since my review" and the review draft.

## What the engine had to add

1. The list with merged and closed PRs, filters and counts per state.
2. A detail for any PR, not only a run's: body, timeline, labels, reviewers.
3. Files and diff from the platform, per commit, and what changed since the last review.
4. Full review threads (all comments, resolved ones too).
5. Commits with their check status.
6. Checks with the failed job's log excerpt, and re-run.
7. Write actions: comment, reply, resolve a thread, submit a review from a draft.
8. A fix run for a PR that has no run (Dependabot and the like).
9. The run's events and the PR's events in one timeline.
10. The same on GitLab.

These became issues #225 to #231, all closed and listed in the 1.5.0 changelog; #231 made the new experience replace the old list.
