# WO-118: Feed Batch "Price-Per-Pound Trend" Chart

- **Status:** Open | **Source:** Brainstorm `#100`
- **Bucket:** `Later` (`later/third` — Feed Economics) | **Slices:** 1
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Plot unit price (`$/lb` or `$/bag`) across repeat purchases of the same brand and product so keepers can spot quiet price creeps, shrinkflation, or bulk-buy savings at a glance.

*Why:* Helps homesteaders and breeders control their biggest ongoing barn expense.

## Read first
1. `src/components/FeedLedgerScreen.tsx`

## Do NOT
- Do NOT mix units (`lb` vs `kg` vs `bag` without weight) — normalize or skip unconvertible batches with a plain note.
- Do NOT flip module visibility flags in `src/app/contentPluginManifest.ts` until this module is enabled for the keeper build.
- Do NOT add external APIs, network dependencies, or schema changes without checking `check:schema-change-bump`.

## Spec
- **Pure helper `src/domain/feedPriceTrend.ts`** (zero DOM/React imports — scope: Unit-price trend mini-chart across repeat feed batch purchases.): deterministic calculations, empty-state safety, and pure `YYYY-MM-DD` UTC date math where dates apply.
- **Unit tests:** `src/domain/__tests__/feedPriceTrend.test.ts` covering normal flow, empty/sparse records, boundary values, and invalid inputs.
- **UI wiring:** integrate cleanly inside `src/components/FeedLedgerScreen.tsx` using existing workspace tokens, explicit `<label htmlFor>`, `min-h-11` tap targets, and `role="status"` `aria-live="polite"` feedback.

## Slices
- **Slice A:** Add `src/domain/feedPriceTrend.ts` + Vitest tests + wire minimal UI inside the owning component(s).

## A11y (delta from WO-COMMON)
- Every control `min-h-11` (`>= 44px`), explicit `<label htmlFor>`, visible `focus-visible`, non-color-only state labels, `Escape` closes dialogs and restores focus.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): verify the owning screen with console open (0 errors), empty state safe, zero horizontal overflow at `360px`.
- [ ] Pure helper + Vitest tests pass  [ ] Empty/sparse data safe  [ ] Zero hidden-module leakage  [ ] Zero overflow at `360px`.

## Stop if
Adding persisted fields triggers `check:schema-change-bump`, or the owning module stays hidden in this build target — record in `src/domain/humanAttentionRegister.ts` rather than bypassing a gate.
