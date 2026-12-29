# WO-119: "Mill / Feed Store Shopping List" Builder

- **Status:** Open | **Source:** Brainstorm `#101`
- **Bucket:** `Later` (`later/third` — Feed / Memo) | **Slices:** 1
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Add a 1-tap **Build Feed Run List** action that combines low-stock feed batches and pinned Memo Pad barn supply items into a big-print phone checklist or printable store sheet.

*Why:* Saves forgotten bags and extra trips back to the feed mill.

## Read first
1. `src/components/FeedLedgerScreen.tsx`
2. `src/components/SpeciesMemoScreen.tsx`

## Do NOT
- Do NOT delete or clear pinned Memo items automatically when generating the printable checklist.
- Do NOT flip module visibility flags in `src/app/contentPluginManifest.ts` until this module is enabled for the keeper build.
- Do NOT add external APIs, network dependencies, or schema changes without checking `check:schema-change-bump`.

## Spec
- **Pure helper `src/domain/feedShoppingList.ts`** (zero DOM/React imports — scope: Combine low-stock feed + Memo Pad items into printable run checklist.): deterministic calculations, empty-state safety, and pure `YYYY-MM-DD` UTC date math where dates apply.
- **Unit tests:** `src/domain/__tests__/feedShoppingList.test.ts` covering normal flow, empty/sparse records, boundary values, and invalid inputs.
- **UI wiring:** integrate cleanly inside `src/components/FeedLedgerScreen.tsx`, `src/components/SpeciesMemoScreen.tsx` using existing workspace tokens, explicit `<label htmlFor>`, `min-h-11` tap targets, and `role="status"` `aria-live="polite"` feedback.

## Slices
- **Slice A:** Add `src/domain/feedShoppingList.ts` + Vitest tests + wire minimal UI inside the owning component(s).

## A11y (delta from WO-COMMON)
- Every control `min-h-11` (`>= 44px`), explicit `<label htmlFor>`, visible `focus-visible`, non-color-only state labels, `Escape` closes dialogs and restores focus.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): verify the owning screen with console open (0 errors), empty state safe, zero horizontal overflow at `360px`.
- [ ] Pure helper + Vitest tests pass  [ ] Empty/sparse data safe  [ ] Zero hidden-module leakage  [ ] Zero overflow at `360px`.

## Stop if
Adding persisted fields triggers `check:schema-change-bump`, or the owning module stays hidden in this build target — record in `src/domain/humanAttentionRegister.ts` rather than bypassing a gate.
