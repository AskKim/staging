# SLOW-TEST-MEASURE-1 — slow test files on fresh A3-5 main — 2026-12-22

**Last-Edited Timestamp:** 2026-12-22
**Job:** SLOW-TEST-MEASURE-1 (read-only measure). Work for Dana (Buffy D).
**Base:** `AskKim/A3-5` fresh `origin/main` `938e48574` (read only; no A3-5 change).
**Scope:** two test files only. No code, test, fixture or config changed. No work order opened.

## 1. Measured times (three runs each, `npx vitest run <file>`)

### `src/components/__tests__/routeTable.test.tsx` (36 tests)

| Run | Duration |
|---|---:|
| 1 | 14.73 s |
| 2 | 12.75 s |
| 3 | 13.65 s |
| **Median** | **13.65 s** |

### `src/domain/__tests__/mergeTrain.test.ts` (28 tests)

| Run | Duration |
|---|---:|
| 1 | 14.73 s |
| 2 | 14.14 s |
| 3 | 12.76 s |
| **Median** | **14.14 s** |

## 2. routeTable.test.tsx — the test that loads 27 routes

Test name: **"gives every route exactly one <h1> and it is #page-title"** (in the `the page heading` describe block).

What it does: it mounts the real workspace once, then loops over all 27 routes, renders each lazy screen inside `<Suspense>`, waits for the chunk to resolve (`waitFor` on `[data-lazy-pending]` gone, 10 s budget), counts `<h1>` elements, and unmounts. That is 9.32 s of lazy import and render work.

Which of the 27 loads are identical and could run once: none. Each route loads a distinct lazy chunk (`ROUTE_VIEWS[route].render`), so the 27 loads are not identical and cannot be collapsed into one mount. The workspace mount itself (`mountWorkspace()`) already runs once via `beforeAll` in the `the route renders` block; the page-heading test also mounts its own workspace once. There is no repeated identical setup left to share.

Seconds of the 9.32 a shared setup would take off: **0 s** if the all-routes heading check stays. The 9.32 s is lazy chunk loading, not repeated setup, so sharing setup does not touch it. The only way to remove it is to drop the all-routes heading check, which would take off about **8-9 s** (range 8-9 s). That would lose the proof that every route has exactly one `<h1>` with `id="page-title"`.

What makes it uncertain: whether lazy chunks are already cached across the loop (first load pays the import, later loads may be cheaper), and whether the heading check can be dropped without losing the keyboard/outline guarantee it gives. The report (section 9) already landed a shared `beforeAll` workspace, so the remaining 9.32 s is the inherent cost of the check.

## 3. mergeTrain.test.ts — the locked proof fetch

Test name: **"writes no success status when the origin/main proof cannot be fetched, and ends non-green"**.

What it waits on: a `post-receive` hook on the bare origin that touches a `main.lock` file in the train clone, so the train's proof fetch (`git fetch` of `origin/main`) fails. The test then waits on the train's deliberate retry/timeout path. That wait is the behaviour under test: no `success` status is written when the origin/main proof cannot be fetched.

Could a shared fixture replace it: no. The lock is installed per-test and must fire only on the train's push to `main`, so the drain's own first fetch stays unaffected. The 4.73 s is the retry/timeout path itself, not setup. A shared fixture would not remove it; removing it would mean dropping the test.

Seconds of the 4.73 a shared fixture would take off: **0 s**. The wait stays. The only saving is about 0.5-1 s from splitting the four pure-helper tests (`retryTransient`, `isNonBundlePath`, `needsExtractionCheck`, `summariseRun`) out of the git-heavy file, and about 10 s from a shared base fixture plus per-test branch setup (with added reset code and cross-test coupling). The 4.73 s test itself must keep its own fixture and hook.

## 4. Risk line for each file

- routeTable.test.tsx: dropping the all-routes heading check would remove the per-route `<h1>` count and `#page-title` assertion for all 27 routes, including the five `SHELL_HEADING_ROUTES` that rely on the shell's heading; the six mount tests would still run but the sweep's coverage of every route's heading would be lost.
- mergeTrain.test.ts: changing the locked-proof test would risk either removing the "no success status on failed proof fetch" guarantee or weakening the retry/timeout path; the git-heavy tests mutate their repos, so a shared fixture risks cross-test coupling and false greens unless reset code is added.

## 5. Notes

- A shared `beforeAll` workspace already landed in routeTable.test.tsx (report section 11), so the measured times (12.75-14.73 s) reflect that state, not the pre-shared 18.56-21.61 s figure in section 9.
- mergeTrain.test.ts already caches a template bare repo (`getTemplateBare`), so its fixture cost is paid once per process.
- No A3-5 file was changed. No test, fixture or config was touched.