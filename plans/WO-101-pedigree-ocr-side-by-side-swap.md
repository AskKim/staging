# WO-101: Pedigree OCR Side-by-Side Reference & "Swap Sire ↔ Dam"

- **Status:** Open | **Source:** Brainstorm `#26`
- **Bucket:** `Later` (`later/second` — Pedigree OCR) | **Slices:** 2
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Pin a zoomable reference preview of the scanned page next to the 15-slot draft grid, visually flag empty or suspicious slots, and add a 1-tap **"Swap Sire ↔ Dam"** button when a scan layout flips parent branches.

*Why:* Makes proofreading scanned paper pedigrees dramatically faster on a phone screen.

## Read first
1. `src/components/PedigreeOcrScannerPanel.tsx`

## Do NOT
- Do NOT lose edited draft slots when swapping Sire ↔ Dam branches — swap the complete sub-tree symmetrically.
- Do NOT flip module visibility flags in `src/app/contentPluginManifest.ts` until this module is enabled for the keeper build.
- Do NOT add external APIs, network dependencies, or schema changes without checking `check:schema-change-bump`.

## Spec
- **Pure helper `src/domain/ocrDraftSwap.ts`** (zero DOM/React imports — scope: Pinned zoomable OCR scan preview + suspicious-slot check + Swap Sire/Dam.): deterministic calculations, empty-state safety, and pure `YYYY-MM-DD` UTC date math where dates apply.
- **Unit tests:** `src/domain/__tests__/ocrDraftSwap.test.ts` covering normal flow, empty/sparse records, boundary values, and invalid inputs.
- **UI wiring:** integrate cleanly inside `src/components/PedigreeOcrScannerPanel.tsx` using existing workspace tokens, explicit `<label htmlFor>`, `min-h-11` tap targets, and `role="status"` `aria-live="polite"` feedback.

## Slices
- **Slice A:** Add `src/domain/ocrDraftSwap.ts` + Vitest tests.
- **Slice B:** Wire UI, states, and responsive `360px`/`1280px` polish into the owning component(s).

## A11y (delta from WO-COMMON)
- Every control `min-h-11` (`>= 44px`), explicit `<label htmlFor>`, visible `focus-visible`, non-color-only state labels, `Escape` closes dialogs and restores focus.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): verify the owning screen with console open (0 errors), empty state safe, zero horizontal overflow at `360px`.
- [ ] Pure helper + Vitest tests pass  [ ] Empty/sparse data safe  [ ] Zero hidden-module leakage  [ ] Zero overflow at `360px`.

## Stop if
Adding persisted fields triggers `check:schema-change-bump`, or the owning module stays hidden in this build target — record in `src/domain/humanAttentionRegister.ts` rather than bypassing a gate.
