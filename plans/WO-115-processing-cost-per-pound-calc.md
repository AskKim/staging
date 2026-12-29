# WO-115: Processing Cost-Per-Pound Calculator (Meat & Pelt ROI)

- **Status:** Open | **Source:** Brainstorm `#62`
- **Bucket:** `Later` (`later/third` — Economics / Processing) | **Slices:** 2
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Link allocated litter feed + processing fees to dressed weight to show **true cost per pound of meat** (and break-even sale price per pelt/fryer), right beside dress-out %.

*Why:* Helps homesteaders and small producers know whether feed choices or harvest ages actually pay off.

## Read first
1. `src/components/economics/ProcessingTab.tsx`
2. `src/components/economics/LedgerTab.tsx`

## Do NOT
- Do NOT divide by zero when dressed weight is 0 or missing — show `"Enter dressed weight"` honestly.
- Do NOT flip module visibility flags in `src/app/contentPluginManifest.ts` until this module is enabled for the keeper build.
- Do NOT add external APIs, network dependencies, or schema changes without checking `check:schema-change-bump`.

## Spec
- **Pure helper `src/domain/processingCostPerLb.ts`** (zero DOM/React imports — scope: Link litter feed + processing fees to dressed weight for true $/lb ROI.): deterministic calculations, empty-state safety, and pure `YYYY-MM-DD` UTC date math where dates apply.
- **Unit tests:** `src/domain/__tests__/processingCostPerLb.test.ts` covering normal flow, empty/sparse records, boundary values, and invalid inputs.
- **UI wiring:** integrate cleanly inside `src/components/economics/ProcessingTab.tsx`, `src/components/economics/LedgerTab.tsx` using existing workspace tokens, explicit `<label htmlFor>`, `min-h-11` tap targets, and `role="status"` `aria-live="polite"` feedback.

## Slices
- **Slice A:** Add `src/domain/processingCostPerLb.ts` + Vitest tests.
- **Slice B:** Wire UI, states, and responsive `360px`/`1280px` polish into the owning component(s).

## A11y (delta from WO-COMMON)
- Every control `min-h-11` (`>= 44px`), explicit `<label htmlFor>`, visible `focus-visible`, non-color-only state labels, `Escape` closes dialogs and restores focus.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): verify the owning screen with console open (0 errors), empty state safe, zero horizontal overflow at `360px`.
- [ ] Pure helper + Vitest tests pass  [ ] Empty/sparse data safe  [ ] Zero hidden-module leakage  [ ] Zero overflow at `360px`.

## Stop if
Adding persisted fields triggers `check:schema-change-bump`, or the owning module stays hidden in this build target — record in `src/domain/humanAttentionRegister.ts` rather than bypassing a gate.
