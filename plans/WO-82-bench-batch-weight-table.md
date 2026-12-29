# WO-82: Keyboard-Friendly "Quick Entry Table" for Batch Weights

- **Status:** Open | **Source:** Brainstorm `#72`
- **Bucket:** `Now` (owner-approved — build directly, no extra approval pause) | **Slices:** 2
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Add an optional **Table Mode** toggle beside the card-by-card view inside `BenchScreen.tsx` displaying one compact editable row per animal (`Cage | Name | Last Wt | New Wt | BCS | Notes`) for fast `Enter`/`Tab` entry during two-person weigh-ins.

## Read first
1. `src/components/BenchScreen.tsx` (lines 1–140 + grep weight / save / BCS)
2. `src/domain/models/weightInput.ts` (lines 1–80)

## Do NOT
- Do NOT flip `reports` visibility in `contentPluginManifest.ts`.
- Do NOT misinterpret `9.5` (decimal) vs `9#5` (9 lb 5 oz) — reuse `parseWeightInputToGrams` strictly.
- Do NOT discard unsaved edits silently when switching back to Card Mode (warn or keep draft map).

## Spec
- **Pure helper `src/domain/batchWeightDrafts.ts`:** validates draft rows, counts changed/invalid entries, computes save payload skipping blank `New Wt` rows.
- **UI in `BenchScreen.tsx`:**
  - Toggle **Cards / Table** (persisted safely via `try/catch` `localStorage`).
  - Semantic `<table>` with `overflow-x-auto` wrapper on `360px` (clean mobile scroll without page overflow).
  - Pressing `Enter` in `New Wt` advances focus cleanly to the next row's `New Wt` input.
  - **Save N Weights** button showing exact valid count and highlighting any invalid row inline.

## Slices
- **Slice A:** Add `batchWeightDrafts.ts` + Vitest tests (decimal + `#` weights, blank skipped, invalid flagged).
- **Slice B:** Wire **Cards / Table** toggle, keyboard `Enter` advance, and batch save button in `BenchScreen.tsx`.

## A11y (delta from WO-COMMON)
- Semantic `<th scope="col">`, explicit row-scoped `aria-label` on every cell input, `aria-invalid` on bad weights, `role="status"` `aria-live="polite"` confirmation on save.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:a11y-keyboard && npm run verify:reflow && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): switch to Table Mode, enter 3 weights using `Enter`, save → all 3 record accurately, blanks skipped, zero page overflow at `360px`.
- [ ] Decimal + `#` weights exact  [ ] `Enter` advances rows  [ ] Unsaved drafts preserved  [ ] Works with `reports` hidden.

## Stop if
Saving batch weights triggers duplicate toast spam — save via existing handler and emit one summary confirmation.
