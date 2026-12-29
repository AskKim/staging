# WO-117: "Sire Progeny Report" — Compare One Buck/Sire Across Multiple Dams

- **Status:** Open | **Source:** Brainstorm `#90`
- **Bucket:** `Later` (`later/third` — Reports / Breeding) | **Slices:** 2
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Add a dedicated **Sire / Dam Cross Summary** grouping offspring by *other parent* (e.g., *Sire X × Dam A vs. Sire X × Dam B*) showing average litter size, survival %, average 8-week weight, coat varieties actually produced, and show legs earned.

*Why:* Reveals which specific *nick* (bloodline cross) consistently throws keepers' best animals.

## Read first
1. `src/components/ReportsScreen.tsx`
2. `src/components/herd/AnimalProfileView.tsx`

## Do NOT
- Do NOT fabricate missing 8-week weights or hide small sample sizes — always display litter/offspring count (`n=`).
- Do NOT flip module visibility flags in `src/app/contentPluginManifest.ts` until this module is enabled for the keeper build.
- Do NOT add external APIs, network dependencies, or schema changes without checking `check:schema-change-bump`.

## Spec
- **Pure helper `src/domain/sireProgenyReport.ts`** (zero DOM/React imports — scope: Sire/dam cross progeny report comparing outcomes across partner lines.): deterministic calculations, empty-state safety, and pure `YYYY-MM-DD` UTC date math where dates apply.
- **Unit tests:** `src/domain/__tests__/sireProgenyReport.test.ts` covering normal flow, empty/sparse records, boundary values, and invalid inputs.
- **UI wiring:** integrate cleanly inside `src/components/ReportsScreen.tsx`, `src/components/herd/AnimalProfileView.tsx` using existing workspace tokens, explicit `<label htmlFor>`, `min-h-11` tap targets, and `role="status"` `aria-live="polite"` feedback.

## Slices
- **Slice A:** Add `src/domain/sireProgenyReport.ts` + Vitest tests.
- **Slice B:** Wire UI, states, and responsive `360px`/`1280px` polish into the owning component(s).

## A11y (delta from WO-COMMON)
- Every control `min-h-11` (`>= 44px`), explicit `<label htmlFor>`, visible `focus-visible`, non-color-only state labels, `Escape` closes dialogs and restores focus.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): verify the owning screen with console open (0 errors), empty state safe, zero horizontal overflow at `360px`.
- [ ] Pure helper + Vitest tests pass  [ ] Empty/sparse data safe  [ ] Zero hidden-module leakage  [ ] Zero overflow at `360px`.

## Stop if
Adding persisted fields triggers `check:schema-change-bump`, or the owning module stays hidden in this build target — record in `src/domain/humanAttentionRegister.ts` rather than bypassing a gate.
