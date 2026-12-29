# WO-96: Favorite Trips & "Log Mileage for This Show"

- **Status:** Open | **Source:** Brainstorm `#27`
- **Bucket:** `Later` (`later/first` — Easy Win (Tier 2)) | **Slices:** 1
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Save repeating **Favorite Trips** (feed mill, vet, fairgrounds, show hall) with pre-filled origin, destination, round-trip miles, and vehicle — and offer a 1-tap **"Log Mileage"** shortcut right on a show entry.

*Why:* Eliminates retyping identical trip details after every routine errand or show weekend.

## Read first
1. `src/components/MileageTaxPanel.tsx`
2. `src/components/ShowsScreen.tsx`

## Do NOT
- Do NOT silently overwrite logged mileage entries when updating a saved favorite trip template.
- Do NOT flip module visibility flags in `src/app/contentPluginManifest.ts` until this module is enabled for the keeper build.
- Do NOT add external APIs, network dependencies, or schema changes without checking `check:schema-change-bump`.

## Spec
- **Pure helper `src/domain/favoriteTrips.ts`** (zero DOM/React imports — scope: Saved trip presets + 1-tap jump from Shows to MileageTaxPanel.): deterministic calculations, empty-state safety, and pure `YYYY-MM-DD` UTC date math where dates apply.
- **Unit tests:** `src/domain/__tests__/favoriteTrips.test.ts` covering normal flow, empty/sparse records, boundary values, and invalid inputs.
- **UI wiring:** integrate cleanly inside `src/components/MileageTaxPanel.tsx`, `src/components/ShowsScreen.tsx` using existing workspace tokens, explicit `<label htmlFor>`, `min-h-11` tap targets, and `role="status"` `aria-live="polite"` feedback.

## Slices
- **Slice A:** Add `src/domain/favoriteTrips.ts` + Vitest tests + wire minimal UI inside the owning component(s).

## A11y (delta from WO-COMMON)
- Every control `min-h-11` (`>= 44px`), explicit `<label htmlFor>`, visible `focus-visible`, non-color-only state labels, `Escape` closes dialogs and restores focus.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): verify the owning screen with console open (0 errors), empty state safe, zero horizontal overflow at `360px`.
- [ ] Pure helper + Vitest tests pass  [ ] Empty/sparse data safe  [ ] Zero hidden-module leakage  [ ] Zero overflow at `360px`.

## Stop if
Adding persisted fields triggers `check:schema-change-bump`, or the owning module stays hidden in this build target — record in `src/domain/humanAttentionRegister.ts` rather than bypassing a gate.
