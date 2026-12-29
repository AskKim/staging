# WO-109: Printable "Blank Barn Intake Sheet" for Shows & Auctions

- **Status:** Open | **Source:** Brainstorm `#86`
- **Bucket:** `Later` (`later/second` — OCR / Intake) | **Slices:** 1
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Provide a crisp, OCR-friendly printable **Buy / Intake Card** with clean boxes for Name, Ear #, Breed, Variety, Sex, DOB, Price, Sire/Dam, and Breeder Contact — designed so filling it in with a pen at an auction scans cleanly back into the app later.

*Why:* Closes the loop between paper buying in the field and accurate digital entry at home.

## Read first
1. `src/components/PedigreeOcrScannerPanel.tsx`
2. `src/components/ReportsScreen.tsx`

## Do NOT
- Do NOT rely on tinted backgrounds that confuse OCR scanners — keep high-contrast black ink box outlines on pure white.
- Do NOT flip module visibility flags in `src/app/contentPluginManifest.ts` until this module is enabled for the keeper build.
- Do NOT add external APIs, network dependencies, or schema changes without checking `check:schema-change-bump`.

## Spec
- **Pure helper `src/domain/blankIntakeSheet.ts`** (zero DOM/React imports — scope: OCR-aligned printable auction/show intake card matching parser fields.): deterministic calculations, empty-state safety, and pure `YYYY-MM-DD` UTC date math where dates apply.
- **Unit tests:** `src/domain/__tests__/blankIntakeSheet.test.ts` covering normal flow, empty/sparse records, boundary values, and invalid inputs.
- **UI wiring:** integrate cleanly inside `src/components/PedigreeOcrScannerPanel.tsx`, `src/components/ReportsScreen.tsx` using existing workspace tokens, explicit `<label htmlFor>`, `min-h-11` tap targets, and `role="status"` `aria-live="polite"` feedback.

## Slices
- **Slice A:** Add `src/domain/blankIntakeSheet.ts` + Vitest tests + wire minimal UI inside the owning component(s).

## A11y (delta from WO-COMMON)
- Every control `min-h-11` (`>= 44px`), explicit `<label htmlFor>`, visible `focus-visible`, non-color-only state labels, `Escape` closes dialogs and restores focus.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): verify the owning screen with console open (0 errors), empty state safe, zero horizontal overflow at `360px`.
- [ ] Pure helper + Vitest tests pass  [ ] Empty/sparse data safe  [ ] Zero hidden-module leakage  [ ] Zero overflow at `360px`.

## Stop if
Adding persisted fields triggers `check:schema-change-bump`, or the owning module stays hidden in this build target — record in `src/domain/humanAttentionRegister.ts` rather than bypassing a gate.
