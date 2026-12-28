# Sweep findings order — row state check, 2026-12-27 21:45 by Nora

The order is `plans/workorder-full-sweep-findings-2026-12-27.yaml`. This note only records rows re-checked
on `AskKim/A3-5` `origin/main` tonight, so no chat has to re-open a stale row. The order file itself is
still the source for every row's full text.

## R13 — open
- (c) `NET-ROW-72-1` **closed**. Already fixed on `main` by `874d8cb27` (merge `61413be9f`).
  `src/components/DevelopmentScreen.tsx` now starts at `null` and loads the durable outbox from IndexedDB
  on mount, on panel open, on window focus and after cross-tab commits (400 ms follow-up read). Its finding
  page `docs/agent/findings/NET-ROW-72-1.md` was retired in `8c6c26dc3`. Focused test
  `developmentScreen.deep.render.test.tsx -t "loads queued outbox ops"` passes.
  `QUEUE-STUCK-1`..`8` (no drain transport in the keeper build) stays open by design and is not part of it.
- (d) O4 and (e) O5 still need a real offline re-walk. No fix has landed for them.

## R14 — done
Re-checked tonight. Every walk row named in the order is already fixed or closed on `main`:
- walk rows 1, 2, 3 and 8: `e81a74650`, `47d09d804`, `30094de7f`.
- walk row 6: dialog controls `e81a74650`; the last checkbox label raised by `b31f77db2` (merge `23f2f9fc6`).
- Settings/Developer rows 15, 16 and 21: `09b543faf`.
- The walk folders `workchat/walks/import-export-2026-12-26/` and `workchat/walks/settings-developer-2026-12-26/`
  are not on `main` any more, so the row text lives only in this order.

Rows held for Kim and unchanged: walk row 4 and row 5 (Import/Export), Settings row 14.

## R9 — in progress
Store child and HerdScreen child landed (see the order). The `src/App.tsx` child still waits on Kim's word.
