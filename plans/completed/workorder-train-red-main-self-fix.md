closed: 2026-12-24
closed_by: Dana
result: Fix already on A3-5 main (commits fdb04e7de, 9e24876ae); candidate (a) is implemented. Verified on main dd4216542: mergeTrain.test.ts 39/39 pass. No A3-5 files changed.

id: TRAIN-RED-MAIN-SELF-FIX-1
title: Let the Merge Train land the branch that fixes a red main
repo: AskKim/A3-5
tier: medium
owner: Kim asked for this order on 2026-12-23 after the red-main deadlock.
page: AskKim/staging plans/train-red-main-deadlock-2026-12-23.md

goal: >
  Today a red main blocks every landing, including the fix for the red tests, because the train
  holds the whole queue on a red main CI run. Add one narrow way through: while main is red, a
  queue branch may still land if that branch fixes the red and its own checks pass. A branch that
  does not fix the red must still be held exactly as now.

facts:
  - scripts/merge-train.ts around line 1276-1341: before the drain it reads main's latest completed
    CI run through defaultGetMainCiRun(). If the conclusion is failure, cancelled, timed_out or
    canceled, it marks every queue entry 'held: main CI is red, run <id>' and returns held.
  - defaultGetMainCiRun() reads runs by branch main and workflow name CI, not by the current main
    head SHA. A re-run in progress hides the red run from the completed query, so the hold can
    lift by accident. That accident is how the deadlock cleared on 2026-12-23.
  - There is no flag, env switch or label that releases the hold. The owner-only labels
    allow-red-tests and allow-infra-edit belong to scripts/repo-guard.mjs on pull requests; the
    train never opens a pull request, so it never sees them. Do not route this through labels.
  - The failing tests in the red run are reported by the CI step 'Verify no unit test fails that
    is not on the known-red list' (scripts/verify-test-baseline.ts against
    coverage/vitest-report.json). On main bb2fecf15 the names were printed in that step's log.
  - The train already runs verify:gates and the budget checks on each candidate merge, and never
    force pushes.

design:
  The building chat owns the design. Two directions were named on the page; pick the one that is
  small, honest and cheap enough for the train's 22 minute budget, or a better one:
  a) When main CI is red, the train may still land a queue branch if the tree it would produce
     passes the same check that failed on main (the full unit suite baseline on the merged tree),
     and its own gates pass. The branch that fixes the red lands, main goes green, and the rest of
     the queue drains normally on the next pass.
  b) When main CI is red, allow a branch whose diff changes the file named by a failing test in
     the red run, and require that branch's own run on that file to be green.
  Whichever is chosen: a branch that does not clear the red stays held with a clear status line.

acceptance:
  - The red-main hold still holds ordinary branches, unchanged.
  - A branch that fixes the red tests can land on a red main, and after it lands main CI goes green.
  - A branch that leaves a red test failing is still held, and the status says why in plain words.
  - The train still never force pushes and still pushes only fast forward.
  - Tests: extend the existing merge-train tests where they already cover the red-main hold. Add
    only the cases the new rule needs; no new test file unless there is no home for them.

guardrails:
  - No change to repo-guard.mjs labels, no change to branch protection, no new secret, no app token.
  - Keep Buffy terms and workflow out of A3-5 files.
  - Do not touch the live repo, the master prompt, AGENTS.md, A3-6 or any deploy file.
  - Land through the Merge Train itself; report the merge id and the test names that ran.

report: what rule you built, how it behaves on red main for a fix branch and for an unrelated
  branch, the merge id, and anything Kim needs to decide.
