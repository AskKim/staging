# WO-105: Multi-Animal "Litter Growth Race" Mini Card

- **Status:** Open | **Source:** Brainstorm `#48`
- **Bucket:** `Later` (`later/second` — Growth Lab) | **Slices:** 1
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Add a 1-tap **"Compare This Litter"** button directly on any breeding/litter row that opens the Growth Lab pre-loaded with just that litter's kits — showing fastest gainer, runt, and spread at 4 / 6 / 8 weeks.

*Why:* Makes keeper selection decisions instant when choosing which junior to hold back.

## Read first
1. `src/components/GrowthAndSurvivalLab.tsx`
2. `src/components/breeding/BreedingLedgerSection.tsx`

## Do NOT
- Do NOT fabricate missing weigh-ins for kits that have no recorded weights at 4/6/8 weeks.
- Do NOT flip module visibility flags in `src/app/contentPluginManifest.ts` until this module is enabled for the keeper build.
- Do NOT add external APIs, network dependencies, or schema changes without checking `check:schema-change-bump`.

## Spec
- **Pure helper `src/domain/litterGrowthRace.ts`** (zero DOM/React imports — scope: Button linking a breeding row straight into Growth Lab filtered to that litter.): deterministic calculations, empty-state safety, and pure `YYYY-MM-DD` UTC date math where dates apply.
- **Unit tests:** `src/domain/__tests__/litterGrowthRace.test.ts` covering normal flow, empty/sparse records, boundary values, and invalid inputs.
- **UI wiring:** integrate cleanly inside `src/components/GrowthAndSurvivalLab.tsx`, `src/components/breeding/BreedingLedgerSection.tsx` using existing workspace tokens, explicit `<label htmlFor>`, `min-h-11` tap targets, and `role="status"` `aria-live="polite"` feedback.

## Slices
- **Slice A:** Add `src/domain/litterGrowthRace.ts` + Vitest tests + wire minimal UI inside the owning component(s).

## A11y (delta from WO-COMMON)
- Every control `min-h-11` (`>= 44px`), explicit `<label htmlFor>`, visible `focus-visible`, non-color-only state labels, `Escape` closes dialogs and restores focus.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): verify the owning screen with console open (0 errors), empty state safe, zero horizontal overflow at `360px`.
- [ ] Pure helper + Vitest tests pass  [ ] Empty/sparse data safe  [ ] Zero hidden-module leakage  [ ] Zero overflow at `360px`.

## Stop if
Adding persisted fields triggers `check:schema-change-bump`, or the owning module stays hidden in this build target — record in `src/domain/humanAttentionRegister.ts` rather than bypassing a gate.
