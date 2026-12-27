# WO-114: Printable "Freezer & Processing Day" Batch Worksheet

- **Status:** Open | **Source:** Brainstorm `#57`
- **Bucket:** `Later` (`later/third` — Processing) | **Slices:** 2
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Add a **Batch Processing Sheet** that groups scheduled animals by litter or sire/dam, prints a clipboard-ready live-weight / dressed-weight / pelt-grade fill-in table, and lets keepers compare **average dress-out % by sire or bloodline** afterward.

*Why:* Meat-line breeders judge lines by yield and feed conversion, not just single-animal logs.

## Read first
1. `src/components/economics/ProcessingTab.tsx`

## Do NOT
- Do NOT omit active withdrawal hold warnings on any animal scheduled for processing!
- Do NOT flip module visibility flags in `src/app/contentPluginManifest.ts` until this module is enabled for the keeper build.
- Do NOT add external APIs, network dependencies, or schema changes without checking `check:schema-change-bump`.

## Spec
- **Pure helper `src/domain/processingBatchSheet.ts`** (zero DOM/React imports — scope: Batch processing worksheet + dress-out % comparison by sire/bloodline.): deterministic calculations, empty-state safety, and pure `YYYY-MM-DD` UTC date math where dates apply.
- **Unit tests:** `src/domain/__tests__/processingBatchSheet.test.ts` covering normal flow, empty/sparse records, boundary values, and invalid inputs.
- **UI wiring:** integrate cleanly inside `src/components/economics/ProcessingTab.tsx` using existing workspace tokens, explicit `<label htmlFor>`, `min-h-11` tap targets, and `role="status"` `aria-live="polite"` feedback.

## Slices
- **Slice A:** Add `src/domain/processingBatchSheet.ts` + Vitest tests.
- **Slice B:** Wire UI, states, and responsive `360px`/`1280px` polish into the owning component(s).

## A11y (delta from WO-COMMON)
- Every control `min-h-11` (`>= 44px`), explicit `<label htmlFor>`, visible `focus-visible`, non-color-only state labels, `Escape` closes dialogs and restores focus.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): verify the owning screen with console open (0 errors), empty state safe, zero horizontal overflow at `360px`.
- [ ] Pure helper + Vitest tests pass  [ ] Empty/sparse data safe  [ ] Zero hidden-module leakage  [ ] Zero overflow at `360px`.

## Stop if
Adding persisted fields triggers `check:schema-change-bump`, or the owning module stays hidden in this build target — record in `src/domain/humanAttentionRegister.ts` rather than bypassing a gate.
