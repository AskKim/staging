# WO-102: "What If I Sell / Downsize?" Capacity & Feed Preview

- **Status:** Open | **Source:** Brainstorm `#33`
- **Bucket:** `Later` (`later/second` — Planning Sandbox) | **Slices:** 2
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Let keepers temporarily check off animals as *"planned sale/cull"* to preview **cages freed**, **estimated feed saved per month**, and **projected sale value** without actually modifying any records.

*Why:* Gives instant planning clarity before seasonal herd reductions or winter feed buys.

## Read first
1. `src/components/FacilityPenBoard.tsx`
2. `src/components/FeedLedgerScreen.tsx`

## Do NOT
- Do NOT mutate live animals, cages, or feed logs inside this preview — strictly read-only "what if" calculation.
- Do NOT flip module visibility flags in `src/app/contentPluginManifest.ts` until this module is enabled for the keeper build.
- Do NOT add external APIs, network dependencies, or schema changes without checking `check:schema-change-bump`.

## Spec
- **Pure helper `src/domain/downsizePreview.ts`** (zero DOM/React imports — scope: Non-destructive what-if downsizing simulator across cages and feed.): deterministic calculations, empty-state safety, and pure `YYYY-MM-DD` UTC date math where dates apply.
- **Unit tests:** `src/domain/__tests__/downsizePreview.test.ts` covering normal flow, empty/sparse records, boundary values, and invalid inputs.
- **UI wiring:** integrate cleanly inside `src/components/FacilityPenBoard.tsx`, `src/components/FeedLedgerScreen.tsx` using existing workspace tokens, explicit `<label htmlFor>`, `min-h-11` tap targets, and `role="status"` `aria-live="polite"` feedback.

## Slices
- **Slice A:** Add `src/domain/downsizePreview.ts` + Vitest tests.
- **Slice B:** Wire UI, states, and responsive `360px`/`1280px` polish into the owning component(s).

## A11y (delta from WO-COMMON)
- Every control `min-h-11` (`>= 44px`), explicit `<label htmlFor>`, visible `focus-visible`, non-color-only state labels, `Escape` closes dialogs and restores focus.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): verify the owning screen with console open (0 errors), empty state safe, zero horizontal overflow at `360px`.
- [ ] Pure helper + Vitest tests pass  [ ] Empty/sparse data safe  [ ] Zero hidden-module leakage  [ ] Zero overflow at `360px`.

## Stop if
Adding persisted fields triggers `check:schema-change-bump`, or the owning module stays hidden in this build target — record in `src/domain/humanAttentionRegister.ts` rather than bypassing a gate.
