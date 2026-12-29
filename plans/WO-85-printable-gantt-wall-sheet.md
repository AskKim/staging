# WO-85: Printable "Gantt Wall Schedule" (2-Week & 30-Day Barn Sheet)

- **Status:** Open | **Source:** Brainstorm `#79`
- **Bucket:** `Now` (build directly, no pause) | **Slices:** 1
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Add a 1-tap **Print Timeline** button on `SchedulerGantt.tsx` that renders the active schedule as a crisp, black-and-white horizontal bar sheet (**2-Week** or **30-Day** window) ready to pin on the barn wall for helpers who don't use the app.

## Read first
1. `src/components/SchedulerGantt.tsx` (lines 1–140 + grep range / events / print)
2. `src/components/PrintPreviewModal.tsx`

## Do NOT
- Do NOT rely on background colors alone to show bars when printed (use solid black borders, hatching/labels, and text dates so cheap B&W printers stay 100% readable).
- Do NOT cut off event titles on narrow print pages.
- Do NOT use `new Date(iso).toISOString()` — use pure UTC day offsets.

## Spec
- **Pure helper `src/domain/ganttPrintSheet.ts`:**
  - `buildGanttPrintWindow({ events, startIso, days: 14 | 30 })` returning clipped bar positions (`startOffsetDays`, `spanDays`, `label`, `dateRangeText`), sorted chronologically, excluding events wholly outside the window.
- **UI in `SchedulerGantt.tsx`:** **Print Timeline** button opening a simple **2-Week / 30-Day** range selector + `PrintPreviewModal` grayscale-safe landscape sheet.

## Slices
- **Slice A:** Add `ganttPrintSheet.ts` + Vitest tests (clipping across window edges, outside events excluded, 14 vs 30 day bounds, leap year safe) + wire **Print Timeline** in `SchedulerGantt.tsx`.

## A11y (delta from WO-COMMON)
- Explicit `<label htmlFor>` on range picker; `min-h-11` controls; crisp B&W text labels on every bar; clean `Escape` close.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run build`
Browser (`360px` + `1280px`): switch between 2-Week and 30-Day → bar labels and dates clip cleanly; grayscale print preview stays sharp.
- [ ] Grayscale/B&W safe  [ ] Edge clipping exact  [ ] Pure UTC math  [ ] Zero text truncation.

## Stop if
`PrintPreviewModal` forces portrait only — keep the table compact enough to read cleanly in both portrait and landscape via responsive print styles.
