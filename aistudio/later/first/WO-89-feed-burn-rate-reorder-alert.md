# WO-89: Feed Burn-Rate & "Days of Feed Left" Reorder Alert

- **Status:** Open | **Source:** Brainstorm `#18`
- **Bucket:** `Later` (`later/first` — Stability / Supply Safety) | **Slices:** 2
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Estimate daily feed usage from logged `feedBatches` and `feedAllocations` to display **estimated days remaining**, **projected run-out date**, and **cost per animal per day**, with an optional calm reorder heads-up on the Species Dashboard.

*Why:* Turns existing feed receipts into an early warning before feed runs out unexpectedly.

## Read first
1. `src/components/FeedLedgerScreen.tsx`
2. `src/components/feed-ledger/`

## Do NOT
- Do NOT invent daily burn rates when allocation history is empty — display "Not enough usage data yet" honestly.
- Do NOT flip module visibility flags in `src/app/contentPluginManifest.ts` until this module is enabled for the keeper build.
- Do NOT add external APIs, network dependencies, or schema changes without checking `check:schema-change-bump`.

## Spec
- **Pure helper `src/domain/feedBurnRate.ts`** (zero DOM/React imports — scope: Burn-rate estimator from batches/allocations + run-out alert on Dashboard.): deterministic calculations, empty-state safety, and pure `YYYY-MM-DD` UTC date math where dates apply.
- **Unit tests:** `src/domain/__tests__/feedBurnRate.test.ts` covering normal flow, empty/sparse records, boundary values, and invalid inputs.
- **UI wiring:** integrate cleanly inside `src/components/FeedLedgerScreen.tsx`, `src/components/feed-ledger/` using existing workspace tokens, explicit `<label htmlFor>`, `min-h-11` tap targets, and `role="status"` `aria-live="polite"` feedback.

## Slices
- **Slice A:** Add `src/domain/feedBurnRate.ts` + Vitest tests.
- **Slice B:** Wire UI, states, and responsive `360px`/`1280px` polish into the owning component(s).

## A11y (delta from WO-COMMON)
- Every control `min-h-11` (`>= 44px`), explicit `<label htmlFor>`, visible `focus-visible`, non-color-only state labels, `Escape` closes dialogs and restores focus.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): verify the owning screen with console open (0 errors), empty state safe, zero horizontal overflow at `360px`.
- [ ] Pure helper + Vitest tests pass  [ ] Empty/sparse data safe  [ ] Zero hidden-module leakage  [ ] Zero overflow at `360px`.

## Stop if
Adding persisted fields triggers `check:schema-change-bump`, or the owning module stays hidden in this build target — record in `src/domain/humanAttentionRegister.ts` rather than bypassing a gate.
