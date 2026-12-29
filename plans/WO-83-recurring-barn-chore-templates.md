# WO-83: Recurring Barn Chore Templates

- **Status:** Open | **Source:** Brainstorm `#14`
- **Bucket:** `Now` (build directly, no pause) | **Slices:** 1
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Let everyday chores inside `TasksScreen.tsx` / `NewTaskForm.tsx` carry a simple repeat cadence (*Every 7 / 14 / 30 / 90 days* or custom interval) so ticking a recurring chore complete automatically queues the next due date.

## Read first
1. `src/components/TasksScreen.tsx` (grep complete / toggle / dueDate)
2. `src/components/speciesDashboard/NewTaskForm.tsx` (lines 1–120)

## Do NOT
- Do NOT create duplicate next-occurrence tasks if a keeper unchecks and rechecks the same task quickly.
- Do NOT use `new Date(iso).toISOString()` — compute the next `YYYY-MM-DD` using pure `Date.UTC(y, m - 1, d + interval)` math!
- Do NOT touch hidden `cages` / `facilityBoard.ts` UI requirements.

## Spec
- **Pure helper `src/domain/recurringChore.ts`:**
  - `computeNextChoreDueIso(baseDateIso, intervalDays): string | null` (pure UTC math; rejects invalid dates or `intervalDays <= 0`).
  - `shouldQueueNextChore(task, existingTasks): boolean` (prevents duplicates by title + due date + incomplete status).
- **UI:** optional **Repeat every...** selector (`Does not repeat`, `7 days`, `14 days`, `30 days`, `90 days`) inside `NewTaskForm.tsx` and quiet repeat badge on task rows in `TasksScreen.tsx`. When completed, auto-queue next occurrence and announce it via toast/status.

## Slices
- **Slice A:** Add `recurringChore.ts` + Vitest tests (month/year/leap-year UTC rollovers, duplicate guard, invalid interval rejected) + wire selector & completion hook in `NewTaskForm.tsx` and `TasksScreen.tsx`.

## A11y (delta from WO-COMMON)
- Explicit `<label htmlFor>` on repeat select; `min-h-11` controls; text badge (e.g., `Repeats every 14d`, never icon-only); `role="status"` `aria-live="polite"` announcement when next chore is queued.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run build`
Browser (`360px` + `1280px`): add a `14 days` chore, tick it done → next due date queues exactly 14 days out with zero duplicates.
- [ ] Pure UTC date math  [ ] Duplicate-proof  [ ] Clear text repeat badge  [ ] Leap-year safe.

## Stop if
Adding `recurrenceDays` to the task model triggers `check:schema-change-bump` — store the rule safely in a sidecar `try/catch` `localStorage` map keyed by task ID or structured tag without bumping schema unilaterally.
