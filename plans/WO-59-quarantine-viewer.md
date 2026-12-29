# WO-59: Quarantine Viewer for Set-Aside Copies

- **Status:** Open | **Source:** Brainstorm `#119`
- **Bucket:** `Now` (build directly, no pause) | **Slices:** 1
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Surface any corrupt or set-aside database/image copies that storage quarantine already preserves inside the Developer page / storage diagnostics, displaying **date, size, reason**, plus **Download** and **Delete** actions.

## Read first
1. `src/components/development/StorageWorkspace.tsx` (grep quarantine)
2. `src/components/diagnostics/DiagnosticsStorageCard.tsx`
3. `src/app/ports/storageProbes.ts` (grep quarantine)
4. `src/app/ports/opfsStorage.ts` (grep quarantine)

## Do NOT
- Do NOT auto-delete quarantined copies without an explicit per-item inline confirmation.
- Do NOT restore a quarantined copy directly over live data (download only, so the keeper can inspect safely).
- Do NOT touch `packages/engine`.

## Spec
- **Pure formatter `src/domain/quarantineSummary.ts`:** formats byte sizes, ISO dates, plain-English reason labels, and total reclaimed size estimate.
- **UI section** inside `StorageWorkspace.tsx` (linked from `DiagnosticsStorageCard.tsx` when count > 0):
  - Clean empty state when zero quarantined copies exist.
  - List rows showing date, readable size, plain-English reason, **Download copy**, and **Delete** with inline confirmation (focus `Cancel`, `Escape` cancels).

## Slices
- **Slice A:** Add `quarantineSummary.ts` + Vitest tests + wire Quarantine Viewer panel inside `StorageWorkspace.tsx`.

## A11y (delta from WO-COMMON)
- `min-h-11` controls, inline delete confirm focuses `Cancel` + `Escape`, `role="status"` `aria-live="polite"` confirmation after download/delete.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run build`
Browser (`360px` + `1280px`): empty state renders cleanly; mocked quarantined entry shows date/size/reason, Download saves bytes, Delete requires inline confirm.
- [ ] Zero auto-delete  [ ] Download-only recovery  [ ] Inline confirm focus/Escape  [ ] Honest empty state.

## Stop if
The existing quarantine store exposes no listing/read method outside `packages/engine` — show honest read-only count/unavailable message and log in `humanAttentionRegister.ts`.
