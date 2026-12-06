---
item: 2026-12-05-workflows-by-intent
doc_stage: test
status: collecting
date: 2026-12-05
translation: test.pt-BR.md
---

# Test: workflows by intent evidence

The evidence the runs produce: each successful Code & Build run adds its row (sdlc-record); the Test workflow adds the summary and ends at the code owner's gate.

## Suite and tests

| Run | Unit | E2E | Screenshots | Axe | Result |
|---|---|---|---|---|---|
| 20261205-153522-6c3f7172 | 704 passed, 4 failed | 190 passed, 0 failed | none: the developer listed no screens (a change without UI) | no findings | pass |
| 20261205-153524-9cce0ebf | 517 passed, 0 failed | 158 passed, 0 failed | none: the developer listed no screens (a change without UI) | no findings | pass |
| 20261205-183057-3e8d1b57 | 11948 passed, 4 failed | not run | none: the run gave no reason | no findings | pass |
| 20261205-183054-cb104bf5 | 12765 passed, 4 failed | not run | none: the run gave no reason | no findings | pass |
| 20261205-183056-7d96f816 | 12678 passed, 4 failed | not run | none: the run gave no reason | no findings | pass |
| 20261205-211300-f7c76237 | 319 passed, 4 failed | not run | none: the run gave no reason | no findings | pass |
| 20261205-211256-22a32532 | 12670 passed, 4 failed | not run | none: the run gave no reason | no findings | pass |
| 20261205-211258-cec34257 | 378 passed, 4 failed | 77 passed, 1 failed | none: the developer listed no screens (a change without UI) | no findings | pass |
| 20261205-231324-d4f695ba | 480 passed, 4 failed | 184 passed, 2 failed | none: the run gave no reason | native-control, native-control, native-control, native-control, native-control | fail |
| 20261206-013858-7fc4ad1a | 7868 passed, 0 failed | 66 passed, 0 failed | none: the developer listed no screens (a change without UI) | no findings | pass |
| 20261206-030340-a657201d | 19008 passed, 0 failed | 53 passed, 0 failed | none: the run gave no reason | native-control, native-control, native-control, native-control, native-control, native-control, native-control, native-control, native-control, native-control | pass |
| 20261206-030334-1c8ba9fa | 456 passed, 0 failed | 174 passed, 0 failed | none: the developer listed no screens (a change without UI) | no findings | pass |

## Before and after screenshots

The original/modified pairs of the runs, with the axe checks.

## Evals

Only in the Full work model: the evals' result.
