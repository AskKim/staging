# WO-71: Expanded Bulk Herd Actions

- **Status:** Open | **Source:** Brainstorm `#7`
- **Bucket:** `Now` (build directly, no pause) | **Slices:** 2
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Extend `HerdBulkActionBar.tsx` with bulk **Assign Cage**, **Set Status / For Sale**, and **Log Group Care / Weight** actions so processing a weaned litter or moving a rack of growouts takes one batch pass instead of editing animals one by one.

## Read first
1. `src/components/herd/HerdBulkActionBar.tsx` (lines 1–120 + grep action buttons)
2. `src/components/herd/` (grep bulk handlers / care / weight logging)

## Do NOT
- Do NOT overwrite individual fields on selected animals that weren't targeted (e.g., changing Status must never wipe Cage or Notes).
- Do NOT bypass guarded write paths or sample-animal flags.
- Do NOT apply silently — show an inline preview showing how many animals will be updated before committing.

## Spec
- **Pure helper `src/domain/bulkHerdUpdates.ts`:** builds deterministic patches for `assignCage`, `setStatus`, and `logGroupWeightOrCare` (validating decimal vs. `#` lb/oz weights using existing `parseWeightInputToGrams`).
- **UI in `HerdBulkActionBar.tsx`:** compact action buttons (**Assign Cage**, **Set Status**, **Log Group Care**) opening clean inline/modal dialogs with count summary (`"Update N selected animals"`), inline validation, and undo-friendly confirmation message.

## Slices
- **Slice A:** Add `bulkHerdUpdates.ts` + Vitest tests (field isolation, empty selection safe, invalid weight rejected, sample animals stay sample).
- **Slice B:** Wire the 3 bulk dialogs/buttons in `HerdBulkActionBar.tsx`.

## A11y (delta from WO-COMMON)
- Explicit `<label htmlFor>` on every input/select; `min-h-11` controls; `Escape` closes dialog and restores focus; `role="status"` `aria-live="polite"` confirmation with updated count.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run build`
Browser (`360px` + `1280px`): select 3 animals → bulk assign cage & set status → only targeted fields change, confirmation announces exact count.
- [ ] Unrelated fields untouched  [ ] Validated weights  [ ] Sample flags preserved  [ ] Count preview before saving.

## Stop if
Group care logging lacks a batch save handler in the Herd store — ship bulk **Assign Cage** and **Set Status** first and wire **Log Group Care** through existing single-entry care writer sequentially with safe error reporting.
