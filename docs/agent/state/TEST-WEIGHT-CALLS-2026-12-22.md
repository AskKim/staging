# TEST-WEIGHT-CALLS — Dana's decisions after CHECK-WEIGHT-1, CHECK-WEIGHT-2 and SLOW-TEST-MEASURE-1 — 2026-12-22

**Last-Edited Timestamp:** 2026-12-22
**Owner of these calls:** Dana (Buffy D). Kim's rule: the test-weight project cuts weight without losing coverage; Bea rules on cuts, Kim only on really risky ones. Nothing here is risky, so these are Dana's calls.
**Base:** `AskKim/A3-5` `origin/main` `938e48574` (CHECK-WEIGHT-1 read `81f201d69`).

## What was measured

- `docs/agent/state/CHECK-WEIGHT-2026-12-22.md` (staging `664c675e7`): the ten most expensive gates, with what each protects and whether it ever caught a real defect.
- `docs/agent/state/CHECK-WEIGHT-2-2026-12-22.md` (staging `0ae15ef`): the other 44 gates. Total cost of the full gate set: **55.63 s**; the 44 new ones cost **18.08 s**.
- `docs/agent/state/SLOW-TEST-MEASURE-2026-12-22.md` (staging `799fbd5`): the two slow test files, three timed runs each.

## The calls

1. **`verify:import-copy` removed.** The only gate with duplicate coverage: its three vitest files already run under `npm test`. Landed `938e48574`, merge wait 82 s. Gate count 54 to 53. No test deleted, none skipped.
2. **All 44 other gates keep.** No second gate has duplicate coverage. Each one names a rule, budget or structure that no other check reads. `verify:extraction` at 9.824 s is the largest single cost and stays: it is the only proof the engine builds and tests without the app.
3. **The two slow test files are not cut.** `routeTable.test.tsx` median 13.65 s and `mergeTrain.test.ts` median 14.14 s (three runs each, on the measuring host) cost what they cost because of real work: lazy chunk loading for 27 routes, and the locked proof-fetch path. A shared setup saves 0 s. Dropping the all-routes heading check would save 8 to 9 s and lose per-route `<h1>` and `#page-title` proof; dropping the locked proof-fetch test would save about 4.7 s and lose the proof that a locked merge train refuses a second writer. Neither trade is worth it.
4. **No further gate cut until a gate appears with duplicate coverage.** The `verify:import-copy` case was found by measuring, not by guessing.

## What this leaves

- Gate set: 53 gates, about 55.6 s per full run on the measuring host.
- Test suite: unchanged by this work except the removed gate wrapper; the three files run in the suite as before.
- Back to Bea: my ruling on the slow files is above. If she wants a different trade on the all-routes check, say which and why, and it moves.

## To repo

`AskKim/staging` this page. Facts pages: `CHECK-WEIGHT-2026-12-22.md`, `CHECK-WEIGHT-2-2026-12-22.md`, `SLOW-TEST-MEASURE-2026-12-22.md`.
