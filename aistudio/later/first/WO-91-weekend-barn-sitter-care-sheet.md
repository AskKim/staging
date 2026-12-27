# WO-91: Weekend Barn-Sitter Care Sheet

- **Status:** Open | **Source:** Brainstorm `#20`
- **Bucket:** `Later` (`later/first` — Privacy / Continuity) | **Slices:** 2
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Export a stripped-down, cage-row-ordered **Caregiver Sheet** (printable or standalone `.html`) showing only animal photo/name, feed scoop amount, water/diet notes, active medications & dosing times, and emergency contacts — hiding all financials, CRM, and genetics data.

*Why:* Lets keepers hand off safe, clear daily instructions to a helper or family member in one tap.

## Read first
1. `src/components/ReportsScreen.tsx`
2. `src/components/FacilityPenBoard.tsx`

## Do NOT
- Do NOT leak financials, CRM contacts, buyer info, or genetics onto the caregiver sheet — strictly care, diet, meds, and emergency info only.
- Do NOT flip module visibility flags in `src/app/contentPluginManifest.ts` until this module is enabled for the keeper build.
- Do NOT add external APIs, network dependencies, or schema changes without checking `check:schema-change-bump`.

## Spec
- **Pure helper `src/domain/barnSitterSheet.ts`** (zero DOM/React imports — scope: Privacy-stripped caregiver sheet export ordered by cage row.): deterministic calculations, empty-state safety, and pure `YYYY-MM-DD` UTC date math where dates apply.
- **Unit tests:** `src/domain/__tests__/barnSitterSheet.test.ts` covering normal flow, empty/sparse records, boundary values, and invalid inputs.
- **UI wiring:** integrate cleanly inside `src/components/ReportsScreen.tsx`, `src/components/FacilityPenBoard.tsx` using existing workspace tokens, explicit `<label htmlFor>`, `min-h-11` tap targets, and `role="status"` `aria-live="polite"` feedback.

## Slices
- **Slice A:** Add `src/domain/barnSitterSheet.ts` + Vitest tests.
- **Slice B:** Wire UI, states, and responsive `360px`/`1280px` polish into the owning component(s).

## A11y (delta from WO-COMMON)
- Every control `min-h-11` (`>= 44px`), explicit `<label htmlFor>`, visible `focus-visible`, non-color-only state labels, `Escape` closes dialogs and restores focus.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): verify the owning screen with console open (0 errors), empty state safe, zero horizontal overflow at `360px`.
- [ ] Pure helper + Vitest tests pass  [ ] Empty/sparse data safe  [ ] Zero hidden-module leakage  [ ] Zero overflow at `360px`.

## Stop if
Adding persisted fields triggers `check:schema-change-bump`, or the owning module stays hidden in this build target — record in `src/domain/humanAttentionRegister.ts` rather than bypassing a gate.
