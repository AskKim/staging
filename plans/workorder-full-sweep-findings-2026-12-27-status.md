# Sweep findings order — row state check, 2026-12-27 22:00 by Nora

The order is `plans/workorder-full-sweep-findings-2026-12-27.yaml`. This note only records rows re-checked
on `AskKim/A3-5` `origin/main` tonight, so no chat has to re-open a stale row. The order file itself is
still the source for every row's full text.

## R10 — in progress
- (f) **closed as not dead**. `src/components/home/HomeSummaryStrip.tsx` has one live reader:
  `src/components/HomeSpeciesScreen.tsx` line 36 imports it and line 299 renders it. Nothing was deleted.
- (a) **in Dana's hands; do not start it in another chat.** Six over-1,000-line files are split on `main`
  so far: `humanAttentionRegister.ts` (`2a35589e5`, merge `748060a8d`), `models/helpers.ts` (`a0f69fce1`,
  merge `013d87b1a`), `StorageStressPage.tsx` (`681de6c85`, merge `d09e5c0a5`), `binderSections.ts` (merge
  `4e4f737ae`), `JournalScreen.tsx` (`67370f5a3`, merge `cc237c647`) and `AnimalProfileView.tsx`
  (`cdac5723a`, merge `705955f47`). Still big on `main`: `webSqliteAdapter.ts`, `sampleData.ts`,
  `backupArchive.ts`. See `docs/agent/team/wire/dana.md` for the latest file.
- (b) state-heavy screens and (c) long functions still open. Nobody has started them.

## R13 — open
- (c) `NET-ROW-72-1` **closed**. Already fixed on `main` by `874d8cb27` (merge `61413be9f`).
  `src/components/DevelopmentScreen.tsx` now starts at `null` and loads the durable outbox from IndexedDB
  on mount, on panel open, on window focus and after cross-tab commits (400 ms follow-up read). Its finding
  page `docs/agent/findings/NET-ROW-72-1.md` was retired in `8c6c26dc3`. Focused test
  `developmentScreen.deep.render.test.tsx -t "loads queued outbox ops"` passes.
  `QUEUE-STUCK-1`..`8` (no drain transport in the keeper build) stays open by design and is not part of it.
- (d) O4 **closed**. All three rows were already fixed on `main` at `681eda567`:
  `NET-ROW-77-1` emergency reset offline, commit `b943269` (merge `4fc494364`), `public/boot/guard.js`;
  `NET-ROW-77-2` crash-screen Clear Cache offline, commit `33c7a99f5` (merge `9941fb2b5`),
  `src/components/CrashErrorBoundary.tsx`;
  `NET-ROW-77-3` 30-second slow boot guard, commit `fabf97674`, `public/boot/guard.js`.
  Existing regression tests `bootGuardOfflineCard.test.ts` (9) and
  `crashErrorBoundaryBundleFailure.render.test.tsx` (16) pass. No dev-preview offline walk was repeated.
- (e) O5 still needs a real offline re-walk: `NET-ROW-77` row 9 (inline Backup Copy Confirm Restore),
  row 13 (Android native print offline), and `OFFLINE-SW-BROWSER-UPDATE-1` (browser-owned worker update).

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
