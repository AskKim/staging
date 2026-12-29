# WO-93: Show-Day Packing Checklist & Truck-Load Card

- **Status:** Open | **Source:** Brainstorm `#16`
- **Bucket:** `Later` (`later/first` — Easy Win (Tier 2)) | **Slices:** 1
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Add a reusable per-show **Packing & Travel Checklist** pre-filled from the show's `enteredAnimalIds` (carriers, feed/water gear, grooming kit, tattoo check, entry confirmation, remark cards, and active withdrawal status) with large tap-to-tick boxes.

*Why:* Handy for 5 AM show mornings offline so nothing critical gets left behind in the barn.

## Read first
1. `src/components/ShowsScreen.tsx`

## Do NOT
- Do NOT drop active withdrawal warnings when building the entered-animal checklist.
- Do NOT flip module visibility flags in `src/app/contentPluginManifest.ts` until this module is enabled for the keeper build.
- Do NOT add external APIs, network dependencies, or schema changes without checking `check:schema-change-bump`.

## Spec
- **Pure helper `src/domain/showPackingList.ts`** (zero DOM/React imports — scope: Checkable per-show packing list seeded from enteredAnimalIds.): deterministic calculations, empty-state safety, and pure `YYYY-MM-DD` UTC date math where dates apply.
- **Unit tests:** `src/domain/__tests__/showPackingList.test.ts` covering normal flow, empty/sparse records, boundary values, and invalid inputs.
- **UI wiring:** integrate cleanly inside `src/components/ShowsScreen.tsx` using existing workspace tokens, explicit `<label htmlFor>`, `min-h-11` tap targets, and `role="status"` `aria-live="polite"` feedback.

## Slices
- **Slice A:** Add `src/domain/showPackingList.ts` + Vitest tests + wire minimal UI inside the owning component(s).

## A11y (delta from WO-COMMON)
- Every control `min-h-11` (`>= 44px`), explicit `<label htmlFor>`, visible `focus-visible`, non-color-only state labels, `Escape` closes dialogs and restores focus.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): verify the owning screen with console open (0 errors), empty state safe, zero horizontal overflow at `360px`.
- [ ] Pure helper + Vitest tests pass  [ ] Empty/sparse data safe  [ ] Zero hidden-module leakage  [ ] Zero overflow at `360px`.

## Stop if
Adding persisted fields triggers `check:schema-change-bump`, or the owning module stays hidden in this build target — record in `src/domain/humanAttentionRegister.ts` rather than bypassing a gate.
