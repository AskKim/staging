# WO-100: Mobile-Friendly "Pick Up → Place Here" Cage Moves & Pen Swap

- **Status:** Open | **Source:** Brainstorm `#15`
- **Bucket:** `Later` (`later/second` — Facilities / Cages) | **Slices:** 2
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Add a **Move** mode on pen cards (tap an animal to pick it up, tap a destination pen to drop it — with the existing capacity warning) plus a 1-tap **Swap Two Pens** helper.

*Why:* Much faster and clearer on a phone than opening edit dropdowns when rearranging racks or splitting weaned litters across growout pens.

## Read first
1. `src/components/FacilityPenBoard.tsx`

## Do NOT
- Do NOT bypass existing pen capacity warnings or swap animals without preserving every record field.
- Do NOT flip module visibility flags in `src/app/contentPluginManifest.ts` until this module is enabled for the keeper build.
- Do NOT add external APIs, network dependencies, or schema changes without checking `check:schema-change-bump`.

## Spec
- **Pure helper `src/domain/penMoveActions.ts`** (zero DOM/React imports — scope: Tap-to-pickup/place move mode + swap-two-pens action on FacilityPenBoard.): deterministic calculations, empty-state safety, and pure `YYYY-MM-DD` UTC date math where dates apply.
- **Unit tests:** `src/domain/__tests__/penMoveActions.test.ts` covering normal flow, empty/sparse records, boundary values, and invalid inputs.
- **UI wiring:** integrate cleanly inside `src/components/FacilityPenBoard.tsx` using existing workspace tokens, explicit `<label htmlFor>`, `min-h-11` tap targets, and `role="status"` `aria-live="polite"` feedback.

## Slices
- **Slice A:** Add `src/domain/penMoveActions.ts` + Vitest tests.
- **Slice B:** Wire UI, states, and responsive `360px`/`1280px` polish into the owning component(s).

## A11y (delta from WO-COMMON)
- Every control `min-h-11` (`>= 44px`), explicit `<label htmlFor>`, visible `focus-visible`, non-color-only state labels, `Escape` closes dialogs and restores focus.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): verify the owning screen with console open (0 errors), empty state safe, zero horizontal overflow at `360px`.
- [ ] Pure helper + Vitest tests pass  [ ] Empty/sparse data safe  [ ] Zero hidden-module leakage  [ ] Zero overflow at `360px`.

## Stop if
Adding persisted fields triggers `check:schema-change-bump`, or the owning module stays hidden in this build target — record in `src/domain/humanAttentionRegister.ts` rather than bypassing a gate.
