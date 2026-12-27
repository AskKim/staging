# WO-121: "Year-in-Review" Printable Farm Summary Card

- **Status:** Open | **Source:** Brainstorm `#116`
- **Bucket:** `Later` (`later/third` — Reports / Keepsake) | **Slices:** 1
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Generate a clean 1-page annual keepsake recap per species — animals cared for, litters born, legs/GCs earned, best-gaining junior, top dam/sire, feed purchased, and net P&L — ready to print or save.

*Why:* Gives keepers a proud, meaningful annual milestone snapshot from records they already keep.

## Read first
1. `src/components/ReportsScreen.tsx`

## Do NOT
- Do NOT invent highlights where a species has 0 records for that year — show calm, factual counts only.
- Do NOT flip module visibility flags in `src/app/contentPluginManifest.ts` until this module is enabled for the keeper build.
- Do NOT add external APIs, network dependencies, or schema changes without checking `check:schema-change-bump`.

## Spec
- **Pure helper `src/domain/yearInReviewSummary.ts`** (zero DOM/React imports — scope: 1-page annual printable summary pulling stats from species stores.): deterministic calculations, empty-state safety, and pure `YYYY-MM-DD` UTC date math where dates apply.
- **Unit tests:** `src/domain/__tests__/yearInReviewSummary.test.ts` covering normal flow, empty/sparse records, boundary values, and invalid inputs.
- **UI wiring:** integrate cleanly inside `src/components/ReportsScreen.tsx` using existing workspace tokens, explicit `<label htmlFor>`, `min-h-11` tap targets, and `role="status"` `aria-live="polite"` feedback.

## Slices
- **Slice A:** Add `src/domain/yearInReviewSummary.ts` + Vitest tests + wire minimal UI inside the owning component(s).

## A11y (delta from WO-COMMON)
- Every control `min-h-11` (`>= 44px`), explicit `<label htmlFor>`, visible `focus-visible`, non-color-only state labels, `Escape` closes dialogs and restores focus.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): verify the owning screen with console open (0 errors), empty state safe, zero horizontal overflow at `360px`.
- [ ] Pure helper + Vitest tests pass  [ ] Empty/sparse data safe  [ ] Zero hidden-module leakage  [ ] Zero overflow at `360px`.

## Stop if
Adding persisted fields triggers `check:schema-change-bump`, or the owning module stays hidden in this build target — record in `src/domain/humanAttentionRegister.ts` rather than bypassing a gate.
