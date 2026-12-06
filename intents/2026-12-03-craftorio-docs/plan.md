---
item: 2026-12-03-craftorio-docs
issue: "eduardogalbiati/craftorio#302"
doc_stage: build
status: building
author: Claude (Code session)
approver: Eduardo Galbiati (product owner)
date: 2026-12-06
translation: plan.pt-BR.md
---

# Plan: a documentation repository for the SDLC

The intent ([intent.md](intent.md)) went straight to building on 2026-12-03, without a spec or a plan. This plan was written afterwards, on 2026-12-06, so that the runs' `sdlc-record` step has a Progress table to record into: before it, the records of #303 and #304 ended with "No plan for 2026-12-03-craftorio-docs". Each step below is one issue: the phases of the epic [#302](https://github.com/eduardogalbiati/craftorio/issues/302), plus the related issues the intent lists.

## Order of work

1. **Phase 1, the Documents screen and write-doc in the documents repository** (#259): done in a Code session on 2026-12-03.
2. **Runs record and push there** (#290, #299): the `sdlc-record` step writes in the project's documents repository, and a project setting lets the app push it.
3. **Phase 4 and the documents' location** (#305, #308): `docs/work` and the old portal leave the product repository; the location lives in `.craftorio/project.yaml`.
4. **Phase 2b, runs read there** (#303): feature, fix and issue runs and `sdlc-test` read and record in the documents repository.
5. **Phase 3, releases, local-only documents and the wizard's choice** (#304). Its follow-up, a new documents repository created by Craftorio once its lockdown is defined, is #310.

#301 (outside sessions write documents through the control channel) was listed here until 2026-12-06, when the owner took it out of this initiative: it is not part of the epic #302 and goes on its own.

## Progress

| Step | Status | Run | Commit / PR | Issue |
|---|---|---|---|---|
| 1. Documents screen and write-doc here (phase 1) | done | Code session | a60adf7c | #259 |
| 2. Runs record their work here, push setting | done | 20261205-111450-76c68eec | 8ca71b7e | #290 |
| 3. sdlc-record: doc_stage here, clean end on lint | done | 20261205-142515-3a789c83 | 94df2b01 | #299 |
| 4. docs/work and the old portal removed (phase 4) | done | 20261205-183122-90b0b607 | 8f61b65b | #305 |
| 5. The documents' location in project.yaml | done | 20261205-183122-90b0b607 | 8f61b65b | #308 |
| 6. Runs and sdlc-test read here (phase 2b) | done | 20261206-013901-7703dde8 | 222a641a | #303 |
| 7. sdlc-release, local-only documents, wizard choice (phase 3) | done | 20261206-030337-90c2b329 | 92fa9791 | #304 |

Steps 6 and 7 shipped in v1.9.0.
