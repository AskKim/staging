# WO-103: Growth Chart Target-Weight "On Track / Behind" Alerts

- **Status:** Open | **Source:** Brainstorm `#38`
- **Bucket:** `Later` (`later/second` — Growth Lab) | **Slices:** 2
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
When a species has a saved target/goal weight curve, flag any junior/growout animal sitting more than a chosen `%` below the target curve for its age, and allow exporting the chart as a crisp standalone `.SVG`/`.PNG` image for buyers or club meetings.

*Why:* Spots slow gainers and potential health issues at a glance instead of manually reading curves.

## Read first
1. `src/components/GrowthAndSurvivalLab.tsx`

## Do NOT
- Do NOT invent target weight curves where none exist; keep decimal and `#` weights accurate.
- Do NOT flip module visibility flags in `src/app/contentPluginManifest.ts` until this module is enabled for the keeper build.
- Do NOT add external APIs, network dependencies, or schema changes without checking `check:schema-change-bump`.

## Spec
- **Pure helper `src/domain/growthTargetStatus.ts`** (zero DOM/React imports — scope: Species target-weight curve alerts + SVG/PNG chart export.): deterministic calculations, empty-state safety, and pure `YYYY-MM-DD` UTC date math where dates apply.
- **Unit tests:** `src/domain/__tests__/growthTargetStatus.test.ts` covering normal flow, empty/sparse records, boundary values, and invalid inputs.
- **UI wiring:** integrate cleanly inside `src/components/GrowthAndSurvivalLab.tsx` using existing workspace tokens, explicit `<label htmlFor>`, `min-h-11` tap targets, and `role="status"` `aria-live="polite"` feedback.

## Slices
- **Slice A:** Add `src/domain/growthTargetStatus.ts` + Vitest tests.
- **Slice B:** Wire UI, states, and responsive `360px`/`1280px` polish into the owning component(s).

## A11y (delta from WO-COMMON)
- Every control `min-h-11` (`>= 44px`), explicit `<label htmlFor>`, visible `focus-visible`, non-color-only state labels, `Escape` closes dialogs and restores focus.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): verify the owning screen with console open (0 errors), empty state safe, zero horizontal overflow at `360px`.
- [ ] Pure helper + Vitest tests pass  [ ] Empty/sparse data safe  [ ] Zero hidden-module leakage  [ ] Zero overflow at `360px`.

## Stop if
Adding persisted fields triggers `check:schema-change-bump`, or the owning module stays hidden in this build target — record in `src/domain/humanAttentionRegister.ts` rather than bypassing a gate.
