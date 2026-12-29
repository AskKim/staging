# WO-88: "Open Show-Entry Check" — Verify Breed, Ear #, Variety & Sex Before Sending

- **Status:** Open | **Source:** Brainstorm `#106`
- **Bucket:** `Later` (`later/first` — Durability / Validation (Tier 2)) | **Slices:** 1
- **Baseline:** Read `WO-COMMON.md` once first. Below: WO-specific only.

## Goal
Add a pre-flight entry checklist that flags entered animals missing an Ear #, Variety, Sex, or recent Weight — or carrying an active withdrawal hold — before the keeper mails or emails entries.

*Why:* Catches silly entry-form errors and DQs before paying non-refundable fees.

## Read first
1. `src/components/ShowsScreen.tsx`

## Do NOT
- Do NOT hide active withdrawal holds or missing ear #/sex/variety fields — always surface every blocker clearly before export/send.
- Do NOT flip module visibility flags in `src/app/contentPluginManifest.ts` until this module is enabled for the keeper build.
- Do NOT add external APIs, network dependencies, or schema changes without checking `check:schema-change-bump`.

## Spec
- **Pure helper `src/domain/showEntryCheck.ts`** (zero DOM/React imports — scope: Pre-flight entry checklist flagging missing fields or withdrawal holds.): deterministic calculations, empty-state safety, and pure `YYYY-MM-DD` UTC date math where dates apply.
- **Unit tests:** `src/domain/__tests__/showEntryCheck.test.ts` covering normal flow, empty/sparse records, boundary values, and invalid inputs.
- **UI wiring:** integrate cleanly inside `src/components/ShowsScreen.tsx` using existing workspace tokens, explicit `<label htmlFor>`, `min-h-11` tap targets, and `role="status"` `aria-live="polite"` feedback.

## Slices
- **Slice A:** Add `src/domain/showEntryCheck.ts` + Vitest tests + wire minimal UI inside the owning component(s).

## A11y (delta from WO-COMMON)
- Every control `min-h-11` (`>= 44px`), explicit `<label htmlFor>`, visible `focus-visible`, non-color-only state labels, `Escape` closes dialogs and restores focus.

## Verify & Acceptance
`npm run verify:fast && npm run verify:a11y-targets && npm run verify:reflow && npm run verify:layers && npm run verify:hidden-omission && npm run build`
Browser (`360px` + `1280px`): verify the owning screen with console open (0 errors), empty state safe, zero horizontal overflow at `360px`.
- [ ] Pure helper + Vitest tests pass  [ ] Empty/sparse data safe  [ ] Zero hidden-module leakage  [ ] Zero overflow at `360px`.

## Stop if
Adding persisted fields triggers `check:schema-change-bump`, or the owning module stays hidden in this build target — record in `src/domain/humanAttentionRegister.ts` rather than bypassing a gate.
