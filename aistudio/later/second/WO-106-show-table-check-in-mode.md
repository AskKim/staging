# WO-106: Show-Table "Check-In Mode" (Ultra-Big Portrait View)

- **Status:** Open | **Source:** Brainstorm `#53`
- **Bucket:** `Later` (`later/second` — Shows) | **Slices:** 1
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Add a **Show-Table Mode** toggle for entered animals that renders one giant-font card per animal (`Ear #`, `Class`, `Variety`, `Sex`, `Weight`, and quick `1st / 2nd / BOB / Leg` tap buttons) so exhibitors can read and log placements standing in a crowded showroom aisle.

*Why:* Built specifically for one-handed phone use in loud, dimly lit fairgrounds.

## Read first
1. `src/components/ShowsScreen.tsx`

## Do NOT
- Do NOT use color alone for placements or leg indicators; keep tap targets `>= 44px` (`min-h-11`).
- Do NOT flip module visibility flags in `src/app/contentPluginManifest.ts` until this module is enabled for the keeper build.
- Do NOT add external APIs, network dependencies, or schema changes without checking `check:schema-change-bump`.

## Spec
- **Pure helper `src/domain/showTableCard.ts`** (zero DOM/React imports — scope: Big-font portrait check-in view for entered show animals.): deterministic calculations, empty-state safety, and pure `YYYY-MM-DD` UTC date math where dates apply.
- **Unit tests:** `src/domain/__tests__/showTableCard.test.ts` covering normal flow, empty/sparse records, boundary values, and invalid inputs.
- **UI wiring:** integrate cleanly inside `src/components/ShowsScreen.tsx` using existing workspace tokens, explicit `<label htmlFor>`, `min-h-11` tap targets, and `role="status"` `aria-live="polite"` feedback.

## Slices
- **Slice A:** Add `src/domain/showTableCard.ts` + Vitest tests + wire minimal UI inside the owning component(s).

## A11y (delta from WO-COMMON)
- Every control `min-h-11` (`>= 44px`), explicit `<label htmlFor>`, visible `focus-visible`, non-color-only state labels, `Escape` closes dialogs and restores focus.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): verify the owning screen with console open (0 errors), empty state safe, zero horizontal overflow at `360px`.
- [ ] Pure helper + Vitest tests pass  [ ] Empty/sparse data safe  [ ] Zero hidden-module leakage  [ ] Zero overflow at `360px`.

## Stop if
Adding persisted fields triggers `check:schema-change-bump`, or the owning module stays hidden in this build target — record in `src/domain/humanAttentionRegister.ts` rather than bypassing a gate.
