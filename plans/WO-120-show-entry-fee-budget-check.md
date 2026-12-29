# WO-120: Printable "Show Entry Fee & Budget Check" Per Show

- **Status:** Open | **Source:** Brainstorm `#105`
- **Bucket:** `Later` (`later/third` — Shows / Economics) | **Slices:** 1
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Automatically tally estimated entry fees, coop/sanction charges, and class counts for a show's entered animals, with a 1-tap **Post to Economics Ledger** button once paid.

*Why:* Prevents show-entry sticker shock and keeps show expenses accurately logged.

## Read first
1. `src/components/ShowsScreen.tsx`
2. `src/components/EconomicsLedgerScreen.tsx`

## Do NOT
- Do NOT double-post the same show entry fees to Economics Ledger — guard against duplicate posting.
- Do NOT flip module visibility flags in `src/app/contentPluginManifest.ts` until this module is enabled for the keeper build.
- Do NOT add external APIs, network dependencies, or schema changes without checking `check:schema-change-bump`.

## Spec
- **Pure helper `src/domain/showEntryBudget.ts`** (zero DOM/React imports — scope: Auto-tally entry/coop fees per show + 1-tap Economics Ledger post.): deterministic calculations, empty-state safety, and pure `YYYY-MM-DD` UTC date math where dates apply.
- **Unit tests:** `src/domain/__tests__/showEntryBudget.test.ts` covering normal flow, empty/sparse records, boundary values, and invalid inputs.
- **UI wiring:** integrate cleanly inside `src/components/ShowsScreen.tsx`, `src/components/EconomicsLedgerScreen.tsx` using existing workspace tokens, explicit `<label htmlFor>`, `min-h-11` tap targets, and `role="status"` `aria-live="polite"` feedback.

## Slices
- **Slice A:** Add `src/domain/showEntryBudget.ts` + Vitest tests + wire minimal UI inside the owning component(s).

## A11y (delta from WO-COMMON)
- Every control `min-h-11` (`>= 44px`), explicit `<label htmlFor>`, visible `focus-visible`, non-color-only state labels, `Escape` closes dialogs and restores focus.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): verify the owning screen with console open (0 errors), empty state safe, zero horizontal overflow at `360px`.
- [ ] Pure helper + Vitest tests pass  [ ] Empty/sparse data safe  [ ] Zero hidden-module leakage  [ ] Zero overflow at `360px`.

## Stop if
Adding persisted fields triggers `check:schema-change-bump`, or the owning module stays hidden in this build target — record in `src/domain/humanAttentionRegister.ts` rather than bypassing a gate.
