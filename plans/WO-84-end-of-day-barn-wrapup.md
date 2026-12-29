# WO-84: Quiet "End-of-Day Barn Check" Summary Sheet

- **Status:** Open | **Source:** Brainstorm `#56`
- **Bucket:** `Now` (build directly, no pause) | **Slices:** 1
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Add an optional 1-tap **"Today's Barn Wrap-Up"** card/sheet accessible from `SpeciesDashboardScreen.tsx` / `TasksScreen.tsx` summarizing what was logged today (weights, tasks completed, breedings/births, treatments), what slipped to tomorrow, and a single button to trigger a quick manual backup.

## Read first
1. `src/components/SpeciesDashboardScreen.tsx` (grep today / summary / backup)
2. `src/components/TasksScreen.tsx` (grep overdue / today)
3. `src/app/backupNowAction.ts`

## Do NOT
- Do NOT fabricate zero-count warnings as errors (zero logged items is a calm neutral state: *"Quiet day in the barn"*).
- Do NOT pop up automatically or nag on a timer — keeper opens it when ready.
- Do NOT mutate any data when opening the summary.

## Spec
- **Pure helper `src/domain/dailyBarnWrapUp.ts`:**
  - `buildDailyBarnWrapUp({ todayIso, animals, tasks, breedings, careEntries, weightLogs })` using exact `YYYY-MM-DD` matching (pure UTC date compare) returning counts + concise item lists (capped at 5 per group with `+N more`).
- **UI:** calm **Today's Wrap-Up** button on Dashboard opening a crisp summary modal/drawer with completed today counts, slipped/overdue tasks count, and **Back Up Now** button wired to existing `backupNowAction.ts`.

## Slices
- **Slice A:** Add `dailyBarnWrapUp.ts` + Vitest tests (today vs yesterday/tomorrow boundaries, calm empty day, cap + overflow count) + wire drawer in `SpeciesDashboardScreen.tsx`.

## A11y (delta from WO-COMMON)
- `min-h-11` controls; `Escape` closes and restores focus; semantic heading hierarchy; `role="status"` `aria-live="polite"` backup confirmation.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run build`
Browser (`360px` + `1280px`): open Today's Wrap-Up after logging a weight and completing a task → exact counts appear and Back Up Now triggers cleanly.
- [ ] Pure `YYYY-MM-DD` match  [ ] Calm empty day  [ ] Read-only summary  [ ] Reuses `backupNowAction`.

## Stop if
One log stream (e.g., weight timestamp) isn't passed into Dashboard — show only the data streams already present without adding new DB fetches.
