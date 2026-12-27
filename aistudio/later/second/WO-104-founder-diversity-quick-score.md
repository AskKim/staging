# WO-104: Pair-Level "Founder Diversity" Quick Score

- **Status:** Open | **Source:** Brainstorm `#39`
- **Bucket:** `Later` (`later/second` — Genetics / COI) | **Slices:** 2
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Show a simple plain-English **Genetic Diversity label** alongside COI (e.g., *"Preserves rare founder line"* vs. *"Concentrates top-used sire"*) so breeders balancing show type and rare-line preservation can spot valuable outcrosses immediately.

*Why:* Makes the rich founder analytics actionable during actual mate selection.

## Read first
1. `src/components/FounderAndHeritabilityPanel.tsx`
2. `src/components/PairingComparisonMatrix.tsx`

## Do NOT
- Do NOT replace or alter existing COI formulas — show the plain-English label alongside COI.
- Do NOT flip module visibility flags in `src/app/contentPluginManifest.ts` until this module is enabled for the keeper build.
- Do NOT add external APIs, network dependencies, or schema changes without checking `check:schema-change-bump`.

## Spec
- **Pure helper `src/domain/founderDiversityLabel.ts`** (zero DOM/React imports — scope: Founder diversity label computed per candidate pair in Pairing matrix.): deterministic calculations, empty-state safety, and pure `YYYY-MM-DD` UTC date math where dates apply.
- **Unit tests:** `src/domain/__tests__/founderDiversityLabel.test.ts` covering normal flow, empty/sparse records, boundary values, and invalid inputs.
- **UI wiring:** integrate cleanly inside `src/components/FounderAndHeritabilityPanel.tsx`, `src/components/PairingComparisonMatrix.tsx` using existing workspace tokens, explicit `<label htmlFor>`, `min-h-11` tap targets, and `role="status"` `aria-live="polite"` feedback.

## Slices
- **Slice A:** Add `src/domain/founderDiversityLabel.ts` + Vitest tests.
- **Slice B:** Wire UI, states, and responsive `360px`/`1280px` polish into the owning component(s).

## A11y (delta from WO-COMMON)
- Every control `min-h-11` (`>= 44px`), explicit `<label htmlFor>`, visible `focus-visible`, non-color-only state labels, `Escape` closes dialogs and restores focus.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): verify the owning screen with console open (0 errors), empty state safe, zero horizontal overflow at `360px`.
- [ ] Pure helper + Vitest tests pass  [ ] Empty/sparse data safe  [ ] Zero hidden-module leakage  [ ] Zero overflow at `360px`.

## Stop if
Adding persisted fields triggers `check:schema-change-bump`, or the owning module stays hidden in this build target — record in `src/domain/humanAttentionRegister.ts` rather than bypassing a gate.
