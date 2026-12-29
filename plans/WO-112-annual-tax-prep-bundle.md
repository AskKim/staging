# WO-112: Annual Tax-Prep Bundle (Economics + Mileage + Receipts)

- **Status:** Open | **Source:** Brainstorm `#23`
- **Bucket:** `Later` (`later/third` — Economics / Tax) | **Slices:** 3
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Combine `ledgerEntries`, `mileageTaxLog`, `feedBatches`, and `processingLogs` into a single **Year-End Tax Bundle** (category totals PDF summary, accountant-ready CSV, and optional receipt-image appendix).

*Why:* Eliminates stitching together multiple exports at tax time.

## Read first
1. `src/components/EconomicsLedgerScreen.tsx`
2. `src/components/economics/`

## Do NOT
- Do NOT invent tax categories or give tax advice — export factual totals clearly labeled as a bookkeeping summary.
- Do NOT flip module visibility flags in `src/app/contentPluginManifest.ts` until this module is enabled for the keeper build.
- Do NOT add external APIs, network dependencies, or schema changes without checking `check:schema-change-bump`.

## Spec
- **Pure helper `src/domain/taxPrepBundle.ts`** (zero DOM/React imports — scope: Multi-source year-end tax bundle (PDF + CSV + optional receipts).): deterministic calculations, empty-state safety, and pure `YYYY-MM-DD` UTC date math where dates apply.
- **Unit tests:** `src/domain/__tests__/taxPrepBundle.test.ts` covering normal flow, empty/sparse records, boundary values, and invalid inputs.
- **UI wiring:** integrate cleanly inside `src/components/EconomicsLedgerScreen.tsx`, `src/components/economics/` using existing workspace tokens, explicit `<label htmlFor>`, `min-h-11` tap targets, and `role="status"` `aria-live="polite"` feedback.

## Slices
- **Slice A:** Add `src/domain/taxPrepBundle.ts` + Vitest tests.
- **Slice B:** Wire UI, states, and responsive `360px`/`1280px` polish into the owning component(s).
- **Slice C:** Wire export/print bundle assembly + final summary verification.

## A11y (delta from WO-COMMON)
- Every control `min-h-11` (`>= 44px`), explicit `<label htmlFor>`, visible `focus-visible`, non-color-only state labels, `Escape` closes dialogs and restores focus.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): verify the owning screen with console open (0 errors), empty state safe, zero horizontal overflow at `360px`.
- [ ] Pure helper + Vitest tests pass  [ ] Empty/sparse data safe  [ ] Zero hidden-module leakage  [ ] Zero overflow at `360px`.

## Stop if
Adding persisted fields triggers `check:schema-change-bump`, or the owning module stays hidden in this build target — record in `src/domain/humanAttentionRegister.ts` rather than bypassing a gate.
