# WO-108: Quick "Pair-Lock / Hold" Status for Upcoming Shows

- **Status:** Open | **Source:** Brainstorm `#80`
- **Bucket:** `Later` (`later/second` — Shows / Breeding) | **Slices:** 1
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Let keepers mark a doe/female or buck as **"On Show Hold"** until a show date — displaying a gentle reminder in Pairing Logger (*"Entered in Spring Classic on 04/12 — avoid breeding until after"*) so nobody accidentally ruins a show coat or weight class.

*Why:* Prevents costly scheduling conflicts between show conditioning and breeding plans.

## Read first
1. `src/components/ShowsScreen.tsx`
2. `src/components/breeding/PairingLoggerSection.tsx`

## Do NOT
- Do NOT hard-block breeding saves — show a calm non-blocking warning in Pairing Logger with the show name & date.
- Do NOT flip module visibility flags in `src/app/contentPluginManifest.ts` until this module is enabled for the keeper build.
- Do NOT add external APIs, network dependencies, or schema changes without checking `check:schema-change-bump`.

## Spec
- **Pure helper `src/domain/showHoldStatus.ts`** (zero DOM/React imports — scope: Show-hold date flag on animals surfaced as warning in Pairing Logger.): deterministic calculations, empty-state safety, and pure `YYYY-MM-DD` UTC date math where dates apply.
- **Unit tests:** `src/domain/__tests__/showHoldStatus.test.ts` covering normal flow, empty/sparse records, boundary values, and invalid inputs.
- **UI wiring:** integrate cleanly inside `src/components/ShowsScreen.tsx`, `src/components/breeding/PairingLoggerSection.tsx` using existing workspace tokens, explicit `<label htmlFor>`, `min-h-11` tap targets, and `role="status"` `aria-live="polite"` feedback.

## Slices
- **Slice A:** Add `src/domain/showHoldStatus.ts` + Vitest tests + wire minimal UI inside the owning component(s).

## A11y (delta from WO-COMMON)
- Every control `min-h-11` (`>= 44px`), explicit `<label htmlFor>`, visible `focus-visible`, non-color-only state labels, `Escape` closes dialogs and restores focus.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): verify the owning screen with console open (0 errors), empty state safe, zero horizontal overflow at `360px`.
- [ ] Pure helper + Vitest tests pass  [ ] Empty/sparse data safe  [ ] Zero hidden-module leakage  [ ] Zero overflow at `360px`.

## Stop if
Adding persisted fields triggers `check:schema-change-bump`, or the owning module stays hidden in this build target — record in `src/domain/humanAttentionRegister.ts` rather than bypassing a gate.
